import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

interface BossArena {
  id: string; name: string; emoji: string; map: string; difficulty: string[];
  element: number[]; ascension?: string; tributeItems: string[];
  tributeDinos: { name: string; qty: number }[];
  weaknesses: string[]; strategy: string[];
  recommendedDinos: string[]; arenaHazards: string[];
  health: { easy: number; medium: number; hard: number; corrupt?: number };
  color: string; tips: string[];
}

const BOSSES: BossArena[] = [
  { id:'broodmother', name:'Broodmother Lysrix', emoji:'🕷️', map:'The Island / The Center', difficulty:['Gamma','Beta','Alpha'],
    element:[25,75,225], ascension:undefined, color:'from-purple-800 to-purple-950',
    tributeItems:['Megapithecus Flag','Broodmother Flag'],
    tributeDinos:[{name:'Argentavis',qty:1},{name:'Megatherium',qty:1}],
    weaknesses:['Bug kill buff (Megatherium)','Fire damage','Good DPS from Rexes'],
    strategy:['Bring 19 Rexes + 1 Yutyrannus','Megatherium gets massive buff vs spiders','Stay tight formation','Yutrannus courage roar essential','Avoid the web spray'],
    recommendedDinos:['Megatherium (ideal)','Rex x19 + Yutyrannus','Therizinosaur'],
    arenaHazards:['Constant spider minion spawns','Web projectiles slow you','Limited space for large dinos'],
    health:{easy:187500,medium:187500,hard:375000},
    tips:['Megatherium with bug buff does 25× damage','Set dinos to attack target and passive','Yutyrannus roar buffs all nearby dinos','Destroy egg sacs to reduce minion spawns','Alpha gives 10 Tek engrams'] },

  { id:'megapithecus', name:'Megapithecus', emoji:'🦍', map:'The Island / The Center', difficulty:['Gamma','Beta','Alpha'],
    element:[50,150,450], ascension:undefined, color:'from-stone-700 to-stone-950',
    tributeItems:['Megapithecus Flag'],
    tributeDinos:[{name:'Argentavis',qty:2}],
    weaknesses:['High burst damage','Ranged attacks from behind','Yutrannus buff stacking'],
    strategy:['19 Rexes + 1 Yutyrannus standard','Attack from behind to avoid boulder throw','Keep dinos away from arena walls','Focus fire immediately','Yutyrannus intimidation roar enemy debuff'],
    recommendedDinos:['Rex x19 + Yutyrannus','Therizinosaur','Giganotosaurus (risky)'],
    arenaHazards:['Boulder throws with huge AoE','Primate minion spawns','Rocky terrain limits movement'],
    health:{easy:225000,medium:225000,hard:450000},
    tips:['Boulders can one-shot poorly leveled dinos','Move dinos away from cliffs','Gigas can rage — risky but powerful','Alpha drops Dragon unlock note','Stack Yutyrannus buffs before engage'] },

  { id:'dragon', name:'Dragon', emoji:'🐲', map:'The Island / The Center', difficulty:['Gamma','Beta','Alpha'],
    element:[100,250,900], ascension:'Island Ascension', color:'from-red-800 to-red-950',
    tributeItems:['Dragon Flag'],
    tributeDinos:[{name:'Rex',qty:2}],
    weaknesses:['Landing phase ranged attacks','Therizinosaur (avoids fire)','Ballista during hover'],
    strategy:['Therizinosaur ideal — avoids fire scaling','19 Theri + 1 Yuty or Daeodon','DO NOT use Rexes on Alpha (fire scales health)','Spread dinos to minimize fire AoE','Daeodon passive heal during fight'],
    recommendedDinos:['Therizinosaur x19 + Yutyrannus','Daeodon for healing','Megalosaurus (night bonus)'],
    arenaHazards:['Fire breath AoE damages in cone','Scales damage with tame health on Alpha','Hovering phase makes melee difficult','Fire lasts on ground after breath'],
    health:{easy:384000,medium:960000,hard:2400000},
    tips:['Alpha Dragon scales to 18% of tame HP as fire damage','Never bring Rexes to Alpha Dragon','Therizinosaur immune to fire scaling','Daeodon heals all nearby dinos passively','Combine with Megapithecus+Broodmother for Overseer key'] },

  { id:'overseer', name:'Overseer', emoji:'👁️', map:'The Island (Tek Cave)', difficulty:['Gamma','Beta','Alpha'],
    element:[0,0,0], ascension:'Island Ascension +5/+10/+15', color:'from-blue-800 to-blue-950',
    tributeItems:['Requires defeating all 3 bosses'],
    tributeDinos:[],
    weaknesses:['Consistent DPS during transform phases','Attacks between transforms'],
    strategy:['Requires all 3 Island artifacts','Walk through Tek Cave first','Boss transforms through Dragon/Ape/Spider forms','Attack between transformation pauses','Drops 5/10/15 max ascension levels'],
    recommendedDinos:['Rex + Yutyrannus (same loadout as prior bosses)','Therizinosaur','Daeodon'],
    arenaHazards:['Transforms into all 3 boss forms','Freezing environment','Tek Cave gauntlet before arena','No dinos in Tek Cave — use them only in arena'],
    health:{easy:450000,medium:1000000,hard:2500000},
    tips:['The Tek Cave WILL damage your dinos — prepare medbrews','Gear up in Tek armor for the cave run','The arena fight itself is shorter than expected','Ascension levels unlock max player level','Gamma=96, Beta=101, Alpha=105 max level'] },

  { id:'manticore', name:'Manticore', emoji:'🦁', map:'Scorched Earth / Ragnarok', difficulty:['Gamma','Beta','Alpha'],
    element:[50,100,300], ascension:undefined, color:'from-amber-800 to-amber-950',
    tributeItems:['Artifact of the Destroyer','Artifact of the Gatekeeper','Artifact of the Crag','Deathworm Horn x10','Wyvern Talon x10','Argentavis Talon x10'],
    tributeDinos:[],
    weaknesses:['Ground phase melee attacks','Catapult/Ballista turrets','Poison wyvern gas for grounding'],
    strategy:['Bring Rexes — it lands periodically for melee','Use Poison Wyvern to force landing','Ballista turrets effective during hover','Yutyrannus roar keeps dinos buffed','On Ragnarok combined with Dragon fight'],
    recommendedDinos:['Rex x10-15 + Yutyrannus','Poison Wyvern to force landing','Therizinosaur'],
    arenaHazards:['Flies constantly — melee cant reach','Scorpion poison from tail','Limited time fight — escapes at timer end','Desert heat on SE version'],
    health:{easy:125000,medium:187500,hard:525000},
    tips:['Has a timer — kill quickly or it escapes','Poison Wyvern forces it to land','Ragnarok version fights alongside Dragon simultaneously','Drops Element, Manticore armor skins','Alpha Manticore drops 300 Element'] },

  { id:'rockwell', name:'Rockwell', emoji:'☢️', map:'Aberration', difficulty:['Gamma','Beta','Alpha'],
    element:[100,250,900], ascension:'Aberration Ascension', color:'from-green-800 to-green-950',
    tributeItems:['Artifact of the Shadows','Artifact of the Depths','Artifact of the Stalker','Basilisk Scale x10','Reaper Pheromone x10','Karkinos Claw x10'],
    tributeDinos:[],
    weaknesses:['Tentacle weak points','Rock Drake riders can dodge','Charged Lanterns reset'],
    strategy:['Shoot the glowing tentacles around the arena','Rock Drakes essential for mobility','Charge lanterns protect from damage','Basilisks and Karkinos tank well','Avoid the center black hole'],
    recommendedDinos:['Rock Drake (essential)','Basilisk','Karkinos'],
    arenaHazards:['Black hole center insta-kills','Nameless ambushes','Tentacles grab players','Spore clouds blind vision','Element pool arena floor'],
    health:{easy:415000,medium:1075000,hard:2265000},
    tips:['Rock Drake is almost mandatory for mobility','Charge lanterns in the arena reset charges','Aim for glowing tentacle weak points','Alpha Rockwell is one of the hardest fights','Kill Nameless spawns immediately'] },

  { id:'king_titan', name:'King Titan', emoji:'🌑', map:'Extinction', difficulty:['Gamma','Beta','Alpha','Corrupt'],
    element:[500,1500,5000,10000], ascension:'Earth Ascension', color:'from-gray-800 to-gray-950',
    tributeItems:['Forest Titan Trophy','Desert Titan Trophy','Ice Titan Trophy','King Titan Trophy (for Corrupt)'],
    tributeDinos:[],
    weaknesses:['Shoulder weak point','Mega Mek during final phase','Corrupted heart on back'],
    strategy:['Defeat all 3 titans first to access','Mega Mek is most effective','Attack shoulder gem for massive damage','Phase 2: attack corrupted heart','Corrupted King requires all 4 trophies'],
    recommendedDinos:['Mega Mek (essential)','Giganotosaurus (massive dino health)','Managarmr for mobility'],
    arenaHazards:['Corrupted dinosaur spawns','Laser beams','Massive stomp AoE','Corrupted meteor shower'],
    health:{easy:1500000,medium:3500000,hard:8000000,corrupt:Infinity},
    tips:['Only boss with 4 difficulty tiers','Corrupt difficulty fights forever — no health','Must defeat all 3 lesser Titans first','Dropping the King Titan ends Extinction story','Element rewards are massive'] },

  { id:'master_controller', name:'Master Controller', emoji:'🤖', map:'Genesis 1', difficulty:['Gamma','Beta','Alpha'],
    element:[200,600,1800], ascension:'Genesis 1 Ascension', color:'from-cyan-800 to-cyan-950',
    tributeItems:['Requires completing all 5 biome missions at target difficulty'],
    tributeDinos:[],
    weaknesses:['Holographic weak points','Consistent DPS between phases','Bloodstalker mobility'],
    strategy:['Complete all missions to unlock','Target glowing weak points on body','Bloodstalker excellent for repositioning','Multiple phase fight with changing mechanics','HLN-A gives hints during fight'],
    recommendedDinos:['Rex + Yutyrannus standard','Bloodstalker for mobility','Magmasaur for fire damage'],
    arenaHazards:['Holographic clone confusing','Teleportation attacks','Simulation glitches damage players','X-Creature spawns'],
    health:{easy:2500000,medium:5000000,hard:12500000},
    tips:['Must complete ALL biome missions at chosen difficulty','HLN-A companion provides fight guidance','Bloodstalker webs let you reach aerial weak points','Completing unlocks Genesis 2 story access','Alpha drops 1800 Element'] },

  { id:'rockwell_prime', name:"Rockwell Prime", emoji:'💀', map:'Genesis 2', difficulty:['Gamma','Beta','Alpha'],
    element:[500,1500,4500], ascension:'Final ARK Ascension', color:'from-violet-800 to-violet-950',
    tributeItems:['Requires completing all Genesis 2 missions'],
    tributeDinos:[],
    weaknesses:['Exposed heart weak point','Exo-Mek damage','Stryder artillery'],
    strategy:['Exo-Mek is extremely effective','Target the heart for 10× damage','Stryder with mining drill secondary','Eden biome side safer than Rockwell side','Final story boss — ends ARK narrative'],
    recommendedDinos:['Exo-Mek','Stryder','Shadowmane for gap closing'],
    arenaHazards:['Generation ship setting','Corrupt versions of all creatures','Gravity wells','Explosive barrels','DNA strands that drain health'],
    health:{easy:2000000,medium:5000000,hard:12000000},
    tips:['This is the FINAL boss of the entire ARK story','Exo-Mek is arguably the best tool','The fight ends the Genesis 2 narrative','Victory plays a cutscene ending the saga','Bring maximum prepared gear — no second chances'] },
];

export default function BossArenaGuide({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState(BOSSES[0]);
  const [tab, setTab] = useState<'strategy'|'tribute'|'hazards'|'tips'>('strategy');

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const label = dark ? 'text-gray-500' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`cat-banner bg-gradient-to-r ${selected.color} rounded-2xl p-5 border border-white/10 shadow-2xl transition-all duration-500`}>
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-5xl animate-breathe">{selected.emoji}</span>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-white leading-none">{selected.name}</h1>
            <div className="text-sm text-white/60 mt-1">{selected.map}</div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {selected.difficulty.map((d,i)=>(
                <span key={d} className="text-[10px] bg-black/30 text-white/70 px-2 py-0.5 rounded-full font-bold">
                  {d}: {(selected.element[i]||0).toLocaleString()} Element
                </span>
              ))}
              {selected.ascension && <span className="text-[10px] bg-yellow-500/30 text-yellow-300 px-2 py-0.5 rounded-full font-bold">🏆 {selected.ascension}</span>}
            </div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl shrink-0">×</button>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Boss list */}
        <div className="w-44 shrink-0 space-y-1">
          {BOSSES.map(b => (
            <button key={b.id} onClick={()=>{setSelected(b);setTab('strategy');}}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition-all ${selected.id===b.id?`bg-gradient-to-r ${b.color} border-white/20 shadow-lg`:`${card} hover:border-white/10`}`}>
              <span className="text-lg">{b.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className={`text-[11px] font-bold truncate ${selected.id===b.id?'text-white':(dark?'text-gray-300':'text-gray-700')}`}>{b.name}</div>
                <div className={`text-[9px] truncate ${selected.id===b.id?'text-white/50':label}`}>{b.map.split('/')[0].trim()}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div className="flex-1 space-y-3">
          <div className="flex gap-2">
            {(['strategy','tribute','hazards','tips'] as const).map(t=>(
              <button key={t} onClick={()=>setTab(t)} className={tab===t?btnActive:btnBase}>
                {t==='strategy'?'⚔️ Strategy':t==='tribute'?'📦 Tribute':t==='hazards'?'⚠️ Hazards':'💡 Tips'}
              </button>
            ))}
          </div>

          {tab==='strategy' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className={`${card} border rounded-2xl p-4`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>⚔️ Strategy</h3>
                <div className="space-y-2">
                  {selected.strategy.map((s,i)=>(
                    <div key={i} className={`flex items-start gap-2 text-xs ${dark?'text-gray-400':'text-gray-600'}`}>
                      <span className="text-orange-500 shrink-0 font-black">{i+1}.</span>{s}
                    </div>
                  ))}
                </div>
              </div>
              <div className={`${card} border rounded-2xl p-4`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🦖 Recommended Dinos</h3>
                <div className="space-y-1.5">
                  {selected.recommendedDinos.map((d,i)=>(
                    <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                      <span className="text-emerald-400">→</span>
                      <span className={dark?'text-gray-300':'text-gray-700'}>{d}</span>
                    </div>
                  ))}
                </div>
                <h3 className={`text-xs font-black uppercase tracking-wider mt-4 mb-3 ${label}`}>💥 Weaknesses</h3>
                <div className="space-y-1.5">
                  {selected.weaknesses.map((w,i)=>(
                    <div key={i} className={`flex items-center gap-2 text-xs ${dark?'text-yellow-400':'text-yellow-600'}`}>
                      <span>⚡</span>{w}
                    </div>
                  ))}
                </div>
              </div>
              <div className={`${card} border rounded-2xl p-4 lg:col-span-2`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>❤️ Health Pool</h3>
                <div className="grid grid-cols-3 gap-3">
                  {(['easy','medium','hard'] as const).map(d=>(
                    <div key={d} className={`text-center p-3 rounded-xl ${d==='hard'?'bg-red-500/10 border border-red-500/20':d==='medium'?'bg-yellow-500/10 border border-yellow-500/20':'bg-green-500/10 border border-green-500/20'}`}>
                      <div className={`font-black text-lg ${d==='hard'?'text-red-400':d==='medium'?'text-yellow-400':'text-green-400'}`}>
                        {(selected.health[d]||0).toLocaleString()}
                      </div>
                      <div className={`text-[10px] capitalize ${label}`}>{d} HP</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab==='tribute' && (
            <div className={`${card} border rounded-2xl p-4 space-y-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider ${label}`}>📦 Tribute Requirements</h3>
              {selected.tributeItems.length > 0 && (
                <div>
                  <div className={`text-[10px] font-bold mb-2 ${label}`}>ITEMS REQUIRED</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tributeItems.map(item=>(
                      <span key={item} className={`text-xs px-2.5 py-1 rounded-xl border font-medium ${dark?'bg-amber-500/10 border-amber-500/20 text-amber-400':'bg-amber-50 border-amber-200 text-amber-700'}`}>📦 {item}</span>
                    ))}
                  </div>
                </div>
              )}
              {selected.tributeDinos.length > 0 && (
                <div>
                  <div className={`text-[10px] font-bold mb-2 ${label}`}>DINOS REQUIRED</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tributeDinos.map(d=>(
                      <span key={d.name} className={`text-xs px-2.5 py-1 rounded-xl border ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-200 text-blue-700'}`}>🦕 {d.qty}× {d.name}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className={`text-xs ${label} border rounded-xl p-3 ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
                💡 Tribute items are consumed when summoning. Dinos are returned after the fight.
              </div>
              <button onClick={()=>onNavigate('transfers')} className={`text-xs px-4 py-2 rounded-xl border font-semibold transition-all ${dark?'border-orange-500/30 text-orange-400 hover:bg-orange-500/10':'border-orange-200 text-orange-600 hover:bg-orange-50'}`}>
                ⚙️ Configure Transfer/Upload Settings →
              </button>
            </div>
          )}

          {tab==='hazards' && (
            <div className={`${card} border rounded-2xl p-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>⚠️ Arena Hazards</h3>
              <div className="space-y-2">
                {selected.arenaHazards.map((h,i)=>(
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${dark?'bg-red-500/10 border border-red-500/20':'bg-red-50 border border-red-100'}`}>
                    <span className="text-red-400 text-sm shrink-0">⚠️</span>
                    <span className={`text-xs ${dark?'text-gray-300':'text-gray-700'}`}>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab==='tips' && (
            <div className={`${card} border rounded-2xl p-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>💡 Tips & Tricks</h3>
              <div className="space-y-2">
                {selected.tips.map((t,i)=>(
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${dark?'bg-blue-500/10 border border-blue-500/20':'bg-blue-50 border border-blue-100'}`}>
                    <span className="text-blue-400 text-sm shrink-0">💡</span>
                    <span className={`text-xs leading-relaxed ${dark?'text-gray-300':'text-gray-700'}`}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
