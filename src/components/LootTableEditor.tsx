import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }


interface LootItem { classname: string; weight: number; minQty: number; maxQty: number; minQuality: number; maxQuality: number; }

const SUPPLY_CRATES = [
  { id:'white', name:'White Drop', color:'#f3f4f6', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[1,1] },
  { id:'green', name:'Green Drop', color:'#6ee7b7', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[1,2] },
  { id:'blue',  name:'Blue Drop',  color:'#93c5fd', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[2,3] },
  { id:'purple',name:'Purple Drop',color:'#c4b5fd', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[2,4] },
  { id:'yellow',name:'Yellow Drop',color:'#fde68a', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[3,5] },
  { id:'red',   name:'Red Drop',   color:'#fca5a5', class:'PrimalEntranceContainer_SupplyCrate_Base_C', quality:[4,6] },
];

const COMMON_ITEMS = [
  {l:'Flak Helmet',v:'PrimalItemArmor_FlakHelmet_C'},{l:'Flak Chest',v:'PrimalItemArmor_FlakChest_C'},
  {l:'Flak Legs',v:'PrimalItemArmor_FlakPants_C'},{l:'Flak Boots',v:'PrimalItemArmor_FlakBoots_C'},
  {l:'Riot Helmet',v:'PrimalItemArmor_RiotHelmet_C'},{l:'Longneck Rifle',v:'PrimalItemWeapon_SniperRifle_C'},
  {l:'Assault Rifle',v:'PrimalItemWeapon_AssaultRifle_C'},{l:'Rocket Launcher',v:'PrimalItemWeapon_RocketLauncher_C'},
  {l:'Shotgun',v:'PrimalItemWeapon_Shotgun_C'},{l:'Pump Shotgun',v:'PrimalItemWeapon_PumpShotgun_C'},
  {l:'Crossbow',v:'PrimalItemWeapon_CrossBow_C'},{l:'Metal Pickaxe',v:'PrimalItemTool_Pick_Metal_C'},
  {l:'Metal Hatchet',v:'PrimalItemTool_Hatchet_Metal_C'},{l:'Rex Saddle',v:'PrimalItemArmor_RexSaddle_C'},
  {l:'Argy Saddle',v:'PrimalItemArmor_ArgentavisSaddle_C'},{l:'Spyglass',v:'PrimalItemTool_Spyglass_C'},
  {l:'Simple Bullet',v:'PrimalItemAmmo_SimpleBullet_C'},{l:'Advanced Bullet',v:'PrimalItemAmmo_AdvancedBullet_C'},
  {l:'Medical Brew',v:'PrimalItemConsumable_HealingSalve_C'},{l:'Energy Brew',v:'PrimalItemConsumable_StaminaSalve_C'},
];

export default function LootTableEditor({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState(SUPPLY_CRATES[0]);
  const [items, setItems] = useState<LootItem[]>([]);
  const [minQuality, setMinQuality] = useState(1);
  const [maxQuality, setMaxQuality] = useState(5);
  const [preventDuplicates, setPreventDuplicates] = useState(false);
  const [numItems, setNumItems] = useState(3);

  const addItem = (cls: string) => {
    if (items.find(i=>i.classname===cls)) return;
    setItems(prev=>[...prev,{classname:cls,weight:1,minQty:1,maxQty:1,minQuality:1,maxQuality:5}]);
  };
  const removeItem = (cls: string) => setItems(prev=>prev.filter(i=>i.classname!==cls));
  const updateItem = (cls: string, field: keyof LootItem, val: number) =>
    setItems(prev=>prev.map(i=>i.classname===cls?{...i,[field]:val}:i));

  const ini = items.length > 0 ? `ConfigOverrideSupplyCrateItems=(SupplyCrateClassString="${selected.class}",MinItemSets=${numItems},MaxItemSets=${numItems},NumItemSetsPower=1.0,bSetsRandomWithoutReplacement=${preventDuplicates?'true':'false'},ItemSets=((${items.map(item=>`ItemEntries=((EntryWeight=${item.weight},ItemClassStrings=("${item.classname}"),ItemsWeights=(${item.weight}),MinQuantity=${item.minQty},MaxQuantity=${item.maxQty},MinQuality=${item.minQuality},MaxQuality=${item.maxQuality}))`).join(',')},MinNumItems=1,MaxNumItems=${numItems},NumItemsPower=1.0,SetWeight=1.0,bItemsRandomWithoutReplacement=true)))` : '';

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inp = `border rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-orange-500 text-center ${dark?'bg-gray-800 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const label = dark ? 'text-gray-600' : 'text-gray-400';


  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-yellow-700 to-orange-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">📦</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Supply Drop Loot Table Editor</h2>
          <p className="text-xs text-white/60 mt-0.5">Customize what items spawn in supply drops. Generates ConfigOverrideSupplyCrateItems= entries for Game.ini.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Crate selector + settings */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>📦 Supply Drop Type</h3>
            <div className="space-y-1.5">
              {SUPPLY_CRATES.map(c=>(
                <button key={c.id} onClick={()=>setSelected(c)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition-all ${selected.id===c.id?'border-orange-400/50 bg-orange-500/10':`${dark?'border-white/[0.06] hover:border-white/[0.1]':'border-gray-200 hover:border-gray-300'}`}`}>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 shrink-0" style={{background:c.color}}/>
                  <span className={`text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{c.name}</span>
                  <span className={`ml-auto text-[9px] ${label}`}>Q{c.quality[0]}-{c.quality[1]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={`${card} border rounded-2xl p-4 space-y-3`}>
            <h3 className={`text-xs font-black uppercase tracking-wider ${label}`}>⚙️ Crate Settings</h3>
            <div className="flex items-center justify-between">
              <span className={`text-xs ${dark?'text-gray-400':'text-gray-600'}`}>Items per drop</span>
              <input type="number" value={numItems} min={1} max={20} onChange={e=>setNumItems(Number(e.target.value))} className={`w-14 ${inp}`}/>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-xs ${dark?'text-gray-400':'text-gray-600'}`}>Min Quality</span>
              <input type="number" value={minQuality} min={1} max={6} onChange={e=>setMinQuality(Number(e.target.value))} className={`w-14 ${inp}`}/>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-xs ${dark?'text-gray-400':'text-gray-600'}`}>Max Quality</span>
              <input type="number" value={maxQuality} min={1} max={6} onChange={e=>setMaxQuality(Number(e.target.value))} className={`w-14 ${inp}`}/>
            </div>
            <label className={`flex items-center gap-2 text-xs cursor-pointer ${dark?'text-gray-400':'text-gray-600'}`}>
              <input type="checkbox" checked={preventDuplicates} onChange={e=>setPreventDuplicates(e.target.checked)} className="accent-orange-500"/>
              Prevent Duplicate Items
            </label>
          </div>
        </div>

        {/* Item picker */}
        <div className={`${card} border rounded-2xl p-4`}>
          <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🎒 Add Items to Drop</h3>
          <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto mb-3">
            {COMMON_ITEMS.map(item=>{
              const has = items.some(i=>i.classname===item.v);
              return (
                <button key={item.v} onClick={()=>addItem(item.v)} disabled={has}
                  className={`text-[10px] px-2 py-1 rounded-lg border font-medium transition-all ${has?'opacity-40 cursor-default':(dark?'border-white/10 bg-white/5 hover:bg-orange-500/10 hover:border-orange-500/30 text-gray-400':'border-gray-200 hover:border-orange-300 hover:bg-orange-50 text-gray-600')}`}>
                  {has?'✓ ':''}{item.l}
                </button>
              );
            })}
          </div>
          <div className={`text-[10px] font-bold uppercase tracking-wider mb-2 ${label}`}>Items in Loot Table ({items.length})</div>
          {items.length === 0 ? (
            <div className={`text-center py-4 text-xs ${label}`}>Click items above to add them</div>
          ) : (
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {items.map(item=>{
                const found = COMMON_ITEMS.find(c=>c.v===item.classname);
                return (
                  <div key={item.classname} className={`flex items-center gap-2 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                    <span className={`flex-1 text-[10px] font-medium ${dark?'text-gray-300':'text-gray-700'}`}>{found?.l||item.classname.split('_').slice(1,-1).join(' ')}</span>
                    <div className="flex items-center gap-1">
                      <span className={`text-[9px] ${label}`}>W:</span>
                      <input type="number" value={item.weight} min={0.1} step={0.1} onChange={e=>updateItem(item.classname,'weight',Number(e.target.value))} className={`w-10 ${inp}`}/>
                    </div>
                    <button onClick={()=>removeItem(item.classname)} className="text-red-500/60 hover:text-red-400 text-sm font-bold">×</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Output */}
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <h3 className={`text-xs font-black uppercase tracking-wider ${label}`}>📄 Game.ini Output</h3>
          {ini ? (
            <>
              <pre className={`text-[10px] font-mono p-3 rounded-xl max-h-64 overflow-y-auto break-all whitespace-pre-wrap ${dark?'bg-gray-950 text-blue-300':'bg-gray-50 text-blue-700'}`}>{ini}</pre>
              <button onClick={()=>onCopy(ini,'Loot Table')} className="w-full py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black transition-all">📋 Copy to Game.ini</button>
              <div className={`text-[10px] ${label}`}>Paste this into Game.ini under [/Script/ShooterGame.ShooterGameMode]</div>
            </>
          ) : (
            <div className={`text-center py-12 text-xs ${label}`}>Add items to the loot table to generate output</div>
          )}
        </div>
      </div>
    </div>
  );
}
