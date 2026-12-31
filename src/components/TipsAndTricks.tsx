import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

interface Tip {
  id: string; title: string; body: string; category: string;
  difficulty: 'beginner'|'intermediate'|'advanced'; emoji: string; tags: string[];
  relatedSetting?: string; relatedCat?: string;
}

const TIPS: Tip[] = [
  // Beginner
  { id:'t1', title:'Always Set DifficultyOffset=1.0', emoji:'⚠️', category:'Settings', difficulty:'beginner', tags:['difficulty','wild dinos'],
    body:`Set DifficultyOffset=1.0 and then use OverrideOfficialDifficulty to control max wild dino level. If DifficultyOffset is less than 1.0, it LIMITS the max level even if OverrideOfficialDifficulty is set higher.\n\nMax wild level = OverrideOfficialDifficulty × 30\nSo 5.0 = 150 max, 6.667 = 200 max, 10 = 300 max.`,
    relatedSetting:'DifficultyOffset', relatedCat:'difficulty' },
  { id:'t2', title:'Ankylosaurus is the Best Metal Harvester', emoji:'🔨', category:'Taming', difficulty:'beginner', tags:['resources','metal'],
    body:`The Ankylosaurus gets a massive bonus when hitting metal rocks — it yields 10× more metal than a pickaxe or most other dinos. Also excellent for crystal, obsidian, flint, and rare flowers.\n\nBonus: Ankylosaurus has a 75% weight reduction on metal, making it ideal for hauling large quantities to a forge.` },
  { id:'t3', title:'Use Narcotics, Not Narcoberries', emoji:'💉', category:'Taming', difficulty:'beginner', tags:['taming','narcotic'],
    body:`Narcotics (5 narcoberries + 1 spoiled meat) are dramatically more effective than raw narcoberries. 1 narcotic = 40 torpor instantly, while narcoberries give only 7.5 torpor over 3 seconds.\n\nFor long KO tames like Gigas or Rex, pre-craft 200-500+ narcotics before you start.` },
  { id:'t4', title:'Cooked Prime Meat vs Raw Prime Meat', emoji:'🥩', category:'Taming', difficulty:'beginner', tags:['taming','food'],
    body:`Raw Prime Meat gives 50 taming progress and spoils in 3 minutes. Cooked Prime Meat gives 26 progress but lasts 15+ minutes.\n\nUse raw for fast tames like Raptors and Carno. Use cooked (or better, Mutton) for long tames like Rex and Quetzal where food will spoil.` },
  { id:'t5', title:"Mutton is the Best Taming Food", emoji:'🐑', category:'Taming', difficulty:'beginner', tags:['taming','food','ovis'],
    body:`Cooked Lamb Chops (from Ovis/sheep) is the best taming food for ALL carnivores. It gives more taming effectiveness than prime meat and spoils slowly.\n\nTame a few Ovis early, slaughter them with a hatchet for mutton. This is the #1 taming meta.` },
  // Intermediate
  { id:'t6', title:'Dragon Boss Burns Based on Tame HP', emoji:'🐲', category:'Boss Fights', difficulty:'intermediate', tags:['boss','dragon','alpha'],
    body:`On Alpha Dragon, the fire breath deals damage EQUAL TO A % OF YOUR TAME'S MAXIMUM HEALTH. This means high-health Rexes actually take MORE damage.\n\nAlways bring Therizinosaurs to Alpha Dragon — they're immune to this scaling mechanic. Yutyrannus + Daeodon support is essential.`,
    relatedCat:'bosses' },
  { id:'t7', title:'Breeding Stack Mutations Correctly', emoji:'🧬', category:'Breeding', difficulty:'intermediate', tags:['breeding','mutations'],
    body:`Mutations only stack if ONE parent has fewer than 20 mutations on the relevant side (maternal/paternal). The strategy:\n\n1. Create clean females (0/20 both sides)\n2. Mutate on the male side only\n3. Keep breeding males with clean females\n4. Count: each mutation = +2 stat levels\n5. Stack up to 254 mutations for godlike stats`,
    relatedCat:'breeding' },
  { id:'t8', title:'Beaver Dams are Free Cementing Paste', emoji:'🦫', category:'Resources', difficulty:'beginner', tags:['resources','paste','beaver'],
    body:`Wild Castoroides (giant beavers) build dams in rivers that contain 200-1000 cementing paste each. They respawn after being looted.\n\nImportant: Looting a dam causes all nearby wild beavers to aggro you. Bring a mount or run away quickly after looting.` },
  { id:'t9', title:'ORP Timing is Critical for PvP', emoji:'🛡️', category:'PvP', difficulty:'intermediate', tags:['pvp','orp'],
    body:`Offline Raid Protection (PreventOfflinePvP) activates AFTER PreventOfflinePvPInterval seconds. Default is 900 seconds (15 min).\n\nLog-off strategy: log out far from your base, wait for the interval, then your base gets ORP. Common exploit: players log in briefly to reset the timer.`,
    relatedSetting:'PreventOfflinePvP', relatedCat:'pvp' },
  { id:'t10', title:'Use Procoptodon for Baby Imprinting', emoji:'🦘', category:'Breeding', difficulty:'intermediate', tags:['breeding','imprint'],
    body:`Procoptodon (kangaroo) has a unique mechanic: babies/juveniles placed in its pouch get accelerated imprinting. This means:\n\n• Baby cuddles happen faster when in the pouch\n• Effectively multiplies your imprint % per real-world hour\n• A mate-boosted female Procoptodon is even more effective`,
    relatedCat:'breeding' },
  { id:'t11', title:'Megalosaurus is Extremely Powerful at Night', emoji:'🌙', category:'Taming', difficulty:'intermediate', tags:['dino','megalosaurus'],
    body:`Megalosaurus is weak during the day but becomes dramatically more powerful at night — much faster, stronger, and more damage. On Aberration (all underground), it performs at night strength constantly.\n\nCave runs: a Megalosaurus with good stats is arguably the best cave dino in the game.` },
  { id:'t12', title:'Poison Wyvern Forces Manticore to Land', emoji:'☠️', category:'Boss Fights', difficulty:'intermediate', tags:['boss','manticore','wyvern'],
    body:`The Manticore boss flies most of the time, making melee dinos ineffective. Use a Poison Wyvern's poison ball to force it to land — the debuff grounds it temporarily.\n\nAlternatively, ballista turrets work during hover phase. Remember: Manticore has a time limit — kill it before it flees.`,
    relatedCat:'bosses' },
  // Advanced
  { id:'t13', title:'Electrical Storm Disables ALL Electronics', emoji:'⚡', category:'Server Events', difficulty:'advanced', tags:['weather','electrical'],
    body:`The Electrical Storm weather event (Scorched Earth/Ragnarok) disables EVERYTHING electronic:\n\n• Auto turrets offline\n• Tek armor/weapons disabled\n• Generators offline\n• Industrial forge/cooker stops\n• Crafting stations offline\n\nPvP servers: electrical storms are the perfect raid timing. Coordinate attacks during storms for undefended bases.`,
    relatedCat:'weather' },
  { id:'t14', title:'Giganotosaurus Rage Can Kill You', emoji:'🦕', category:'Taming', difficulty:'advanced', tags:['giga','rage','danger'],
    body:`When a tamed Giganotosaurus takes enough damage quickly, it enters RAGE MODE:\n\n• Dramatically increased damage output\n• Rider LOSES CONTROL of the dino\n• It may attack your own tribe members\n• Rage resets slowly\n\nNever put a Giga in a situation where it can be hit repeatedly. Keep it at range in boss fights.`,
    relatedCat:'taming' },
  { id:'t15', title:'Stacking Imprint 100% with Fast Breeding', emoji:'💯', category:'Breeding', difficulty:'advanced', tags:['imprint','breeding','stacking'],
    body:`To guarantee 100% imprint with fast breeding settings:\n\nRequired: BabyCuddleIntervalMultiplier × BabyMatureSpeedMultiplier relationship\n\nFormula: If mature is 50× faster, cuddle interval must be 50× more frequent (BabyCuddleIntervalMultiplier = 0.02) to get same number of cuddles.\n\nOr: Set BabyImprintAmountMultiplier high enough that 1-2 cuddles = 100%`,
    relatedSetting:'BabyImprintAmountMultiplier', relatedCat:'breeding' },
  { id:'t16', title:'Liopleurodon Boosts Loot Quality Temporarily', emoji:'🐬', category:'Taming', difficulty:'advanced', tags:['liopleurodon','loot'],
    body:`Liopleurodon is a temporary tame (30 minutes) but while you have one, supply drop quality and variety dramatically increases.\n\nStrategy: Tame a Liopleurodon, immediately ride to all supply drops you can reach in 30 minutes. The loot improvement is significant.`,
    relatedSetting:'SupplyCrateLootQualityMultiplier', relatedCat:'world' },
  { id:'t17', title:'Gacha Crystal Optimization', emoji:'🐼', category:'Resources', difficulty:'advanced', tags:['gacha','extinction','resources'],
    body:`Gacha (Extinction) crystal output depends on what is in its inventory and what is fed:\n\n• Feed odd/junk items for better crystals\n• Two Gachas of opposite gender nearby produce better crystals (mate boost)\n• Gacha Claus during Winter events drops exceptional crystals\n• Snow biome Gachas tend to produce better loot\n\nA gacha farm with 4-6 pairs is a major resource generator.` },
  { id:'t18', title:'Max Affinity Taming for Best Stats', emoji:'🎯', category:'Taming', difficulty:'advanced', tags:['taming','affinity','stats'],
    body:`Taming Effectiveness (affinity) directly affects post-tame bonus stat points. 100% effectiveness = maximum bonus levels.\n\nTo maximize:\n• Use highest-tier kibble or Mutton\n• Never let the creature eat raw meat during KO\n• Knock out with Tek Bow for minimum health damage\n• Use Daeodon to heal during tame (doesn't affect torpor)\n• Faster taming speed = less food consumed = higher effectiveness`,
    relatedSetting:'TamingSpeedMultiplier', relatedCat:'taming' },
  { id:'t19', title:'NPCNetworkStasis Saves Server CPU', emoji:'🖥️', category:'Performance', difficulty:'advanced', tags:['performance','server','optimization'],
    body:`NPCNetworkStasisRangeScalePlayerCountStart and End control when the server starts reducing the AI update frequency for dinos far from players.\n\nAt high player counts, dinos far away go into "stasis" — they stop updating, saving massive CPU cycles. Key settings:\n• Start: player count where scaling begins (default 70)\n• End: player count at full stasis (default 120)\n• PercentEnd: how much range to reduce (default 50%)`,
    relatedSetting:'NPCNetworkStasisRangeScalePlayerCountStart', relatedCat:'performance' },
  { id:'t20', title:'Ark Server Mod Load Order Matters', emoji:'🔌', category:'Server', difficulty:'intermediate', tags:['mods','server','load order'],
    body:`In GameUserSettings.ini, the ActiveMods list is comma-separated and ORDER MATTERS:\n\n• Leftmost mod has highest priority\n• Conflicts are resolved in favor of earlier mods\n• S+ should typically be first if used\n• Map mods (if any) should be last\n• Don't use spaces in the list\n\nExample: ActiveMods=731604991,1213768623,761535755`,
    relatedSetting:'ActiveMods', relatedCat:'server' },
  { id:'t21', title:'Aberration Rock Drake Egg Stealing Strategy', emoji:'🦎', category:'Taming', difficulty:'advanced', tags:['rock drake','aberration','eggs'],
    body:`Stealing Rock Drake eggs requires stealth — the nest area is heavily guarded:\n\n1. Use a Rock Drake (if you already have one) with camouflage ability\n2. Enter nest area invisible, grab egg\n3. EXIT IMMEDIATELY — camouflage breaks and all drakes aggro\n4. Incubate the egg in 20-25°C (very narrow range)\n5. Baby requires Nameless Venom to raise (not milk)`,
    relatedSetting:'EggHatchSpeedMultiplier', relatedCat:'breeding' },
  { id:'t22', title:'Titanosaur Taming and Mechanics', emoji:'🦣', category:'Taming', difficulty:'advanced', tags:['titanosaur','temporary'],
    body:`Titanosaur is the largest creature and only a temporary tame by default:\n\n• Tame by knocking out with many tranqs (not easy)\n• Cannot eat after taming UNLESS AllowRaidDinoFeeding=True\n• Without feeding: lives ~20 hours then dies\n• With feeding enabled: permanent tame possible\n• Platform saddle has the most structure slots of any creature\n\nBest use: raid platform or static base anchor.`,
    relatedSetting:'AllowRaidDinoFeeding', relatedCat:'transfers' },
  { id:'t23', title:'Reaper Taming - The Most Unique Mechanic', emoji:'👾', category:'Taming', difficulty:'advanced', tags:['reaper','aberration','unique'],
    body:`Reapers cannot be knocked out or tamed traditionally:\n\n1. A Reaper Queen must attack and implant a baby into a survivor\n2. The player "grows" the reaper inside them (takes damage over time)\n3. After 12-18 hours in-game, the Reaper King is born from the survivor\n4. It imprints only to that survivor\n\nRequires: Nameless Venom to raise the baby. Very powerful endgame dino.`,
    relatedCat:'breeding' },
];

const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'] as const;
const DIFF_COLORS = { beginner:'text-emerald-400 bg-emerald-400/10', intermediate:'text-yellow-400 bg-yellow-400/10', advanced:'text-red-400 bg-red-400/10' };

export default function TipsAndTricks({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<string>('all');
  const [catFilter, setCatFilter] = useState('all');
  const [selected, setSelected] = useState<Tip | null>(TIPS[0]);

  const categories = useMemo(() => ['all', ...new Set(TIPS.map(t => t.category))], []);

  const filtered = useMemo(() => TIPS.filter(t =>
    (diffFilter === 'all' || t.difficulty === diffFilter) &&
    (catFilter === 'all' || t.category === catFilter) &&
    (!search || t.title.toLowerCase().includes(search.toLowerCase()) || t.body.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.includes(search.toLowerCase())))
  ), [search, diffFilter, catFilter]);

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-yellow-700 to-orange-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">💡</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">ARK Tips & Tricks</h2>
          <p className="text-xs text-white/60 mt-0.5">{TIPS.length} tips from beginner to advanced. Click any tip for full details and related settings.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tips…" className="flex-1 bg-transparent text-xs outline-none"/>
          {search && <button onClick={()=>setSearch('')} className={lbl}>×</button>}
        </div>
        <button onClick={()=>setDiffFilter('all')} className={diffFilter==='all'?btnA:btnBase}>All</button>
        {DIFFICULTIES.map(d=><button key={d} onClick={()=>setDiffFilter(d)} className={`${diffFilter===d?btnA:btnBase} capitalize`}>{d}</button>)}
        <div className={`w-px h-6 self-center ${dark?'bg-white/10':'bg-gray-200'}`}/>
        <button onClick={()=>setCatFilter('all')} className={catFilter==='all'?btnA:btnBase}>All Categories</button>
        {categories.slice(1).map(c=><button key={c} onClick={()=>setCatFilter(c)} className={catFilter===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="flex gap-4">
        {/* List */}
        <div className={`w-72 shrink-0 ${card} border rounded-2xl overflow-hidden`}>
          <div className={`px-3 py-2 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
            {filtered.length} tips
          </div>
          <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(t => (
              <button key={t.id} onClick={()=>setSelected(t)}
                className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors ${selected?.id===t.id?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                <span className="text-xl shrink-0 mt-0.5">{t.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold leading-tight ${dark?'text-gray-200':'text-gray-800'}`}>{t.title}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full capitalize ${DIFF_COLORS[t.difficulty]}`}>{t.difficulty}</span>
                    <span className={`text-[9px] ${lbl}`}>{t.category}</span>
                  </div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && <div className={`py-10 text-center text-xs ${lbl}`}>No tips match your filter</div>}
          </div>
        </div>

        {/* Detail */}
        {selected && (
          <div className={`flex-1 ${card} border rounded-2xl overflow-hidden flex flex-col`}>
            <div className={`flex items-center gap-4 px-5 py-4 border-b ${dark?'border-white/[0.05]':'border-gray-100'}`}>
              <span className="text-4xl">{selected.emoji}</span>
              <div className="flex-1">
                <h3 className="font-black text-lg leading-tight">{selected.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full capitalize ${DIFF_COLORS[selected.difficulty]}`}>{selected.difficulty}</span>
                  <span className={`text-[10px] ${lbl}`}>{selected.category}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <p className={`text-sm leading-relaxed whitespace-pre-wrap ${dark?'text-gray-300':'text-gray-700'}`}>{selected.body}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map(t=>(
                  <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>{t}</span>
                ))}
              </div>

              {/* Related setting */}
              {selected.relatedCat && (
                <div className={`p-4 rounded-2xl border ${dark?'bg-orange-500/10 border-orange-500/20':'bg-orange-50 border-orange-100'}`}>
                  <div className="text-xs font-black text-orange-400 mb-2">🔗 Related INI Settings</div>
                  {selected.relatedSetting && (
                    <code className={`text-sm font-mono font-bold block mb-2 ${dark?'text-orange-300':'text-orange-700'}`}>{selected.relatedSetting}</code>
                  )}
                  <button onClick={()=>onNavigate(selected.relatedCat!)}
                    className="text-xs px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition-all">
                    ⚙️ Go to {selected.category} Settings →
                  </button>
                </div>
              )}
            </div>

            {/* Next/prev */}
            <div className={`flex items-center justify-between px-5 py-3 border-t ${dark?'border-white/[0.05]':'border-gray-100'}`}>
              <button onClick={() => { const i = filtered.indexOf(selected); if(i>0) setSelected(filtered[i-1]); }}
                disabled={filtered.indexOf(selected) === 0}
                className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all disabled:opacity-30 ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 hover:bg-gray-50 text-gray-500'}`}>
                ← Previous
              </button>
              <span className={`text-[10px] ${lbl}`}>{filtered.indexOf(selected)+1} / {filtered.length}</span>
              <button onClick={() => { const i = filtered.indexOf(selected); if(i<filtered.length-1) setSelected(filtered[i+1]); }}
                disabled={filtered.indexOf(selected) === filtered.length-1}
                className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all disabled:opacity-30 ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 hover:bg-gray-50 text-gray-500'}`}>
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
