import { useState } from 'react';
import { Theme } from '../App';

interface SpawnEntry { tag: string; factor: number; override: boolean; limit: number; }
interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

const TAGS = ['Rex','Raptor','Trike','Stego','Parasaur','Bronto','Ankylo','Spino','Carno','Sarco',
  'Scorpion','Turtle','Dodo','Mammoth','Phiomia','Moschops','Ptera','Argy','Quetz','Ichthy',
  'Manta','Megalodon','Mosasaur','Plesiosaur','Piranha','Coel','Beelzebufo','Direbear','Direwolf',
  'Mega','Megatherium','Chalicotherium','Baryonyx','Saber','Doedicurus','Therizino','Giga',
  'Alpha_Rex','Alpha_Meg','Alpha_Mosa','Boss_Spider','Boss_Dragon','Boss_Monkey','Wyvern',
  'Basilisk','Reaper','Nameless','Ravager','Karkinos','Shinehorn','Featherlight','Glowtail',
  'Bulbdog','Magmasaur','Bloodstalker','Shadowmane','Fjordhawk','Noglin','Amargasaurus',
  'Iguanodon','Para','Diplodocus','Lystro','Ovis','Unicorn','Equus','Hyaenodon','Thylacoleo',
];

export default function DinoSpawnEditor({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [entries, setEntries] = useState<SpawnEntry[]>([]);
  const [nf, setNf] = useState(1); const [no, setNo] = useState(false); const [nl, setNl] = useState(0.5);
  const [search, setSearch] = useState('');

  const add = (tag: string) => { if (!tag || entries.find(e => e.tag === tag)) return; setEntries(p => [...p, { tag, factor: nf, override: no, limit: nl }]); };
  const rem = (i: number) => setEntries(p => p.filter((_,idx) => idx !== i));
  const upd = (i: number, f: keyof SpawnEntry, v: string | number | boolean) => setEntries(p => p.map((e,idx) => idx===i ? {...e,[f]:v} : e));

  const lines = entries.map(e => `DinoSpawnWeightMultipliers=(DinoNameTag=${e.tag},SpawnWeightMultiplier=${e.factor},bOverrideSpawnLimitPercentage=${e.override?'True':'False'},SpawnLimitPercentage=${e.limit})`).join('\n');
  const card = dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inpCls = `border rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800 border-gray-700 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const filteredTags = TAGS.filter(t => !search || t.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-gradient-to-r from-green-700 to-emerald-900 rounded-2xl p-4 border border-white/10 flex items-center gap-3">
        <span className="text-3xl">🦕</span>
        <div className="flex-1">
          <h2 className="text-base font-bold text-white">Dino Spawn Weight Multipliers</h2>
          <p className="text-xs text-white/60 mt-0.5">Adjust spawn rates per creature type. DinoSpawnWeightMultipliers go in Game.ini under [/Script/ShooterGame.ShooterGameMode].</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-8 h-8 flex items-center justify-center">×</button>
      </div>

      <div className={`${card} border rounded-xl p-4 space-y-3`}>
        <div className="flex flex-wrap gap-3 items-center">
          <label className={`flex items-center gap-1.5 text-xs font-medium ${dark?'text-gray-400':'text-gray-500'}`}>Weight× <input type="number" step={0.1} value={nf} onChange={e=>setNf(Number(e.target.value))} min={0} className={`w-16 ml-1 ${inpCls}`}/></label>
          <label className={`flex items-center gap-1.5 text-xs cursor-pointer font-medium ${dark?'text-gray-400':'text-gray-500'}`}><input type="checkbox" checked={no} onChange={e=>setNo(e.target.checked)} className="accent-orange-500"/>Override Limit</label>
          {no && <label className={`flex items-center gap-1.5 text-xs font-medium ${dark?'text-gray-400':'text-gray-500'}`}>Limit% <input type="number" step={0.01} value={nl} min={0} max={1} onChange={e=>setNl(Number(e.target.value))} className={`w-16 ml-1 ${inpCls}`}/></label>}
          {entries.length > 0 && (
            <button onClick={() => setEntries([])} className="ml-auto text-xs text-red-400 border border-red-800/50 px-2.5 py-1.5 rounded-lg hover:bg-red-950/20 font-medium transition-colors">Clear all</button>
          )}
        </div>

        <div className="flex gap-2">
          <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Filter creatures..." className={`flex-1 max-w-48 ${inpCls}`}/>
          <button onClick={() => { TAGS.forEach(t => !entries.find(e=>e.tag===t) && setEntries(p=>[...p,{tag:t,factor:nf,override:no,limit:nl}])); }} className="text-xs bg-purple-700 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0">Add All ({filteredTags.length})</button>
        </div>

        <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
          {filteredTags.map(t => {
            const has = entries.find(e=>e.tag===t);
            return (
              <button key={t} onClick={() => has ? rem(entries.findIndex(e=>e.tag===t)) : add(t)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${has ? (dark?'border-orange-500/50 bg-orange-950/20 text-orange-400':'border-orange-300 bg-orange-50 text-orange-700') : (dark?'border-gray-700 text-gray-500 hover:border-gray-600 hover:text-gray-300':'border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700')}`}>
                {has ? '✓ ' : ''}{t}
              </button>
            );
          })}
        </div>
      </div>

      {entries.length > 0 && (
        <>
          <div className={`${card} border rounded-xl overflow-hidden`}>
            <div className={`px-4 py-2.5 border-b flex items-center justify-between ${dark?'border-gray-800 bg-gray-800/40':'border-gray-100 bg-gray-50'}`}>
              <span className={`text-xs font-bold ${dark?'text-gray-400':'text-gray-500'}`}>{entries.length} spawn overrides</span>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y divide-gray-800/20">
              {entries.map((e, i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-2 group ${dark?'hover:bg-gray-800/30':'hover:bg-gray-50'}`}>
                  <span className={`font-bold text-xs w-32 shrink-0 ${dark?'text-green-400':'text-green-700'}`}>{e.tag}</span>
                  <label className={`flex items-center gap-1 text-xs ${dark?'text-gray-500':'text-gray-400'}`}>×<input type="number" step={0.1} value={e.factor} onChange={ev=>upd(i,'factor',Number(ev.target.value))} min={0} className={`w-14 ${inpCls}`}/></label>
                  <label className={`flex items-center gap-1 text-xs cursor-pointer ${dark?'text-gray-500':'text-gray-400'}`}><input type="checkbox" checked={e.override} onChange={ev=>upd(i,'override',ev.target.checked)} className="accent-orange-500"/>Limit</label>
                  {e.override && <label className={`flex items-center gap-1 text-xs ${dark?'text-gray-500':'text-gray-400'}`}>%<input type="number" step={0.01} value={e.limit} min={0} max={1} onChange={ev=>upd(i,'limit',Number(ev.target.value))} className={`w-14 ${inpCls}`}/></label>}
                  <button onClick={()=>rem(i)} className="ml-auto text-red-500/50 hover:text-red-400 opacity-0 group-hover:opacity-100 font-bold w-5 shrink-0 transition-all">×</button>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} border rounded-xl p-4`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-bold ${dark?'text-gray-400':'text-gray-500'}`}>Game.ini Output ({entries.length} entries)</span>
              <button onClick={() => onCopy(lines, 'Spawn Weights')} className="text-xs bg-green-700 hover:bg-green-600 text-white px-3 py-1 rounded-lg font-semibold transition-colors">📋 Copy</button>
            </div>
            <pre className={`ini-code text-[10px] max-h-24 overflow-y-auto rounded-lg p-2.5 ${dark?'bg-gray-950 text-green-400':'bg-gray-50 text-green-700'} break-all whitespace-pre-wrap`}>{lines}</pre>
          </div>
        </>
      )}
    </div>
  );
}
