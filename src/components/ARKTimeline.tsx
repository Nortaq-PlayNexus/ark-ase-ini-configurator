import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

interface Event {
  date: string; version?: string; title: string; desc: string; type: 'dlc'|'update'|'event'|'major'; emoji: string; impact: string;
}

const TIMELINE: Event[] = [
  { date:'Aug 2015', title:'ARK: Survival Evolved Early Access', emoji:'🦕', type:'major', desc:'ARK launches on Steam Early Access with The Island map, 36 creatures, and core survival mechanics. Instant hit.', impact:'The game that started it all.' },
  { date:'Jun 2016', title:'The Center Map', emoji:'🌐', type:'dlc', desc:'Free community-made DLC map joins the official game. Massive floating islands, underground oceans.', impact:'First free DLC expansion.' },
  { date:'Sep 2016', title:'Scorched Earth DLC', emoji:'🔥', type:'dlc', desc:'First paid DLC. Desert survival, Wyverns, Phoenix, Rock Elementals, and new weather mechanics.', impact:'Established ARK\'s DLC model.' },
  { date:'Aug 2017', title:'Full Release v1.0', emoji:'🎉', type:'major', desc:'ARK officially launches out of Early Access. Ragnarok free DLC and massive content update included.', impact:'Ragnarok, full story completion.' },
  { date:'Oct 2017', title:'Aberration DLC', emoji:'☢️', type:'dlc', desc:'Underground map with radiation, charge light mechanics, Rock Drakes, Reapers. No flyers allowed.', impact:'Completely different gameplay style.' },
  { date:'Nov 2017', title:'Fear Evolved 3', emoji:'🎃', type:'event', desc:'Halloween event with DodoRex, zombie dinos, skeletal creatures. Established the event framework.', impact:'Seasonal events become tradition.' },
  { date:'Nov 2018', title:'Extinction DLC', emoji:'🌪️', type:'dlc', desc:'Post-apocalyptic Earth. Titans, Orbital Supply Drops, Element Veins, Managarmr, Snow Owl.', impact:'Ends the main ARK story arc.' },
  { date:'Apr 2019', title:'Genesis Part 1 DLC', emoji:'🌊', type:'dlc', desc:'Simulation-based map, mission system, HLN-A companion, Bloodstalker, Magmasaur, Megachelon.', impact:'New mission gameplay introduced.' },
  { date:'Jun 2021', title:'Genesis Part 2 DLC', emoji:'🚀', type:'dlc', desc:'Generation ship and Rockwell final boss. Shadowmane, Noglin, Exo-Mek, Stryder. Ends the story.', impact:'Conclusion of ARK\'s main narrative.' },
  { date:'Dec 2021', title:'Lost Island Map', emoji:'🏔️', type:'dlc', desc:'Free community DLC. Pacific Northwest aesthetic, Amargasaurus, Andrewsarchus, Dinopithecus King boss.', impact:'New free map with new creatures.' },
  { date:'Mar 2022', title:'Fjordur Map', emoji:'🪓', type:'dlc', desc:'Norse-themed free DLC with 4 realms, Desmodus, Andrewsarchus, Fjordhawk. Fenrir boss reward.', impact:'Best creature variety of any free map.' },
  { date:'Aug 2023', title:'ARK: Survival Ascended Launch', emoji:'🆕', type:'major', desc:'UE5 rebuild of original ARK. Enhanced graphics, full mod support via CurseForge, same gameplay.', impact:'Modern engine, new era for ARK.' },
  { date:'2023-2024', title:'ASA DLC Rollouts', emoji:'🔮', type:'dlc', desc:'Scorched Earth, Aberration, and other DLCs being rebuilt in Unreal Engine 5 for ARK: Survival Ascended.', impact:'Full UE5 experience for all DLCs.' },
];

const TYPE_COLORS: Record<string, string> = {
  major:'from-orange-600 to-red-700', dlc:'from-violet-600 to-purple-700',
  update:'from-blue-600 to-indigo-700', event:'from-pink-600 to-rose-700',
};
const TYPE_LABELS: Record<string, string> = { major:'Major', dlc:'DLC', update:'Update', event:'Event' };
const TYPE_DOT: Record<string, string> = { major:'bg-orange-500', dlc:'bg-violet-500', update:'bg-blue-500', event:'bg-pink-500' };

export default function ARKTimeline({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Event|null>(null);

  const filtered = TIMELINE.filter(e => filter==='all' || e.type===filter);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-orange-700 to-red-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📅</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">ARK History Timeline</h2>
          <p className="text-xs text-white/60 mt-0.5">Major milestones, DLC releases, and events in ARK's history from 2015 to present.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all','major','dlc','event'] as const).map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all capitalize ${filter===f?'text-white border-transparent bg-orange-600':'border-white/10 text-gray-400 hover:text-gray-200'}`}>
            {f==='all'?'All Events':TYPE_LABELS[f]||f}
          </button>
        ))}
        <div className={`ml-auto text-[10px] self-center ${dark?'text-gray-700':'text-gray-400'}`}>{filtered.length} events</div>
      </div>

      <div className="relative">
        {/* Central line */}
        <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${dark?'bg-white/[0.06]':'bg-gray-200'}`}/>

        <div className="space-y-2 pl-16">
          {filtered.map((event, i) => (
            <div key={i} className="relative animate-fade-in">
              {/* Dot */}
              <div className={`absolute -left-[42px] top-4 w-4 h-4 rounded-full border-2 ${TYPE_DOT[event.type]} ${dark?'border-gray-950':'border-white'} z-10 transition-transform hover:scale-150 cursor-pointer`}
                onClick={() => setSelected(selected?.title===event.title?null:event)}/>
              {/* Connector */}
              <div className={`absolute -left-[34px] top-5 w-6 h-px ${dark?'bg-white/[0.08]':'bg-gray-200'}`}/>

              <button onClick={() => setSelected(selected?.title===event.title?null:event)}
                className={`w-full text-left rounded-2xl border p-4 transition-all hover:scale-[1.01] ${
                  selected?.title===event.title
                    ?(dark?'bg-orange-500/10 border-orange-500/30':'bg-orange-50 border-orange-200')
                    :(dark?'bg-gray-900/60 border-white/[0.05] hover:border-white/[0.1]':'bg-white border-gray-200 hover:border-gray-300')}`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0">{event.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className={`text-sm font-black ${dark?'text-gray-100':'text-gray-900'}`}>{event.title}</span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full text-white font-bold bg-gradient-to-r ${TYPE_COLORS[event.type]}`}>{TYPE_LABELS[event.type]}</span>
                      <span className={`text-[9px] font-mono font-bold ${dark?'text-gray-600':'text-gray-400'}`}>{event.date}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${dark?'text-gray-400':'text-gray-600'}`}>{event.desc}</p>
                    {selected?.title===event.title && (
                      <div className={`mt-2 flex items-center gap-2 text-xs ${dark?'text-orange-400':'text-orange-600'}`}>
                        <span>💡</span><strong>Historical impact:</strong> {event.impact}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
