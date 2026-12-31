import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

interface WeatherEvent {
  id: string; name: string; emoji: string; map: string;
  startCmd: string; stopCmd: string; effects: string[];
  duration: string; dangerous: boolean; tips: string;
}

const WEATHER: WeatherEvent[] = [
  { id:'superheat', name:'Super Heat', emoji:'🌡️', map:'Scorched Earth', startCmd:'ce start_superheat', stopCmd:'ce stop_superheat',
    effects:['Extreme temperature rise','Faster water drain','Inventory items spoil faster','Metal resources glow','Dinos take heat damage'],
    duration:'10-20 minutes', dangerous:true, tips:'Phoenix tame ONLY available during Super Heat. Notify players before triggering.' },
  { id:'sandstorm', name:'Sand Storm', emoji:'🌪️', map:'Scorched Earth', startCmd:'ce start_sandstorm', stopCmd:'ce stop_sandstorm',
    effects:['Visibility reduced to near zero','Speed reduced','Cannot use map','Goggles partially counter it','Dinos and players take sand damage'],
    duration:'5-10 minutes', dangerous:false, tips:'Goggles negate the visibility reduction. Good for RP immersion.' },
  { id:'se_electrical', name:'Electrical Storm', emoji:'⚡', map:'Scorched Earth', startCmd:'ce start_electricalstorm', stopCmd:'ce stop_electricalstorm',
    effects:['Electronics disabled','Tek suits and turrets offline','No HUD elements','Survivor must navigate blind'],
    duration:'5-15 minutes', dangerous:true, tips:'ALL electronics disabled — including turrets, tek armor, and crafting stations. Perfect for raids.' },
  { id:'se_rain', name:'Rain', emoji:'🌧️', map:'Scorched Earth', startCmd:'ce start_rain', stopCmd:'ce stop_rain',
    effects:['Temperature drop','Water refills more easily','Visibility slightly reduced'],
    duration:'5-10 minutes', dangerous:false, tips:'Rare on Scorched Earth. Provides brief water and temperature relief.' },
  { id:'rag_rain', name:'Rain', emoji:'🌧️', map:'Ragnarok', startCmd:'ce start rain', stopCmd:'ce stop rain',
    effects:['Visibility reduced','Temperature drops','Rivers rise','Slippery terrain'],
    duration:'10-20 minutes', dangerous:false, tips:'Makes lower areas flood slightly. Beautiful visual event.' },
  { id:'rag_electrical', name:'Electrical Storm', emoji:'⚡', map:'Ragnarok', startCmd:'ce start electricalstorm', stopCmd:'ce stop electricalstorm',
    effects:['Electronics disabled','Tek offline','Lightning strikes random areas'],
    duration:'5-15 minutes', dangerous:true, tips:'Same as SE electrical storm — disables all electronics including turrets.' },
  { id:'rag_sandstorm', name:'Sand Storm', emoji:'🌪️', map:'Ragnarok', startCmd:'ce start sandstorm', stopCmd:'ce stop sandstorm',
    effects:['Visibility reduced','Speed reduced'],
    duration:'5-10 minutes', dangerous:false, tips:'Only affects desert portions of Ragnarok.' },
  { id:'rag_superheat', name:'Super Heat', emoji:'🌡️', map:'Ragnarok', startCmd:'ce start superheat', stopCmd:'ce stop superheat',
    effects:['Extreme temperature','Faster water drain','Dinos take heat damage'],
    duration:'10-20 minutes', dangerous:true, tips:'Affects the desert and volcanic areas of Ragnarok.' },
  { id:'rag_volcano', name:'Volcano Eruption', emoji:'🌋', map:'Ragnarok', startCmd:'ce start_volcano', stopCmd:'',
    effects:['Lava flows from volcano','Fire damage in lava zones','Visual spectacle','Boulders launched','Light show for all players'],
    duration:'Variable', dangerous:true, tips:'Cannot be stopped manually — let it run its course. Spectacular event for server announcements.' },
  { id:'ab_earthquake', name:'Earthquake', emoji:'🌍', map:'Aberration', startCmd:'ce startquake', stopCmd:'ce stopquake',
    effects:['Screen shake','Rock slides','Nameless surface entry changes','Charge light disruption','Structures may take minor damage'],
    duration:'30-120 seconds', dangerous:false, tips:'Gives RP atmosphere to Aberration. Frequent earthquakes are part of the lore.' },
  { id:'ext_meteors', name:'Meteor Shower', emoji:'☄️', map:'Extinction', startCmd:'ce start meteors', stopCmd:'ce stop meteors',
    effects:['Meteors rain from sky','Impact damage','Can damage structures','Provides Element fragments on impact','Lights up the wasteland'],
    duration:'2-5 minutes', dangerous:true, tips:'Meteors drop Element Ore when they land. Organize players to collect after shower ends.' },
];

const MAP_COLORS: Record<string, string> = {
  'Scorched Earth': 'from-orange-700 to-amber-900',
  'Ragnarok': 'from-purple-700 to-indigo-900',
  'Aberration': 'from-green-700 to-teal-900',
  'Extinction': 'from-gray-700 to-slate-900',
};

const MAPS_WITH_WEATHER = [...new Set(WEATHER.map(w => w.map))];

export default function WeatherControl({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [mapFilter, setMapFilter] = useState('Scorched Earth');
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = WEATHER.filter(w => w.map === mapFilter);

  const copy = (cmd: string) => {
    onCopy(cmd, 'Weather Command');
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1500);
  };

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`cat-banner bg-gradient-to-r ${MAP_COLORS[mapFilter] || 'from-gray-700 to-gray-900'} rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4 transition-all duration-500`}>
        <span className="text-4xl">⛈️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Weather Control Panel</h2>
          <p className="text-xs text-white/60 mt-0.5">Trigger or stop weather events on your server using admin commands. Each map has unique events.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Map selector */}
      <div className="flex gap-2 flex-wrap">
        {MAPS_WITH_WEATHER.map(m=>(
          <button key={m} onClick={()=>setMapFilter(m)} className={mapFilter===m?btnA:btnBase}>{m}</button>
        ))}
      </div>

      {/* Note */}
      <div className={`p-3 rounded-xl border text-xs ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-100 text-blue-600'}`}>
        💡 Open console with <kbd className={`px-1 py-0.5 rounded text-[9px] ${dark?'bg-gray-800':'bg-gray-200'}`}>Tab</kbd> (PC) or controller combo, then type the command. Requires <code className="font-mono">enablecheats</code> first.
      </div>

      {/* Weather cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(w=>(
          <div key={w.id} className={`${card} border rounded-2xl overflow-hidden ${w.dangerous?'border-red-500/20':''}`}>
            <div className={`bg-gradient-to-r ${MAP_COLORS[w.map]} px-4 py-3 flex items-center gap-3`}>
              <span className="text-2xl">{w.emoji}</span>
              <div className="flex-1">
                <div className="font-black text-white text-sm">{w.name}</div>
                <div className="text-[10px] text-white/60">{w.map} · {w.duration}</div>
              </div>
              {w.dangerous && <span className="text-[9px] bg-red-500/30 text-red-200 px-2 py-0.5 rounded-full font-bold">⚠ DANGEROUS</span>}
            </div>
            <div className="p-4 space-y-3">
              <div className="flex gap-2">
                <button onClick={()=>copy(w.startCmd)}
                  className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-black transition-all ${copied===w.startCmd?'bg-emerald-600 text-white':'bg-green-600/15 hover:bg-green-600/25 text-green-400 border border-green-500/30'}`}>
                  ▶ {copied===w.startCmd?'Copied!':'Start'}: <code className="font-mono text-[10px]">{w.startCmd}</code>
                </button>
                {w.stopCmd && (
                  <button onClick={()=>copy(w.stopCmd)}
                    className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-black transition-all ${copied===w.stopCmd?'bg-emerald-600 text-white':'bg-red-600/15 hover:bg-red-600/25 text-red-400 border border-red-500/30'}`}>
                    ■ {copied===w.stopCmd?'Copied!':'Stop'}: <code className="font-mono text-[10px]">{w.stopCmd}</code>
                  </button>
                )}
              </div>

              <div>
                <div className={`text-[10px] font-black uppercase tracking-wider mb-1.5 ${lbl}`}>Effects</div>
                <div className="flex flex-wrap gap-1">
                  {w.effects.map(e=>(
                    <span key={e} className={`text-[9px] px-2 py-0.5 rounded-full border ${dark?'bg-white/5 border-white/10 text-gray-400':'bg-gray-50 border-gray-200 text-gray-500'}`}>{e}</span>
                  ))}
                </div>
              </div>

              <div className={`text-[11px] ${dark?'text-gray-500':'text-gray-400'}`}>💡 {w.tips}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
