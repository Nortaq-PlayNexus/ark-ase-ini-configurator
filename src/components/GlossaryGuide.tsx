import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

interface Term {
  term: string; short?: string; category: string; definition: string;
  related?: string[]; iniKey?: string; iniCategory?: string; example?: string;
}

const GLOSSARY: Term[] = [
  {term:'Affinity',category:'Breeding',definition:'The taming effectiveness bonus applied to a newly tamed creature\'s stats. Higher effectiveness = higher stat bonus. 100% effectiveness gives maximum affinity bonus.',related:['Taming Effectiveness'],iniKey:'PerLevelStatsMultiplier_DinoTamed_Affinity'},
  {term:'Alpha Creature',category:'Creatures',definition:'Rare, larger, glowing version of normal creatures. Significantly more health and damage. Untameable (except via admin). Drops unique trophies.',related:['Boss']},
  {term:'Ascension',category:'Progression',definition:'The process of "graduating" from one ARK to another by defeating the final boss. Increases max player level and unlocks new content.',example:'Island Ascension: defeat Overseer → +5/10/15 max levels'},
  {term:'Artifact',category:'Boss Tribute',definition:'Special items found in caves, required to summon bosses at obelisks or supply drops.',example:'Artifact of the Cunning, Artifact of the Hunter, etc.'},
  {term:'Tek Tier',category:'Progression',definition:'End-game technology unlocked through boss fights. Includes Tek armor, Tek structures, Tek saddles, and Tek weapons.',related:['Element','Boss']},
  {term:'Taming Effectiveness',category:'Taming',definition:'Percentage (0-100%) representing how efficiently a creature was tamed. Higher = more bonus stats after taming. Drops as taming food is eaten.',iniKey:'TamingSpeedMultiplier'},
  {term:'Imprinting',category:'Breeding',definition:'The process of cuddling/feeding baby creatures to build a bond. 100% imprint = +20% to all stats when the imprinter rides it.',iniKey:'BabyImprintAmountMultiplier',related:['Cuddle Interval']},
  {term:'Cuddle Interval',category:'Breeding',definition:'Time between a baby creature\'s imprint requests. Lower multiplier = more frequent cuddle windows = easier 100% imprint.',iniKey:'BabyCuddleIntervalMultiplier'},
  {term:'Mutation',category:'Breeding',definition:'Random genetic change that increases one stat by +2 levels or changes one color region. Max 20 mutations per paternal/maternal side.',related:['Breeding','Stack Mutations']},
  {term:'Knockout (KO) Taming',category:'Taming',definition:'Taming method where a wild creature is rendered unconscious via torpor, then fed appropriate food while asleep.',related:['Torpor','Taming Effectiveness']},
  {term:'Passive Taming',category:'Taming',definition:'Taming method where food is placed in the last inventory slot or fed directly to a passive creature without knocking it out.',related:['Taming Effectiveness']},
  {term:'Torpor',category:'Taming',definition:'A hidden stat representing how close a creature is to unconsciousness. When torpor fills, creature is knocked out. When awake, drains over time.',iniKey:'WildDinoTorporDrainMultiplier'},
  {term:'Platform Saddle',category:'Structures',definition:'Special saddle type that allows structures to be built on a creature\'s back, creating a mobile base.',iniKey:'PerPlatformMaxStructuresMultiplier'},
  {term:'ORP (Offline Raid Protection)',category:'PvP',definition:'Server setting that protects offline tribes from being raided. Activates after all tribe members have logged out for a set period.',iniKey:'PreventOfflinePvP'},
  {term:'Element',category:'Resources',definition:'The primary end-game resource. Used for all Tek crafting. Cannot transfer between servers in raw form (must be converted to dust or shards).',related:['Tek Tier','Boss']},
  {term:'Obelisk',category:'World',definition:'Three large beams of light (red, blue, green) scattered across maps. Used for boss summoning, item/dino upload/download, and tribute.',related:['Tribute','Boss']},
  {term:'Tribute',category:'Boss',definition:'Items and creatures required to summon bosses at obelisks. Consumed on use.',related:['Artifact','Boss']},
  {term:'Supply Drop (Loot Crate)',category:'World',definition:'Colored beams of light that indicate falling supply crates. Color indicates quality: white < green < blue < purple < yellow < red.',iniKey:'SupplyCrateLootQualityMultiplier'},
  {term:'Engram',category:'Progression',definition:'A craftable recipe unlocked by spending Engram Points (EP) when leveling up. Required to craft items.',iniKey:'OverridePlayerLevelEngramPoints'},
  {term:'Engram Points (EP)',category:'Progression',definition:'Points earned when leveling up, spent to unlock engrams. Default gives limited points — never enough for everything.',iniKey:'OverridePlayerLevelEngramPoints'},
  {term:'DifficultyOffset',category:'Settings',definition:'Controls the distribution of wild creature levels (0-1). Set to 1.0 to use OverrideOfficialDifficulty effectively.',iniKey:'DifficultyOffset',iniCategory:'difficulty'},
  {term:'OverrideOfficialDifficulty',category:'Settings',definition:'Sets the maximum wild creature level when DifficultyOffset=1.0. Value × 30 = max wild level (5=150, 10=300).',iniKey:'OverrideOfficialDifficulty',iniCategory:'difficulty'},
  {term:'RCON',category:'Server',definition:'Remote Console. Allows external tools to send admin commands to the server without being in-game.',iniKey:'RCONEnabled'},
  {term:'Aberrant Creatures',category:'Creatures',definition:'Glowing, radiation-resistant variants found in Aberration and other maps. Usually have slightly different stat distributions.'},
  {term:'Corrupted Creatures',category:'Creatures',definition:'Hostile Element-infected versions of creatures found on Extinction. Attack players and tames on sight. Cannot be tamed.'},
  {term:'X-Creatures',category:'Creatures',definition:'Genesis exclusive variants with unique skins and stat distributions. More powerful than normal counterparts.'},
  {term:'R-Creatures',category:'Creatures',definition:'Genesis 2 exclusive "Rockwell" variants. Even more powerful than X-variants.'},
  {term:'Giga (Giganotosaurus)',category:'Creatures',definition:'The most powerful land creature. Has a rage mechanic that dramatically increases damage. Can lose rider control when raging.',related:['Alpha Creature']},
  {term:'Reaper Taming',category:'Creatures',definition:'Unique taming method for Aberration Reapers. A female Reaper Queen must attack and implant a survivor, then the baby grows inside the player.',},
  {term:'Foundation (Foundation Privilege)',category:'Structures',definition:'Structures require a foundation connection for protection against unauthorized building. Foundationed areas are "claimed" by a tribe.',iniKey:'TheMaxStructuresInRange'},
  {term:'Non-Dedicated Session',category:'Server',definition:'A listen server where the host plays alongside others. Has a tether distance that pulls other players to the host.',iniKey:'ListenServerTetherDistanceMultiplier'},
  {term:'Tek Cave',category:'Progression',definition:'The final challenge on The Island before the Overseer boss. Contains powerful creatures and requires full preparation.',},
  {term:'Mindwipe Tonic',category:'Items',definition:'Consumable that resets all leveled stats and engrams spent points. 24-hour cooldown by default.',iniKey:'bAllowUnlimitedRespecs'},
  {term:'Birch',short:'Broth of Enlightenment',category:'Items',definition:'Consumable that boosts XP gain by 2× for a period. Crafted in cooking pot.',},
  {term:'Kibble',category:'Taming',definition:'Special food crafted from eggs + other ingredients. Provides maximum taming effectiveness for a specific creature. Each creature prefers one kibble tier.'},
  {term:'Sweet Vegetable Cake',category:'Items',definition:'Healing item for herbivore dinos. Heals large amounts of HP. Also used for passive taming certain creatures.',},
  {term:'Primal Crystal',category:'Resources',definition:'Crystal Isles exclusive resource. Used to passively tame Crystal Wyverns instead of needing eggs.',},
  {term:'Organic Polymer',category:'Resources',definition:'Alternative to regular Polymer. Crafts the same items but spoils in 30 minutes. Best harvested from penguins.',},
  {term:'Cementing Paste',category:'Resources',definition:'Essential crafting ingredient for stone/metal buildings. Made from chitin+stone or harvested from beaver dams/beelzebufo.',},
  {term:'Prime Meat / Fish',category:'Resources',definition:'High-quality meat variant that decays faster but tames more efficiently. Best single food for knockout taming most carnivores.',},
  {term:'Mutton (Cooked)',category:'Resources',definition:'The best taming food for all carnivores. Harvested by slaughtering Ovis (sheep). Significantly faster taming than prime meat.',},
  {term:'Wyvern Milk',category:'Resources',definition:'Required food for baby Wyverns ages 0-10%. Harvested from female Wyvern inventories while unconscious or from Alpha Wyvern kills.',},
  {term:'Pack Bonus',category:'Creatures',definition:'Stat bonus applied to creatures in a pack of the same species. E.g., Raptors get damage bonus in packs of 3+.',},
  {term:'Mate Boost',category:'Breeding',definition:'Passive stat boost applied when two of the same species are near each other. +33% damage, defense, and movement speed.',},
  {term:'Gacha Crystal',category:'Resources',definition:'Gacha (Extinction creature) drops crystals containing random resources based on what is fed to them.',},
  {term:'Element Vein',category:'Resources',definition:'Extinction-exclusive event where Element-infused veins appear and must be defended. Yield massive Element if successful.',},
  {term:'OSD (Orbital Supply Drop)',category:'World',definition:'Extinction\'s version of supply drops. Enhanced loot crates that must be defended from corrupted creatures.',iniKey:'AllowCrateSpawnsOnTopOfStructures'},
];

const CATS = [...new Set(GLOSSARY.map(g => g.category))].sort();

export default function GlossaryGuide({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<Term | null>(null);

  const filtered = useMemo(() => GLOSSARY.filter(g =>
    (cat === 'All' || g.category === cat) &&
    (!search || g.term.toLowerCase().includes(search.toLowerCase()) || g.definition.toLowerCase().includes(search.toLowerCase()))
  ).sort((a,b) => a.term.localeCompare(b.term)), [search, cat]);

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-slate-600 to-slate-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">📚</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">ARK Glossary & Reference Guide</h2>
          <p className="text-xs text-white/60 mt-0.5">{GLOSSARY.length} terms covering all ARK mechanics, settings, creatures and concepts. Click a term for details.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search glossary…" className="flex-1 bg-transparent text-xs outline-none"/>
          {search && <button onClick={()=>setSearch('')} className={lbl}>×</button>}
        </div>
        <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All ({GLOSSARY.length})</button>
        {CATS.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="flex gap-4">
        {/* Term list */}
        <div className={`flex-1 ${card} border rounded-2xl overflow-hidden`}>
          <div className={`px-3 py-2 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
            {filtered.length} terms
          </div>
          <div className="max-h-[60vh] overflow-y-auto">
            {filtered.map(g=>(
              <button key={g.term} onClick={()=>setSelected(selected?.term===g.term?null:g)}
                className={`w-full flex items-start gap-3 px-4 py-2.5 text-left border-b last:border-0 transition-colors ${selected?.term===g.term?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'border-white/[0.03] hover:bg-white/[0.02]':'border-gray-50 hover:bg-gray-50')}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-bold ${dark?'text-gray-200':'text-gray-800'}`}>{g.term}</span>
                    {g.short && <span className={`text-[9px] ${lbl}`}>({g.short})</span>}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-semibold ${dark?'bg-white/5 border-white/10 text-gray-600':'bg-gray-100 border-gray-200 text-gray-400'}`}>{g.category}</span>
                    {g.iniKey && <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-200 text-blue-600'}`}>INI</span>}
                  </div>
                  <p className={`text-[11px] mt-0.5 line-clamp-1 ${lbl}`}>{g.definition}</p>
                </div>
              </button>
            ))}
            {filtered.length === 0 && <div className={`py-12 text-center text-sm ${lbl}`}>No terms match "{search}"</div>}
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div className={`w-72 shrink-0 ${card} border rounded-2xl p-4 sticky top-0 space-y-3`} style={{maxHeight:'60vh',overflowY:'auto'}}>
            <div>
              <h3 className={`font-black text-lg ${dark?'text-white':'text-gray-900'}`}>{selected.term}</h3>
              {selected.short && <div className={`text-xs ${lbl}`}>Also known as: {selected.short}</div>}
              <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>{selected.category}</span>
            </div>
            <p className={`text-xs leading-relaxed ${dark?'text-gray-300':'text-gray-600'}`}>{selected.definition}</p>
            {selected.example && (
              <div className={`p-3 rounded-xl text-xs ${dark?'bg-blue-500/10 border border-blue-500/20 text-blue-400':'bg-blue-50 border border-blue-100 text-blue-600'}`}>
                <div className="font-bold mb-0.5">Example:</div>
                {selected.example}
              </div>
            )}
            {selected.iniKey && (
              <div>
                <div className={`text-[10px] font-black uppercase tracking-wider mb-1.5 ${lbl}`}>Related INI Setting</div>
                <div className={`p-2.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <code className={`text-xs font-mono font-bold ${dark?'text-orange-400':'text-orange-600'}`}>{selected.iniKey}</code>
                </div>
                {selected.iniCategory && (
                  <button onClick={()=>onNavigate(selected.iniCategory!)}
                    className={`mt-2 text-xs px-3 py-1.5 rounded-xl border font-semibold w-full transition-all ${dark?'border-orange-500/30 text-orange-400 hover:bg-orange-500/10':'border-orange-200 text-orange-600 hover:bg-orange-50'}`}>
                    ⚙️ Open {selected.iniCategory} settings →
                  </button>
                )}
              </div>
            )}
            {selected.related && (
              <div>
                <div className={`text-[10px] font-black uppercase tracking-wider mb-1.5 ${lbl}`}>Related Terms</div>
                <div className="flex flex-wrap gap-1">
                  {selected.related.map(r=>(
                    <button key={r} onClick={()=>setSelected(GLOSSARY.find(g=>g.term===r)||null)}
                      className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition-all ${dark?'border-white/10 bg-white/5 text-gray-400 hover:border-orange-400/30 hover:text-orange-400':'border-gray-200 bg-gray-50 text-gray-500 hover:border-orange-300 hover:text-orange-600'}`}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
