import { useState } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onChange: (k: string, v: string|number|boolean) => void; onClose: () => void; }

interface ARKEvent {
  id: string; name: string; emoji: string; command: string; color: string; gradient: string;
  realMonth: string; duration: string; description: string;
  exclusiveCreatures: string[]; exclusiveItems: string[]; mechanics: string[];
  rewards: string[]; configTips: string[];
}

const EVENTS: ARKEvent[] = [
  { id:'FearEvolved', name:'ARK: Fear Evolved (Halloween)', emoji:'🎃', command:'FearEvolved',
    color:'#f97316', gradient:'from-orange-700 to-red-900', realMonth:'October',
    duration:'~2 weeks', description:'Halloween event bringing zombie dinos, skeleton dinos, and witch hat skins to the game world.',
    exclusiveCreatures:['DodoRex','Zombie Dodo','Zombie Wyvern','Skeletal Raptor','Skeletal Rex','Skeletal Trike','Skeletal Bronto','Skeletal Stego','Skeletal Jerboa','Onyc (Witch Hat)'],
    exclusiveItems:['Witch Hat Skin','Pumpkin','DodoRex Trophy','Zombie Dodo Trophy'],
    mechanics:['Zombie dinos roam the map','Skeletal creatures have glowing eyes','Pumpkins appear in world','DodoRex spawns nightly','Breeding produces dinos with event colors'],
    rewards:['Pumpkin items for decoration','Fear Evolved dino color palette unlocked','DodoRex trophy from kill'],
    configTips:['Set ActiveEvent=FearEvolved in GameUserSettings.ini','Adjust DifficultyOffset if zombie dinos are too strong','Event colors used in wild dino breeding'] },
  { id:'Winter', name:'Winter Wonderland (Christmas)', emoji:'🎄', command:'Winter',
    color:'#06b6d4', gradient:'from-cyan-700 to-blue-900', realMonth:'December-January',
    duration:'~3 weeks', description:'Christmas event with Raptor Claus drops, mistletoe, coal, and gifts.',
    exclusiveCreatures:['Raptor Claus','Gacha Claus (Extinction)'],
    exclusiveItems:['Mistletoe','Coal','Winter Holiday Cake','Yule Log Skin','Candy Cane Skin','Winter Gifts'],
    mechanics:['Raptor Claus flies across sky dropping gifts','Gacha Claus on Extinction drops presents','Snow falling on all maps','Christmas tree decoration option','Winter colors on wild dinos'],
    rewards:['Unique skins from gift drops','Holiday cakes for healing','Festive dino breeding colors'],
    configTips:['ActiveEvent=Winter triggers the event','GachaClaus is Extinction-exclusive','Gift drops appear every 20 min from Raptor Claus'] },
  { id:'Easter', name:'Eggcellent Adventure (Easter)', emoji:'🐣', command:'Easter',
    color:'#ec4899', gradient:'from-pink-700 to-rose-900', realMonth:'April',
    duration:'~2 weeks', description:'Easter egg hunt event with bunny dodos, colored eggs, and unique candy/skin rewards.',
    exclusiveCreatures:['Bunny Dodo','Bunny Oviraptor'],
    exclusiveItems:['Easter Egg (collectible)','Bunny Ears Skin','Dino Bunny Ears Skin','Chocolate Bunny'],
    mechanics:['Wild Dodos and Oviraptors wear bunny ears','Colored Easter eggs spawn in grass','Collect eggs for event items','Breeding produces pastel-colored dinos'],
    rewards:['Bunny Ears cosmetic skins','Chocolate Bunny healing item','Unique pastel breeding colors'],
    configTips:['ActiveEvent=Easter for the event','Combine with AllowAnyoneBabyImprintCuddle for Easter egg hunts','Great for PvE community events'] },
  { id:'TurkeyTrial', name:'Turkey Trial (Thanksgiving)', emoji:'🦃', command:'TurkeyTrial',
    color:'#d97706', gradient:'from-amber-700 to-orange-900', realMonth:'November',
    duration:'~2 weeks', description:'Thanksgiving event featuring the Super Turkey boss and unique food items.',
    exclusiveCreatures:['Super Turkey (giant aggressive turkey boss)'],
    exclusiveItems:['Turkey Hat Skin','Wishbone','Stuffing','Golden Treat','Focal Chili variant'],
    mechanics:['Turkeys spawn across the map','Super Turkey is a powerful boss','Wishbones collected for rewards','Special Thanksgiving food recipes','Golden Treats from Super Turkey kills'],
    rewards:['Turkey Hat cosmetic','Golden Treats boost dino leveling','Unique cosmetic skins'],
    configTips:['ActiveEvent=TurkeyTrial','Golden Treats give temporary XP boosts to dinos','Super Turkey is surprisingly tough — warn players'] },
  { id:'Summer', name:'Summer Bash', emoji:'☀️', command:'Summer',
    color:'#f59e0b', gradient:'from-yellow-600 to-orange-700', realMonth:'July',
    duration:'~2 weeks', description:'Summer water event with beach ball dodos, sun hats, and vibrant tropical colors.',
    exclusiveCreatures:['Beach Ball Dodo (harmless beach ball effect)'],
    exclusiveItems:['Summer Swimwear Skins','Sun Hat Skin','Summer Dye collection','Beach Ball'],
    mechanics:['Dodos kick beach balls','Bright summer colors on wild dinos','Sunglasses and swimwear cosmetics','Beach party atmosphere'],
    rewards:['Unique summer cosmetic skins','Vibrant breeding color palette','Beach Ball toy item'],
    configTips:['ActiveEvent=Summer','Great for RP beach servers','Pairs well with DisableWeatherFog for clear summer feel'] },
  { id:'Birthday', name:'ARK\'s Birthday', emoji:'🎂', command:'Birthday',
    color:'#8b5cf6', gradient:'from-violet-700 to-purple-900', realMonth:'June',
    duration:'~1 week', description:'ARK\'s anniversary event with birthday cakes, party hats, and special dino breeding colors.',
    exclusiveCreatures:['Birthday Dino (colorful variants)'],
    exclusiveItems:['Birthday Cake','Party Hat Skin','Festive Dye Set'],
    mechanics:['Rainbow-colored dinos spawn','Birthday cakes give massive XP boost','Party hat cosmetics available','Special anniversary breeding colors'],
    rewards:['Birthday Cake (50% XP boost for 10 minutes)','Party Hat skin','Unique rainbow dino colors'],
    configTips:['ActiveEvent=Birthday','Birthday Cakes are very powerful XP tools','Use during base building for fast leveling'] },
  { id:'ARKaeology', name:'ARKeology (Fossil Event)', emoji:'⛏️', command:'ARKaeology',
    color:'#92400e', gradient:'from-stone-700 to-amber-900', realMonth:'June (rotating)',
    duration:'~1 week', description:'Archaeology event featuring skeleton variants of base creatures and special fossil-themed items.',
    exclusiveCreatures:['Full Skeleton Raptor','Skeletal Wyvern','Skeleton Rex','Skeleton Trike','Skeleton Bronto','Skeleton Stego'],
    exclusiveItems:['Dino Skeleton Skins','Bone Costume items'],
    mechanics:['Skeleton dinos replace normal spawns partially','Bone-themed creature designs','Special fossil excavation aesthetic'],
    rewards:['Unique skeleton dino cosmetics','Bone armor skins'],
    configTips:['ActiveEvent=ARKaeology','Very aesthetic event for RP servers with a prehistoric theme'] },
];

export default function EventCalendar({ theme, values, onChange, onClose }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<ARKEvent>(EVENTS[0]);
  const [tab, setTab] = useState<'info'|'rewards'|'config'>('info');

  const currentActive = String(values.ActiveEvent || '');
  const isActive = (evt: ARKEvent) => currentActive === evt.command;

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`cat-banner bg-gradient-to-r ${selected.gradient} rounded-2xl p-5 border border-white/10 shadow-2xl transition-all duration-500 flex items-center gap-4`}>
        <span className="text-4xl animate-breathe">{selected.emoji}</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">{selected.name}</h2>
          <p className="text-xs text-white/60 mt-0.5">{selected.realMonth} · {selected.duration} · command: <code className="font-mono">ActiveEvent={selected.command}</code></p>
        </div>
        {isActive(selected) && <span className="bg-emerald-500/30 text-emerald-200 text-xs px-3 py-1 rounded-full font-black border border-emerald-400/30">🟢 ACTIVE</span>}
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {EVENTS.map(e=>(
          <button key={e.id} onClick={()=>{setSelected(e);setTab('info');}}
            className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border transition-all ${selected.id===e.id?`bg-gradient-to-b ${e.gradient} border-white/20`:`${card} hover:border-white/[0.1]`}`}>
            <span className="text-2xl">{e.emoji}</span>
            <span className={`text-[9px] font-bold text-center leading-tight ${selected.id===e.id?'text-white':(dark?'text-gray-500':'text-gray-400')}`}>{e.realMonth}</span>
            {isActive(e) && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        {(['info','rewards','config'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={tab===t?btnA:btnBase}>
            {t==='info'?'📋 Info':t==='rewards'?'🎁 Rewards':'⚙️ Config'}
          </button>
        ))}
        <div className="flex-1"/>
        <button onClick={()=>onChange('ActiveEvent', isActive(selected)?'':selected.command)}
          className={`text-xs font-black px-4 py-1.5 rounded-xl border transition-all ${isActive(selected)?'bg-red-600 border-red-500/30 text-white':'bg-emerald-600 border-emerald-500/30 text-white'}`}>
          {isActive(selected)?'⏹️ Disable Event':'▶️ Activate Event'}
        </button>
      </div>

      {tab==='info' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`${card} border rounded-2xl p-4 space-y-4`}>
            <p className={`text-sm leading-relaxed ${dark?'text-gray-300':'text-gray-700'}`}>{selected.description}</p>
            <div>
              <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>🦕 Event Creatures</div>
              <div className="flex flex-wrap gap-1.5">
                {selected.exclusiveCreatures.map(c=>(
                  <span key={c} className={`text-[10px] px-2 py-1 rounded-xl border font-medium ${dark?'bg-orange-500/10 border-orange-500/20 text-orange-400':'bg-orange-50 border-orange-200 text-orange-600'}`}>{c}</span>
                ))}
              </div>
            </div>
            <div>
              <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>⚙️ Event Mechanics</div>
              {selected.mechanics.map((m,i)=>(
                <div key={i} className={`flex items-start gap-2 text-xs mb-1 ${dark?'text-gray-400':'text-gray-600'}`}>
                  <span className="text-orange-400 shrink-0">→</span>{m}
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} border rounded-2xl p-4`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>🎁 Exclusive Items</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.exclusiveItems.map(i=>(
                <span key={i} className={`text-[10px] px-2 py-1 rounded-xl border font-medium ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-200 text-blue-600'}`}>{i}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab==='rewards' && (
        <div className={`${card} border rounded-2xl p-4`}>
          <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>🏆 Rewards & Benefits</div>
          <div className="space-y-2">
            {selected.rewards.map((r,i)=>(
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                <span className="text-yellow-400">🏆</span>
                <span className={`text-xs ${dark?'text-gray-300':'text-gray-700'}`}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==='config' && (
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>⚙️ Configuration Tips</div>
          {selected.configTips.map((t,i)=>(
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${dark?'bg-yellow-500/10 border border-yellow-500/20':'bg-yellow-50 border border-yellow-200'}`}>
              <span className="text-yellow-400 shrink-0">💡</span>
              <span className={`text-xs ${dark?'text-gray-300':'text-gray-700'}`}>{t}</span>
            </div>
          ))}
          <div className={`p-3 rounded-xl border font-mono text-xs ${dark?'bg-gray-950 border-white/[0.06] text-orange-400':'bg-gray-50 border-gray-200 text-orange-600'}`}>
            [ServerSettings]<br/>
            ActiveEvent={selected.command}
          </div>
          <button onClick={()=>onChange('ActiveEvent', selected.command)}
            className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black transition-all">
            ✅ Apply ActiveEvent={selected.command} to Config
          </button>
        </div>
      )}
    </div>
  );
}
