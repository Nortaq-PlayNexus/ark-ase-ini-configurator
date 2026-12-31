import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t:string,l:string)=>void; }

type BuilderType = 'summon'|'give'|'teleport'|'setstat'|'broadcast'|'dinocolor';

const DINOS_SPAWN = [
  {name:'Rex',bp:'Rex_Character_BP_C'},{name:'Raptor',bp:'Raptor_Character_BP_C'},
  {name:'Argentavis',bp:'Argent_Character_BP_C'},{name:'Quetzal',bp:'Quetz_Character_BP_C'},
  {name:'Giganotosaurus',bp:'Gigant_Character_BP_C'},{name:'Spino',bp:'Spino_Character_BP_C'},
  {name:'Carno',bp:'Carno_Character_BP_C'},{name:'Ankylosaurus',bp:'Ankylo_Character_BP_C'},
  {name:'Triceratops',bp:'Trike_Character_BP_C'},{name:'Stegosaurus',bp:'Stego_Character_BP_C'},
  {name:'Brontosaurus',bp:'Bronto_Character_BP_C'},{name:'Mammoth',bp:'Mammoth_Character_BP_C'},
  {name:'Dire Wolf',bp:'Direwolf_Character_BP_C'},{name:'Dire Bear',bp:'Direbear_Character_BP_C'},
  {name:'Sabertooth',bp:'Saber_Character_BP_C'},{name:'Allosaurus',bp:'Allo_Character_BP_C'},
  {name:'Baryonyx',bp:'Baryonyx_Character_BP_C'},{name:'Therizino',bp:'Therizino_Character_BP_C'},
  {name:'Megalodon',bp:'Megalodon_Character_BP_C'},{name:'Mosasaurus',bp:'Mosa_Character_BP_C'},
  {name:'Wyvern (Fire)',bp:'Wyvern_Character_BP_Fire_C'},{name:'Wyvern (Lightning)',bp:'Wyvern_Character_BP_Lightning_C'},
  {name:'Wyvern (Poison)',bp:'Wyvern_Character_BP_Poison_C'},{name:'Rock Drake',bp:'RockDrake_Character_BP_C'},
  {name:'Reaper King',bp:'Xenomorph_Character_BP_Male_C'},{name:'Managarmr',bp:'IceJumper_Character_BP_C'},
  {name:'Snow Owl',bp:'Owl_Character_BP_C'},{name:'Shadowmane',bp:'Shadowmane_Character_BP_C'},
  {name:'Giga (tamed)',bp:'Gigant_Character_BP_C'},{name:'Titan (Forest)',bp:'ForestKaiju_Character_BP_C'},
];

const PLAYER_STATS = [
  {name:'Health',idx:0},{name:'Stamina',idx:1},{name:'Torpidity',idx:2},{name:'Oxygen',idx:3},
  {name:'Food',idx:4},{name:'Water',idx:5},{name:'Weight',idx:7},{name:'Melee',idx:8},
  {name:'Speed',idx:9},{name:'Fortitude',idx:10},{name:'Crafting',idx:11},
];

const ITEMS_GIVE = [
  {name:'Element',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/PrimalItemResource_Element.PrimalItemResource_Element'"},
  {name:'Metal Ingot',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_MetalIngot.PrimalItemResource_MetalIngot'"},
  {name:'Crystal',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Crystal.PrimalItemResource_Crystal'"},
  {name:'Black Pearl',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_BlackPearl.PrimalItemResource_BlackPearl'"},
  {name:'Polymer',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Polymer.PrimalItemResource_Polymer'"},
  {name:'Electronics',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Electronics.PrimalItemResource_Electronics'"},
  {name:'Cementing Paste',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_ChitinPaste.PrimalItemResource_ChitinPaste'"},
  {name:'Rex Saddle',bp:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Saddles/PrimalItemArmor_RexSaddle.PrimalItemArmor_RexSaddle'"},
];

export default function CommandBuilder({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [type, setType] = useState<BuilderType>('summon');
  // Summon
  const [dinoSearch, setDinoSearch] = useState('');
  const [selectedDino, setSelectedDino] = useState(DINOS_SPAWN[0]);
  const [dinoLevel, setDinoLevel] = useState(150);
  const [tamed, setTamed] = useState(false);
  // Give
  const [giveItem, setGiveItem] = useState(ITEMS_GIVE[0]);
  const [giveQty, setGiveQty] = useState(100);
  const [giveQuality, setGiveQuality] = useState(0);
  const [giveBP, setGiveBP] = useState(false);
  // Teleport
  const [tx, setTx] = useState(100); const [ty, setTy] = useState(100); const [tz, setTz] = useState(100);
  // SetStat
  const [statIdx, setStatIdx] = useState(0); const [statVal, setStatVal] = useState(100);
  // Broadcast
  const [msg, setMsg] = useState('Server restarting in 5 minutes!');
  // Dino color
  const [colorRegion, setColorRegion] = useState(0); const [colorId, setColorId] = useState(1);

  const command = useMemo(() => {
    switch(type) {
      case 'summon': return tamed
        ? `cheat GMSummon "${selectedDino.bp}" ${dinoLevel}`
        : `cheat Summon ${selectedDino.bp}`;
      case 'give': return `cheat GiveItem "${giveItem.bp}" ${giveQty} ${giveQuality} ${giveBP}`;
      case 'teleport': return `cheat SetPlayerPos ${tx} ${ty} ${tz}`;
      case 'setstat': return `cheat SetPlayerStat ${statIdx} ${statVal}`;
      case 'broadcast': return `cheat Broadcast "${msg}"`;
      case 'dinocolor': return `cheat SetTargetDinoColor ${colorRegion} ${colorId}`;
      default: return '';
    }
  }, [type, selectedDino, dinoLevel, tamed, giveItem, giveQty, giveQuality, giveBP, tx, ty, tz, statIdx, statVal, msg, colorRegion, colorId]);

  const filteredDinos = DINOS_SPAWN.filter(d => !dinoSearch || d.name.toLowerCase().includes(dinoSearch.toLowerCase()));

  const card = dark?'bg-gray-900 border-white/[0.06]':'bg-white border-gray-200';
  const inp = `border rounded-xl px-3 py-2 text-sm outline-none focus:border-orange-500 transition-colors ${dark?'bg-gray-800/80 border-white/[0.08] text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const lbl = dark?'text-gray-500':'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-2 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;


  const TYPES: {id:BuilderType; label:string; icon:string}[] = [
    {id:'summon',label:'Spawn Dino',icon:'🦕'},{id:'give',label:'Give Item',icon:'🎁'},
    {id:'teleport',label:'Teleport',icon:'🌀'},{id:'setstat',label:'Set Stat',icon:'📊'},
    {id:'broadcast',label:'Broadcast',icon:'📢'},{id:'dinocolor',label:'Dino Color',icon:'🎨'},
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-cyan-700 to-blue-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">⚡</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Admin Command Builder</h2>
          <p className="text-xs text-white/60 mt-0.5">Visual builder for complex admin commands. No memorization required — just fill and copy.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Command type tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {TYPES.map(t=>(
          <button key={t.id} onClick={()=>setType(t.id)}
            className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border transition-all hover:scale-[1.03] ${type===t.id?'bg-orange-600/15 border-orange-500/30 text-orange-400':(`${card} hover:border-white/10 ${dark?'text-gray-500':'text-gray-500'}`)}`}>
            <span className="text-2xl">{t.icon}</span>
            <span className={`text-[10px] font-bold ${type===t.id?'text-orange-400':(dark?'text-gray-500':'text-gray-500')}`}>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Command output */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>Generated Command</div>
        <div className={`flex items-center gap-3 p-3.5 rounded-xl font-mono text-sm ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>
          <code className="flex-1 break-all">{command}</code>
          <button onClick={()=>onCopy(command,'Admin Command')} className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white transition-all">📋 Copy</button>
        </div>
        <div className={`text-[10px] mt-2 ${lbl}`}>Requires: <code className="font-mono">enablecheats [adminpassword]</code> first</div>
      </div>

      {/* Builder form */}
      {type==='summon' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>🦕 Spawn Options</div>
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.07]':'bg-gray-50 border-gray-200'}`}>
            <span>🔍</span>
            <input value={dinoSearch} onChange={e=>setDinoSearch(e.target.value)} placeholder="Search dino…" className="flex-1 bg-transparent text-xs outline-none"/>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 max-h-40 overflow-y-auto">
            {filteredDinos.map(d=>(
              <button key={d.bp} onClick={()=>setSelectedDino(d)}
                className={`text-[11px] px-2.5 py-2 rounded-xl border font-medium transition-all text-left truncate ${selectedDino.bp===d.bp?'bg-orange-600/15 border-orange-500/30 text-orange-400':`${dark?'border-white/[0.05] text-gray-400 hover:border-white/10 hover:text-gray-200':'border-gray-200 text-gray-500 hover:border-gray-300'}`}`}>
                {d.name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>Level: <input type="number" value={dinoLevel} min={1} max={500} onChange={e=>setDinoLevel(Number(e.target.value))} className={`w-16 text-center ${inp} py-1.5`}/></label>
            <label className={`flex items-center gap-2 text-xs cursor-pointer ${lbl}`}><input type="checkbox" checked={tamed} onChange={e=>setTamed(e.target.checked)} className="accent-orange-500"/> Tamed (GMSummon)</label>
          </div>
        </div>
      )}

      {type==='give' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>🎁 Item Options</div>
          <select value={giveItem.name} onChange={e=>setGiveItem(ITEMS_GIVE.find(i=>i.name===e.target.value)||ITEMS_GIVE[0])} className={`w-full ${inp}`}>
            {ITEMS_GIVE.map(i=><option key={i.name}>{i.name}</option>)}
          </select>
          <div className="flex flex-wrap gap-3">
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>Quantity: <input type="number" value={giveQty} min={1} max={10000} onChange={e=>setGiveQty(Number(e.target.value))} className={`w-20 text-center ${inp} py-1.5`}/></label>
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>Quality (0-5): <input type="number" value={giveQuality} min={0} max={5} onChange={e=>setGiveQuality(Number(e.target.value))} className={`w-14 text-center ${inp} py-1.5`}/></label>
            <label className={`flex items-center gap-2 text-xs cursor-pointer ${lbl}`}><input type="checkbox" checked={giveBP} onChange={e=>setGiveBP(e.target.checked)} className="accent-orange-500"/> Blueprint</label>
          </div>
        </div>
      )}

      {type==='teleport' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>🌀 Coordinates</div>
          <div className="grid grid-cols-3 gap-3">
            {([['X',tx,setTx],['Y',ty,setTy],['Z',tz,setTz]] as [string,number,(v:number)=>void][]).map(([label,val,set])=>(
              <label key={label} className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>{label}
                <input type="number" value={val} onChange={e=>set(Number(e.target.value))} className={`${inp} py-1.5 text-center`}/>
              </label>
            ))}
          </div>
          <div className={`text-[10px] ${lbl}`}>Use <code className="font-mono">cheat getpos</code> in-game to get your current coordinates.</div>
        </div>
      )}

      {type==='setstat' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>📊 Stat Settings</div>
          <div className="flex flex-wrap gap-3">
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Stat
              <select value={statIdx} onChange={e=>setStatIdx(Number(e.target.value))} className={`${inp} py-1.5`}>
                {PLAYER_STATS.map(s=><option key={s.idx} value={s.idx}>{s.name} (idx {s.idx})</option>)}
              </select>
            </label>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Value
              <input type="number" value={statVal} min={0} max={99999} onChange={e=>setStatVal(Number(e.target.value))} className={`w-24 text-center ${inp} py-1.5`}/>
            </label>
          </div>
          <div className={`text-[10px] ${lbl}`}>Sets your current value of the selected stat (not max). Use SetPlayerStat to quickly restore HP/Stamina.</div>
        </div>
      )}

      {type==='broadcast' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>📢 Message</div>
          <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Enter broadcast message…" className={`w-full ${inp}`}/>
          <div className="flex flex-wrap gap-2">
            {['Server restarting in 5 minutes!','Welcome to our server!','Wild dino wipe in 10 minutes.','Event starting now!'].map(m=>(
              <button key={m} onClick={()=>setMsg(m)} className={btnBase}>{m}</button>
            ))}
          </div>
        </div>
      )}

      {type==='dinocolor' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>🎨 Color Target</div>
          <div className="flex gap-4 flex-wrap">
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>Region (0-5): <input type="number" value={colorRegion} min={0} max={5} onChange={e=>setColorRegion(Number(e.target.value))} className={`w-16 text-center ${inp} py-1.5`}/></label>
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>Color ID (1-60): <input type="number" value={colorId} min={1} max={60} onChange={e=>setColorId(Number(e.target.value))} className={`w-16 text-center ${inp} py-1.5`}/></label>
          </div>
          <div className={`text-[10px] ${lbl}`}>Target a tamed dino first. Region 0=body, 1=highlights, 2=secondary, 3=patches, 4=underbelly, 5=accents.</div>
        </div>
      )}
    </div>
  );
}
