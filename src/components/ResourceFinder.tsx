import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

interface Resource {
  name: string; emoji: string; category: string;
  sources: { creature?: string; node?: string; tool: string; qty: string; map: string }[];
  uses: string[]; weight: number; stackDefault: number; spoils: boolean; spoilTime?: string;
  tips: string[];
}

const RESOURCES: Resource[] = [
  { name:'Metal Ingot', emoji:'⚙️', category:'Crafting', weight:1, stackDefault:200, spoils:false,
    sources:[{node:'Metal Rock',tool:'Pickaxe/Ankylosaurus',qty:'5-20 ore → 1 ingot',map:'All'},{creature:'Ankylosaurus',tool:'Mount',qty:'Best harvester',map:'All'}],
    uses:['Weapons','Armor','Structures','Advanced Crafting'],
    tips:['Ankylosaurus gets bonus metal from nodes','Forge metal into ingots (2:1 ore:ingot)','Metal rocks appear as shiny grey rocks','Mountains and volcanoes have highest density'] },
  { name:'Crystal', emoji:'💎', category:'Crafting', weight:1, stackDefault:100, spoils:false,
    sources:[{node:'Crystal Formation',tool:'Pickaxe/Ankylosaurus',qty:'10-50 per node',map:'Mountains/Deep Sea'},{creature:'Ankylosaurus',tool:'Mount',qty:'10× bonus',map:'All'}],
    uses:['Optics','Spyglass','Rifle Scope','Electronics','Rex Saddle'],
    tips:['Mountain peaks have highest density','Underwater nodes yield large amounts','Ankylosaurus is the best crystal harvester'] },
  { name:'Obsidian', emoji:'🖤', category:'Crafting', weight:20, stackDefault:100, spoils:false,
    sources:[{node:'Black Rock (Volcano)',tool:'Pickaxe/Ankylosaurus',qty:'5-15 per hit',map:'Volcanic Areas'},{creature:'Ankylosaurus',tool:'Mount',qty:'5× bonus',map:'Volcanoes'}],
    uses:['Polymer','Electronics','Scissors','High-End Crafting'],
    tips:['Only found in volcanic areas and specific mountain peaks','Very heavy — use Ankylo weight reduction','Needed for Polymer crafting with Cementing Paste'] },
  { name:'Cementing Paste', emoji:'🧱', category:'Crafting', weight:0.1, stackDefault:100, spoils:false,
    sources:[{creature:'Beelzebufo',tool:'Mount — kills bugs',qty:'Converts bugs to paste',map:'Swamp'},{node:'Beaver Dam',tool:'Manual',qty:'200-1000 per dam',map:'Rivers'},{creature:'Dung Beetle',tool:'Passive — eats feces',qty:'Produces paste',map:'All — tame it'}],
    uses:['Stone Structures','Metal Structures','Advanced Crafting'],
    tips:['Beelzebufo + swamp insects = unlimited paste','Beaver dams are fastest per-action collection','Dung Beetle converts feces to paste and oil passively','Arthropleura also produces paste'] },
  { name:'Element', emoji:'⚡', category:'End-Game', weight:0.1, stackDefault:100, spoils:false,
    sources:[{creature:'Boss',tool:'Boss Arenas',qty:'25-900 per boss',map:'Boss Arenas'},{node:'Element Vein (Extinction)',tool:'Defend + harvest',qty:'1000+ per vein',map:'Extinction'},{node:'OSD (Extinction)',tool:'Defend supply drop',qty:'200-1000 per OSD',map:'Extinction'}],
    uses:['Tek Tier Crafting','Tek Saddles','Tek Armor','Tek Structures','Enforcers'],
    tips:['Cannot be transferred between servers unless as dust/shard','Element Veins give huge amounts if defended on Extinction','Bosses are the primary source for non-Extinction maps','1 Element = 1000 Element Dust'] },
  { name:'Black Pearl', emoji:'🖤', category:'End-Game', weight:0.5, stackDefault:200, spoils:false,
    sources:[{creature:'Tusoteuthis',tool:'Kills/harvests from octopus',qty:'Large amounts',map:'Deep Ocean'},{creature:'Alpha Mosasaur',tool:'Kill/harvest',qty:'Drops on kill',map:'Deep Ocean'},{creature:'Otter',tool:'Carries + harvests fish',qty:'Passive from fish',map:'Rivers'}],
    uses:['Tek Engrams','Tek Saddles','SCUBA Flippers','High-End Tek Crafting'],
    tips:['Tusoteuthis passively collects from jellyfish/penguins','Otter is the safest way — sits on shoulder and gathers from fish','Alpha Mosasaur drops guaranteed pearls'] },
  { name:'Organic Polymer', emoji:'🟢', category:'Crafting', weight:0.25, stackDefault:20, spoils:true, spoilTime:'30 min',
    sources:[{creature:'Kairuku (Penguin)',tool:'Kill with hatchet',qty:'Large amounts',map:'Snowy Coasts'},{creature:'Mantis',tool:'Kill',qty:'Good amounts',map:'Scorched Earth'},{creature:'Pelagornis',tool:'Harvests from jellyfish',qty:'Best harvester',map:'Ocean Coasts'}],
    uses:['Polymer substitute','All polymer recipes','Faster than crafted polymer'],
    tips:['Spoils quickly — keep in refrigerator','Pelagornis is the best passive organic polymer farm','Kairuku penguins on snow beaches give massive amounts','Tusoteuthis can harvest from penguins passively'] },
  { name:'Fiber', emoji:'🌿', category:'Basic', weight:0, stackDefault:300, spoils:false,
    sources:[{node:'Bushes/Plants',tool:'Hands/Therizinosaurus',qty:'1-5 per bush',map:'All'},{creature:'Therizinosaurus',tool:'Mount — fiber mode',qty:'Best fiber gatherer',map:'All'}],
    uses:['Cloth Armor','Basic Crafting','Thatch Structures','Saddles'],
    tips:['Therizinosaurus fiber attack mode is vastly superior','Moschops can also gather fiber','Always in demand — build a farming base'] },
  { name:'Fungal Wood', emoji:'🍄', category:'Aberration', weight:0.3, stackDefault:100, spoils:false,
    sources:[{node:'Glowing Trees (Aberration)',tool:'Hatchet/Ravager',qty:'10-30 per tree',map:'Aberration'},{creature:'Ravager',tool:'Mount — 80% weight reduction',qty:'Best harvester',map:'Aberration'}],
    uses:['Aberration Structures','Sparkpowder substitute','Fuel'],
    tips:['Ravager gets 80% weight reduction on Fungal Wood','Replaces wood on Aberration maps','Found in the Fertile Zone biome'] },
  { name:'Silica Pearls', emoji:'🔵', category:'Crafting', weight:0.5, stackDefault:200, spoils:false,
    sources:[{node:'Underwater Nodes',tool:'Pickaxe/Dino',qty:'5-20 per node',map:'Ocean Floor'},{creature:'Otter',tool:'Harvests from fish',qty:'Passive gathering',map:'Rivers'},{creature:'Anglerfish',tool:'Passive harvest',qty:'Lights up nodes',map:'Deep Ocean'}],
    uses:['Electronics','Underwater Bases','Scuba Gear','Advanced Crafting'],
    tips:['Otter is safest collector — shoulder mount gathers passively','Anglerfish illuminates deep ocean for collecting','Trilobites on beaches give small amounts easily'] },
  { name:'Wyvern Milk', emoji:'🍼', category:'Breeding', weight:5, stackDefault:5, spoils:true, spoilTime:'40 min (10 min in inventory)',
    sources:[{creature:'Female Wyvern (knocked out)',tool:'Access inventory while unconscious',qty:'5 per female',map:'Wyvern Trench'},{creature:'Alpha Fire Wyvern (killed)',tool:'Kill and loot',qty:'Drops on death',map:'Scorched Earth/Ragnarok'}],
    uses:['Baby Wyvern food (1-16% raise)','Required for 0-10% growth phase'],
    tips:['Females only give milk once — wait for respawn','Alpha Wyverns drop milk on death guaranteed','Use a Preserving Salt or Refrigerator to extend spoil time','Each baby needs ~1 milk per feeding — stockpile carefully'] },
  { name:'Honey', emoji:'🍯', category:'Taming', weight:0.5, stackDefault:100, spoils:true, spoilTime:'3 hours',
    sources:[{creature:'Giant Bee Hive (tamed)',tool:'Passive production',qty:'1 per 30 min',map:'All forests'},{node:'Wild Bee Hive',tool:'Careful approach',qty:'1-4 per loot',map:'Forests'}],
    uses:['Best passive tame bait','Liopleurodon tame','Roll Rat tame','Andrewsarchus tame'],
    tips:['Dire Bear can access hives without getting stung','Bee hive tame produces honey passively every 30 min','Essential for certain tames like Unicorn/Roll Rat'] },
  { name:'Deathworm Horn', emoji:'📯', category:'Boss Tribute', weight:0.1, stackDefault:100, spoils:false,
    sources:[{creature:'Deathworm (kill)',tool:'Kill and harvest',qty:'1-3 per kill',map:'Scorched Earth'},{creature:'Alpha Deathworm',tool:'Kill',qty:'Guaranteed drop',map:'Scorched Earth'}],
    uses:['Manticore Tribute','Mantis Passive Tame','Portal Requirement'],
    tips:['Alpha Deathworm guaranteed horn drop','Megatherium makes quick work of worms','Required for Scorched Earth boss tribute'] },
  { name:'Sap', emoji:'🟤', category:'Cooking', weight:0.1, stackDefault:100, spoils:true, spoilTime:'1 hour',
    sources:[{node:'Joshua Tree (SE)',tool:'Pickaxe',qty:'2-5 per tree',map:'Scorched Earth'},{node:'Sap Tap (placed on tree)',tool:'Crafted device',qty:'Slow passive collection',map:'Island/Center'},{creature:'Therizinosaurus',tool:'From Joshua trees',qty:'Best on SE',map:'Scorched Earth'}],
    uses:['Tree Sap Tap placement','Congealed Gas Ball (Aberration)','Sweet Vegetable Cake'],
    tips:['Sap Taps on redwoods give reliable Island sap','Use 10 taps for passive collection while offline'] },
  { name:'Ambergris', emoji:'🟡', category:'Genesis', weight:0.5, stackDefault:100, spoils:true, spoilTime:'30 min',
    sources:[{node:'Astrocetus (harvested while swimming near)',tool:'Passive collection',qty:'1 per minute while near',map:'Genesis 1 Ocean'},{node:'Genesis 1 Ocean Floor',tool:'Harvest underwater nodes',qty:'Small amounts',map:'Genesis 1'}],
    uses:['Astrocetus taming','Baby Magmasaur food','Baby Astrocetus food'],
    tips:['Swim near an Astrocetus to passively collect','Keep in a fridge — spoils quickly','Required to raise baby Magmasaur and Astrocetus'] },
  { name:'Mutagel / Mutagen', emoji:'💜', category:'Genesis 2', weight:0.1, stackDefault:100, spoils:false,
    sources:[{node:'Genesis 2 Rockwell side',tool:'Harvesting from nodes',qty:'Small amounts per node',map:'Genesis 2'},{node:'R-Creature Eggs',tool:'Incubate + break',qty:'Released on breaking',map:'Genesis 2'}],
    uses:['Add mutation to tamed dino','Unlock Shadowmane tame stage'],
    tips:['Use on tamed dino to force one random mutation','Very limited supply — use wisely','Rockwell innards biome has highest density'] },
];

const CATEGORIES_LIST = [...new Set(RESOURCES.map(r => r.category))];

export default function ResourceFinder({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<Resource | null>(RESOURCES[0]);

  const filtered = useMemo(() => RESOURCES.filter(r =>
    (cat === 'All' || r.category === cat) &&
    (!search || r.name.toLowerCase().includes(search.toLowerCase()) || r.uses.some(u => u.toLowerCase().includes(search.toLowerCase())))
  ), [search, cat]);

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-amber-700 to-yellow-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">⛏️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Resource Finder & Farming Guide</h2>
          <p className="text-xs text-white/60 mt-0.5">Find where to farm every resource, best tools and creatures, and farming tips for all ARK maps.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span>🔍</span>
          <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search resources or uses…" className="flex-1 bg-transparent text-xs outline-none"/>
        </div>
        <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
        {CATEGORIES_LIST.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Resource list */}
        <div className={`${card} border rounded-2xl overflow-hidden`}>
          <div className={`px-3 py-2 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
            {filtered.length} Resources
          </div>
          <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(r => (
              <button key={r.name} onClick={()=>setSelected(r)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${selected?.name===r.name?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                <span className="text-2xl shrink-0">{r.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-bold ${dark?'text-gray-200':'text-gray-800'}`}>{r.name}</div>
                  <div className={`text-[10px] ${lbl}`}>{r.category} · {r.stackDefault} stack</div>
                </div>
                {r.spoils && <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${dark?'bg-yellow-500/10 text-yellow-400 border-yellow-500/20':'bg-yellow-50 text-yellow-600 border-yellow-200'}`}>⏰ Spoils</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        {selected && (
          <div className="lg:col-span-2 space-y-3">
            <div className={`${card} border rounded-2xl p-5`}>
              <div className="flex items-start gap-4 mb-4">
                <span className="text-5xl">{selected.emoji}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-black">{selected.name}</h2>
                  <div className={`text-xs ${lbl} mt-0.5`}>{selected.category} · Weight: {selected.weight}/unit · Stack: {selected.stackDefault}</div>
                  {selected.spoils && <div className="text-[11px] text-yellow-400 mt-0.5">⏰ Spoils in {selected.spoilTime}</div>}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>📍 How to Farm</div>
                  <div className="space-y-2">
                    {selected.sources.map((s,i)=>(
                      <div key={i} className={`p-3 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
                        <div className="flex items-start gap-3">
                          <span className="text-orange-500 font-black text-sm shrink-0">{i+1}</span>
                          <div>
                            <div className={`text-xs font-bold ${dark?'text-gray-200':'text-gray-800'}`}>
                              {s.creature ? `🦕 ${s.creature}` : `🪨 ${s.node}`}
                            </div>
                            <div className={`text-[11px] ${lbl}`}>Tool/Method: {s.tool}</div>
                            <div className={`text-[11px] ${lbl}`}>Yield: {s.qty} · Map: {s.map}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>🔧 Used For</div>
                    <div className="flex flex-wrap gap-1">
                      {selected.uses.map(u=>(
                        <span key={u} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-200 text-blue-600'}`}>{u}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>💡 Tips</div>
                    <div className="space-y-1">
                      {selected.tips.map((t,i)=>(
                        <div key={i} className={`text-[11px] flex items-start gap-1.5 ${dark?'text-gray-400':'text-gray-600'}`}>
                          <span className="text-yellow-400 shrink-0">•</span>{t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
