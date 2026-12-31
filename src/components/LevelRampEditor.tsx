import { useState } from 'react';
import { LevelRampEntry, Theme } from '../App';

interface Props {
  theme: Theme; playerRamp: LevelRampEntry[]; dinoRamp: LevelRampEntry[];
  onChangePlayer: (r: LevelRampEntry[]) => void; onChangeDino: (r: LevelRampEntry[]) => void;
  onClose: () => void; onCopy: (t: string, l: string) => void;
}

const VANILLA = [0,10,45,100,175,275,400,550,725,925,1175,1475,1825,2225,2675,3175,3725,4325,4975,5675,6425,7225,8075,8975,9925,10925,11975,13075,14225,15425,16675,17975,19325,20725,22175,23675,25225,26825,28475,30175,31925,33725,35575,37475,39425,41425,43475,45575,47725,49925,52175,54475,56825,59225,61675,64175,66725,69325,71975,74675,77425,80225,83075,85975,88925,91925,94975,98075,101225,104425,107675,110975,114325,117725,121175,124675,128225,131825,135475,139175,142925,146725,150575,154475,158425,162425,166475,170575,174725,178925,183175,187475,191825,196225,200675,205175,209725,214325,218975,223675,228425,233225,238075];

function genGeo(n: number, base: number, mult: number): LevelRampEntry[] {
  return Array.from({ length: n }, (_, i) => ({ xp: Math.round(base * Math.pow(mult, i)) }));
}

export default function LevelRampEditor({ theme, playerRamp, dinoRamp, onChangePlayer, onChangeDino, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [tab, setTab] = useState<'player'|'dino'>('player');
  const [gl, setGl] = useState(105); const [gb, setGb] = useState(10); const [gm, setGm] = useState(1.1);

  const ramp = tab === 'player' ? playerRamp : dinoRamp;
  const setRamp = tab === 'player' ? onChangePlayer : onChangeDino;

  const toLine = (r: LevelRampEntry[]) => r.length > 0
    ? `LevelExperienceRampOverrides=(${r.map((e,i)=>`ExperiencePointsForLevel[${i}]=${e.xp}`).join(',')})`
    : '';

  const combined = [toLine(playerRamp), toLine(dinoRamp)].filter(Boolean).join('\n');
  const card = dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inpCls = `border rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800 border-gray-700 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-gradient-to-r from-cyan-700 to-blue-900 rounded-2xl p-4 border border-white/10 flex items-center gap-3">
        <span className="text-3xl">📈</span>
        <div className="flex-1">
          <h2 className="text-base font-bold text-white">Level XP Ramp Override</h2>
          <p className="text-xs text-white/60 mt-0.5">Set custom XP required per level. Player ramp = 1st LevelExperienceRampOverrides, Dino ramp = 2nd. Both go in Game.ini.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-8 h-8 flex items-center justify-center">×</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {([['player','👤 Player Ramp','bg-blue-700 text-white','border-blue-700'] as const, ['dino','🦖 Dino Ramp','bg-orange-600 text-white','border-orange-600'] as const] as const).map(([id, lbl, act, brd]) => (
          <button key={id} onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors border-2 ${tab === id ? `${act} ${brd}` : (dark?'border-gray-700 text-gray-400 hover:text-gray-200 bg-gray-900':'border-gray-200 text-gray-500 hover:text-gray-700 bg-white')}`}>
            {lbl}
            {(id === 'player' ? playerRamp : dinoRamp).length > 0 && (
              <span className="ml-2 text-xs opacity-70">{(id === 'player' ? playerRamp : dinoRamp).length} levels</span>
            )}
          </button>
        ))}
      </div>

      <div className={`${card} border rounded-xl p-4 space-y-3`}>
        <div className="flex flex-wrap gap-2">
          {tab === 'player' && <button onClick={() => onChangePlayer(VANILLA.map(x => ({ xp: x })))} className={`text-xs px-3 py-1.5 rounded-lg border font-medium ${dark?'border-gray-700 text-gray-400 hover:bg-gray-800':'border-gray-200 text-gray-500 hover:bg-gray-50'} transition-colors`}>Use Vanilla (105 levels)</button>}
          <button onClick={() => setRamp([])} className="text-xs px-3 py-1.5 rounded-lg border font-medium text-red-400 border-red-800/50 hover:bg-red-950/20 transition-colors">Clear Ramp</button>
          <button onClick={() => setRamp([...ramp, { xp: ramp.length > 0 ? Math.round(ramp[ramp.length-1].xp * 1.15) : 100 }])} className="text-xs px-3 py-1.5 rounded-lg bg-green-700/20 border border-green-700/40 text-green-400 hover:bg-green-700/30 font-medium transition-colors">+ Add Level</button>
          <button onClick={() => ramp.length > 0 && setRamp(ramp.slice(0,-1))} className="text-xs px-3 py-1.5 rounded-lg bg-yellow-700/10 border border-yellow-700/30 text-yellow-400 hover:bg-yellow-700/20 font-medium transition-colors">− Remove Last</button>
        </div>

        <div className={`flex flex-wrap gap-2 items-center border-t pt-3 ${dark?'border-gray-800':'border-gray-100'}`}>
          <span className={`text-xs font-bold ${dark?'text-gray-400':'text-gray-500'}`}>⚡ Generate Geometric Ramp:</span>
          <label className={`flex items-center gap-1 text-xs ${dark?'text-gray-500':'text-gray-400'}`}>Levels <input type="number" value={gl} onChange={e=>setGl(Number(e.target.value))} min={1} max={500} className={`w-14 ml-1 ${inpCls}`}/></label>
          <label className={`flex items-center gap-1 text-xs ${dark?'text-gray-500':'text-gray-400'}`}>Base XP <input type="number" value={gb} onChange={e=>setGb(Number(e.target.value))} min={1} className={`w-16 ml-1 ${inpCls}`}/></label>
          <label className={`flex items-center gap-1 text-xs ${dark?'text-gray-500':'text-gray-400'}`}>Multiplier <input type="number" value={gm} step={0.01} min={1} max={3} onChange={e=>setGm(Number(e.target.value))} className={`w-16 ml-1 ${inpCls}`}/></label>
          <button onClick={() => setRamp(genGeo(gl, gb, gm))} className="text-xs bg-purple-700 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Generate</button>
          <span className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>Max XP @Lv{gl}: {Math.round(gb * Math.pow(gm, gl-1)).toLocaleString()}</span>
        </div>
      </div>

      {ramp.length > 0 ? (
        <div className={`${card} border rounded-xl p-4`}>
          <div className={`text-xs font-bold mb-3 ${dark?'text-gray-400':'text-gray-500'}`}>{ramp.length} levels — total XP to max: {ramp.reduce((a,b)=>a+b.xp,0).toLocaleString()}</div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-1.5 max-h-64 overflow-y-auto">
            {ramp.map((e, i) => (
              <div key={i} className={`flex flex-col items-center rounded-lg p-1.5 border ${dark?'bg-gray-800/50 border-gray-700':'bg-gray-50 border-gray-200'}`}>
                <span className={`text-[9px] font-mono mb-0.5 ${dark?'text-gray-600':'text-gray-400'}`}>Lv{i+1}</span>
                <input type="number" value={e.xp} min={0}
                  onChange={ev => { const n=[...ramp]; n[i]={xp:Number(ev.target.value)}; setRamp(n); }}
                  className={`w-full text-center text-[11px] py-0.5 font-mono border-0 bg-transparent focus:outline-none ${dark?'text-blue-300':'text-blue-700'}`}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={`${card} border rounded-xl p-8 text-center text-sm ${dark?'text-gray-600':'text-gray-400'}`}>
          No {tab} ramp configured — game uses default vanilla XP tables. Add levels or generate a ramp above.
        </div>
      )}

      {combined && (
        <div className={`${card} border rounded-xl p-4`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs font-bold ${dark?'text-gray-400':'text-gray-500'}`}>Game.ini Output</span>
            <button onClick={() => onCopy(combined, 'Level Ramp')} className="text-xs bg-green-700 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors font-semibold">📋 Copy</button>
          </div>
          <pre className={`ini-code text-[10px] max-h-20 overflow-y-auto rounded-lg p-2.5 ${dark?'bg-gray-950 text-cyan-400':'bg-gray-50 text-cyan-700'} break-all whitespace-pre-wrap`}>{combined}</pre>
          <p className={`text-[10px] mt-2 ${dark?'text-gray-600':'text-gray-400'}`}>⚠️ 1st LevelExperienceRampOverrides = Player, 2nd = Dino. Both in the same Game.ini file.</p>
        </div>
      )}
    </div>
  );
}
