import { useState } from 'react';
import { StackEntry, Theme } from '../App';

const COMMON = [
  {l:'Stone',v:'PrimalItemResource_Stone_C'},{l:'Wood',v:'PrimalItemResource_Wood_C'},{l:'Thatch',v:'PrimalItemResource_Thatch_C'},
  {l:'Fiber',v:'PrimalItemResource_Fibers_C'},{l:'Flint',v:'PrimalItemResource_Flint_C'},{l:'Metal Ore',v:'PrimalItemResource_Metal_C'},
  {l:'Metal Ingot',v:'PrimalItemResource_MetalIngot_C'},{l:'Crystal',v:'PrimalItemResource_Crystal_C'},{l:'Obsidian',v:'PrimalItemResource_Obsidian_C'},
  {l:'Polymer',v:'PrimalItemResource_Polymer_C'},{l:'Organic Polymer',v:'PrimalItemResource_Polymer_Organic_C'},{l:'Electronics',v:'PrimalItemResource_Electronics_C'},
  {l:'Cementing Paste',v:'PrimalItemResource_ChitinPaste_C'},{l:'Hide',v:'PrimalItemResource_Hide_C'},{l:'Chitin',v:'PrimalItemResource_Chitin_C'},
  {l:'Keratin',v:'PrimalItemResource_Keratin_C'},{l:'Pelt',v:'PrimalItemResource_Pelt_C'},{l:'Silica Pearls',v:'PrimalItemResource_Silicon_C'},
  {l:'Oil',v:'PrimalItemResource_Oil_C'},{l:'Black Pearl',v:'PrimalItemResource_BlackPearl_C'},{l:'Charcoal',v:'PrimalItemResource_Charcoal_C'},
  {l:'Gunpowder',v:'PrimalItemResource_Gunpowder_C'},{l:'Sparkpowder',v:'PrimalItemResource_Sparkpowder_C'},{l:'Gasoline',v:'PrimalItemResource_Gasoline_C'},
  {l:'Raw Meat',v:'PrimalItemConsumable_RawMeat_C'},{l:'Raw Prime Meat',v:'PrimalItemConsumable_RawPrimeMeat_C'},{l:'Cooked Meat',v:'PrimalItemConsumable_CookedMeat_C'},
  {l:'Cooked Prime Meat',v:'PrimalItemConsumable_CookedPrimeMeat_C'},{l:'Narcoberry',v:'PrimalItemConsumable_Berry_Narcoberry_C'},
  {l:'Stimberry',v:'PrimalItemConsumable_Berry_Stimberry_C'},{l:'Narcotics',v:'PrimalItemConsumable_Narcotic_C'},
  {l:'Bio Toxin',v:'PrimalItemConsumable_Biotoxin_C'},{l:'Simple Bullet',v:'PrimalItemAmmo_SimpleBullet_C'},
  {l:'Advanced Bullet',v:'PrimalItemAmmo_AdvancedBullet_C'},{l:'Simple Rifle Bullet',v:'PrimalItemAmmo_SimpleRifleBullet_C'},
  {l:'Element',v:'PrimalItemResource_Element_C'},{l:'Element Shard',v:'PrimalItemResource_ElementShard_C'},
  {l:'Element Dust',v:'PrimalItemResource_ElementDust_C'},{l:'Sulfur',v:'PrimalItemResource_Sulfur_C'},
  {l:'Sap',v:'PrimalItemResource_Sap_C'},{l:'Rare Flower',v:'PrimalItemResource_RareFlower_C'},
  {l:'Rare Mushroom',v:'PrimalItemResource_RareMushroom_C'},{l:'Leech Blood',v:'PrimalItemResource_LeechBlood_C'},
  {l:'Angler Gel',v:'PrimalItemResource_AnglerGel_C'},{l:'Propellant',v:'PrimalItemResource_Propellant_C'},
];

interface Props { theme: Theme; stacks: StackEntry[]; onChange: (s: StackEntry[]) => void; onClose: () => void; onCopy: (t: string, l: string) => void; }

export default function StackSizeEditor({ theme, stacks, onChange, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [qty, setQty] = useState(1000); const [ignore, setIgnore] = useState(true);
  const [custom, setCustom] = useState('');
  const [searchItems, setSearchItems] = useState('');

  const add = (item: string) => {
    if (!item.trim() || stacks.find(s => s.item === item)) return;
    onChange([...stacks, { item: item.trim(), qty, ignore }]);
  };
  const remove = (i: number) => onChange(stacks.filter((_, idx) => idx !== i));
  const update = (i: number, f: keyof StackEntry, v: string | number | boolean) =>
    onChange(stacks.map((s, idx) => idx === i ? { ...s, [f]: v } : s));
  const updateAll = (field: 'qty' | 'ignore', v: number | boolean) =>
    onChange(stacks.map(s => ({ ...s, [field]: v })));

  const addAllCommon = () => {
    const exist = new Set(stacks.map(s => s.item));
    onChange([...stacks, ...COMMON.filter(c => !exist.has(c.v)).map(c => ({ item: c.v, qty, ignore }))]);
  };

  const lines = stacks.map(s =>
    `ConfigOverrideItemMaxQuantity=(ItemClassString="${s.item}",Quantity=(MaxItemQuantity=${s.qty},bIgnoreMultiplier=${s.ignore ? 'true' : 'false'}))`
  ).join('\n');

  const filteredCommon = COMMON.filter(c => !searchItems || c.l.toLowerCase().includes(searchItems.toLowerCase()));
  const card = dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inpCls = `border rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800 border-gray-700 text-white placeholder-gray-600':'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'}`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-gradient-to-r from-yellow-600 to-amber-800 rounded-2xl p-4 border border-white/10 flex items-center gap-3">
        <span className="text-3xl">📦</span>
        <div className="flex-1">
          <h2 className="text-base font-bold text-white">Custom Stack Size Overrides</h2>
          <p className="text-xs text-white/60 mt-0.5">Override max stack sizes per item. Goes in Game.ini as ConfigOverrideItemMaxQuantity entries.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-8 h-8 flex items-center justify-center">×</button>
      </div>

      <div className={`${card} border rounded-xl p-4 space-y-3`}>
        {/* Settings row */}
        <div className="flex flex-wrap gap-3 items-center">
          <label className={`flex items-center gap-1.5 text-xs ${dark?'text-gray-400':'text-gray-500'} font-medium`}>
            Stack Size:
            <input type="number" value={qty} onChange={e => setQty(Number(e.target.value))} min={1} className={`w-20 ${inpCls}`} />
          </label>
          <label className={`flex items-center gap-1.5 text-xs cursor-pointer ${dark?'text-gray-400':'text-gray-500'} font-medium`}>
            <input type="checkbox" checked={ignore} onChange={e => setIgnore(e.target.checked)} className="accent-orange-500" />
            Ignore ItemStackSizeMultiplier
          </label>
          {stacks.length > 0 && (
            <div className={`ml-auto flex gap-2`}>
              <button onClick={() => updateAll('qty', qty)} className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium ${dark?'border-gray-700 text-gray-400 hover:bg-gray-800':'border-gray-200 text-gray-500 hover:bg-gray-50'} transition-colors`}>
                Set all to {qty}
              </button>
              <button onClick={() => onChange([])} className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium text-red-400 ${dark?'border-gray-700 hover:bg-red-950/20':'border-gray-200 hover:bg-red-50'} transition-colors`}>
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Common items grid */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <input type="text" value={searchItems} onChange={e => setSearchItems(e.target.value)} placeholder="Filter items..." className={`flex-1 max-w-48 ${inpCls}`} />
            <button onClick={addAllCommon} className="text-xs bg-purple-700 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Add All Filtered ({filteredCommon.length})</button>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
            {filteredCommon.map(c => {
              const already = stacks.some(s => s.item === c.v);
              return (
                <button key={c.v} onClick={() => add(c.v)} disabled={already}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${already ? (dark?'border-gray-800 text-gray-700 cursor-default':'border-gray-100 text-gray-300 cursor-default') : (dark?'border-gray-700 text-gray-400 hover:border-orange-500/50 hover:text-orange-300 hover:bg-orange-950/20':'border-gray-200 text-gray-600 hover:border-orange-300 hover:bg-orange-50')}`}>
                  {already ? '✓ ' : ''}{c.l}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom class */}
        <div className="flex gap-2 items-center">
          <input type="text" value={custom} onChange={e => setCustom(e.target.value)} placeholder="Custom class string: PrimalItemResource_Stone_C"
            className={`flex-1 font-mono ${inpCls}`}
            onKeyDown={e => { if (e.key === 'Enter') { add(custom); setCustom(''); }}} />
          <button onClick={() => { add(custom); setCustom(''); }} className="text-xs bg-green-700 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0">+ Add Custom</button>
        </div>
      </div>

      {/* Entries */}
      {stacks.length > 0 && (
        <div className={`${card} border rounded-xl overflow-hidden`}>
          <div className={`px-4 py-2.5 border-b flex items-center justify-between ${dark?'border-gray-800 bg-gray-800/40':'border-gray-100 bg-gray-50'}`}>
            <span className={`text-xs font-bold ${dark?'text-gray-400':'text-gray-500'}`}>{stacks.length} overrides configured</span>
            <button onClick={() => onCopy(lines, 'Stack Overrides')} className="text-xs bg-green-700 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors font-semibold">📋 Copy All</button>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-gray-800/30">
            {stacks.map((s, i) => {
              const label = COMMON.find(c => c.v === s.item)?.l;
              return (
                <div key={i} className={`flex items-center gap-2.5 px-4 py-2 group transition-colors ${dark?'hover:bg-gray-800/30':'hover:bg-gray-50'}`}>
                  <div className="flex-1 min-w-0">
                    {label && <div className={`text-xs font-semibold ${dark?'text-orange-400':'text-orange-600'}`}>{label}</div>}
                    <div className={`text-[10px] font-mono truncate ${dark?'text-gray-600':'text-gray-400'}`}>{s.item}</div>
                  </div>
                  <input type="number" value={s.qty} min={1} onChange={e => update(i,'qty',Number(e.target.value))}
                    className={`w-20 ${inpCls} text-center`} />
                  <label className={`flex items-center gap-1 text-[10px] cursor-pointer whitespace-nowrap ${dark?'text-gray-500':'text-gray-400'}`}>
                    <input type="checkbox" checked={s.ignore} onChange={e => update(i,'ignore',e.target.checked)} className="accent-orange-500" />
                    Ignore×
                  </label>
                  <button onClick={() => remove(i)} className="text-red-500/60 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-sm font-bold w-5 shrink-0">×</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
