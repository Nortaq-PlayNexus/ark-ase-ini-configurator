import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

interface Command {
  cmd: string; desc: string; example?: string; category: string;
  platform: 'all' | 'server' | 'client'; dangerous?: boolean;
}

const COMMANDS: Command[] = [
  // Auth
  { cmd:'enablecheats <password>', desc:'Enable admin cheats. Required before most admin commands.', example:'enablecheats mypassword', category:'Authentication', platform:'all' },
  { cmd:'disablecheats', desc:'Disable admin cheats.', category:'Authentication', platform:'all' },
  { cmd:'listplayers', desc:'List all connected players and their Steam IDs.', category:'Authentication', platform:'server' },
  { cmd:'getallstate PlayerController', desc:'Get list of all player controllers.', category:'Authentication', platform:'server' },

  // Player management
  { cmd:'kick <steamid>', desc:'Kick a player from the server.', example:'kick 76561197960000000', category:'Player Management', platform:'server' },
  { cmd:'ban <steamid>', desc:'Ban a player from the server.', example:'ban 76561197960000000', category:'Player Management', platform:'server', dangerous:true },
  { cmd:'unban <steamid>', desc:'Remove a ban.', category:'Player Management', platform:'server' },
  { cmd:'teleport', desc:'Teleport yourself to where you are looking.', category:'Player Management', platform:'all' },
  { cmd:'teleporttoplayer <id>', desc:'Teleport to a specific player.', category:'Player Management', platform:'all' },
  { cmd:'teleportplayernametome <name>', desc:'Teleport a named player to you.', category:'Player Management', platform:'server' },
  { cmd:'giveresourcestoplayer <steamid> <itemid> <qty>', desc:'Give items to a specific player.', category:'Player Management', platform:'server' },
  { cmd:'infinitestats', desc:'Give yourself infinite stats (food, water, stamina).', category:'Player Management', platform:'all' },
  { cmd:'god', desc:'Enable god mode — infinite health, no fall damage.', category:'Player Management', platform:'all' },
  { cmd:'fly', desc:'Enable flying for yourself.', category:'Player Management', platform:'all' },
  { cmd:'walk', desc:'Disable flying, return to normal movement.', category:'Player Management', platform:'all' },
  { cmd:'ghost', desc:'Enable ghost/noclip mode — pass through structures.', category:'Player Management', platform:'all' },
  { cmd:'slomo <speed>', desc:'Change game speed. 1=normal, 0.5=half, 2=double.', example:'slomo 0.5', category:'Player Management', platform:'all' },
  { cmd:'addexperience <amount> 0 0', desc:'Add experience to yourself or target.', example:'addexperience 100000 0 0', category:'Player Management', platform:'all' },
  { cmd:'setplayerpos <x> <y> <z>', desc:'Set your position to exact coordinates.', category:'Player Management', platform:'all' },
  { cmd:'settargetdinocolor <region> <colorid>', desc:'Change color of targeted dino region.', example:'settargetdinocolor 0 15', category:'Player Management', platform:'all' },

  // Dino management
  { cmd:'summon <blueprint>', desc:'Spawn a creature at your location.', example:'summon Rex_Character_BP_C', category:'Dino Management', platform:'all' },
  { cmd:'summontamed <blueprint>', desc:'Spawn a tamed creature at your location.', example:'summontamed Rex_Character_BP_C', category:'Dino Management', platform:'all' },
  { cmd:'gmsummon "<blueprint>" <level>', desc:'Spawn a tamed creature at a specific level.', example:'gmsummon "Rex_Character_BP_C" 150', category:'Dino Management', platform:'all' },
  { cmd:'dotame', desc:'Instantly tame targeted dino. No saddle required.', category:'Dino Management', platform:'all' },
  { cmd:'forcetame', desc:'Instantly tame targeted dino and ride without saddle.', category:'Dino Management', platform:'all' },
  { cmd:'forcetameaoe <radius>', desc:'Tame all dinos within radius.', example:'forcetameaoe 2000', category:'Dino Management', platform:'all', dangerous:true },
  { cmd:'destroywilddinos', desc:'Destroy ALL wild dinos on the map. They will respawn.', category:'Dino Management', platform:'server', dangerous:true },
  { cmd:'destroyallenemies', desc:'Destroy all non-player entities on the map.', category:'Dino Management', platform:'server', dangerous:true },
  { cmd:'killwilddinos', desc:'Kill all wild dinos (same as destroywilddinos).', category:'Dino Management', platform:'server', dangerous:true },
  { cmd:'hurtme <damage>', desc:'Deal damage to yourself.', category:'Dino Management', platform:'all' },
  { cmd:'setbabyage <0-1>', desc:'Set the age of a baby dino (0=newborn, 1=adult).', example:'setbabyage 0.5', category:'Dino Management', platform:'all' },
  { cmd:'imprintquality <0-1>', desc:'Set imprint quality on targeted dino.', example:'imprintquality 1', category:'Dino Management', platform:'all' },
  { cmd:'setimprintedplayer <name> <steamid>', desc:'Set the imprinted player on a dino.', category:'Dino Management', platform:'all' },

  // Items & inventory
  { cmd:'giveitem "<blueprint>" <qty> <quality> <blueprint>', desc:'Give yourself an item.', example:'giveitem "Blueprint\'/Game\'/PrimalEarth/CoreBlueprints/Items/Armor/Flak/PrimalItemArmor_FlakHelmet.PrimalItemArmor_FlakHelmet\'" 1 100 true', category:'Items', platform:'all' },
  { cmd:'giveitemnum <id> <qty> <quality> <blueprint>', desc:'Give item by numeric ID.', example:'giveitemnum 1 1 1 false', category:'Items', platform:'all' },
  { cmd:'giveitemset <set> <quality>', desc:'Give a preset item set.', example:'giveitemset 0 100', category:'Items', platform:'all' },
  { cmd:'givedinoset <set> <quality>', desc:'Spawn a set of dinos with saddles.', example:'givedinoset 0 100', category:'Items', platform:'all' },
  { cmd:'giveengrams', desc:'Unlock all engrams for yourself.', category:'Items', platform:'all' },
  { cmd:'unlockengram <blueprint>', desc:'Unlock a specific engram.', category:'Items', platform:'all' },
  { cmd:'givetome', desc:'Transfer targeted structure/dino to your tribe.', category:'Items', platform:'all' },
  { cmd:'giveallstructure', desc:'Transfer all nearby connected structures to your tribe.', category:'Items', platform:'all', dangerous:true },
  { cmd:'cheat givecreativemode', desc:'Toggle creative mode — instant craft, no resource cost.', category:'Items', platform:'all' },

  // Structure & world
  { cmd:'destroystructures', desc:'Destroy ALL player structures on the map.', category:'World', platform:'server', dangerous:true },
  { cmd:'destroyall <blueprint>', desc:'Destroy all entities of a specific type.', example:'destroyall Rex_Character_BP_C', category:'World', platform:'server', dangerous:true },
  { cmd:'refillstats', desc:'Refill all your stats to maximum.', category:'World', platform:'all' },
  { cmd:'execsetsleeping true/false', desc:'Toggle player sleeping state.', category:'World', platform:'all' },
  { cmd:'saveworld', desc:'Force an immediate world save.', category:'World', platform:'server' },
  { cmd:'quit', desc:'Shut down the server cleanly.', category:'World', platform:'server', dangerous:true },
  { cmd:'broadcast <message>', desc:'Send a message to all players on the server.', example:'broadcast Server restarting in 5 minutes!', category:'World', platform:'server' },
  { cmd:'serverchat <message>', desc:'Send a chat message as [Admin].', category:'World', platform:'server' },
  { cmd:'settimeofday <HH:MM>', desc:'Set the in-game time of day.', example:'settimeofday 12:00', category:'World', platform:'all' },
  { cmd:'setglobaltimeofday <HH:MM>', desc:'Set time of day globally on the server.', category:'World', platform:'server' },
  { cmd:'setdifficultyvalue <value>', desc:'Override the difficulty value.', category:'World', platform:'all' },

  // Tribes
  { cmd:'tribeid', desc:'Get the tribe ID of your current tribe.', category:'Tribes', platform:'all' },
  { cmd:'gettriberenames', desc:'Get all tribe rename history.', category:'Tribes', platform:'server' },
  { cmd:'printcolors', desc:'Print all color IDs to console.', category:'Tribes', platform:'all' },
  { cmd:'wipeplayerdinos', desc:'Wipe all dinos owned by a player.', category:'Tribes', platform:'server', dangerous:true },

  // Weather (map specific)
  { cmd:'ce start_superheat', desc:'[Scorched Earth] Start super heat weather event.', category:'Weather', platform:'all' },
  { cmd:'ce stop_superheat', desc:'[Scorched Earth] Stop super heat.', category:'Weather', platform:'all' },
  { cmd:'ce start_sandstorm', desc:'[Scorched Earth] Start sandstorm.', category:'Weather', platform:'all' },
  { cmd:'ce stop_sandstorm', desc:'[Scorched Earth] Stop sandstorm.', category:'Weather', platform:'all' },
  { cmd:'ce start_electricalstorm', desc:'[Scorched Earth] Start electrical storm.', category:'Weather', platform:'all' },
  { cmd:'ce startquake', desc:'[Aberration] Start earthquake.', category:'Weather', platform:'all' },
  { cmd:'ce stopquake', desc:'[Aberration] Stop earthquake.', category:'Weather', platform:'all' },
  { cmd:'ce start_rain', desc:'[Ragnarok] Start rain.', category:'Weather', platform:'all' },
  { cmd:'ce start_volcano', desc:'[Ragnarok] Trigger volcano eruption.', category:'Weather', platform:'all' },
  { cmd:'ce start meteors', desc:'[Extinction] Start meteor shower.', category:'Weather', platform:'all' },

  // Debug
  { cmd:'showmyadminmanager', desc:'Open the admin UI overlay.', category:'Debug', platform:'all' },
  { cmd:'stat fps', desc:'Show FPS counter on screen.', category:'Debug', platform:'all' },
  { cmd:'stat unit', desc:'Show performance stats (ms per frame, CPU/GPU).', category:'Debug', platform:'all' },
  { cmd:'debugstructures', desc:'Show structure debug info.', category:'Debug', platform:'all' },
  { cmd:'r.maxfps <value>', desc:'Set maximum FPS cap.', example:'r.maxfps 60', category:'Debug', platform:'all' },
  { cmd:'scriptcommand FixTribeOwnedActors', desc:'Fix tribe ownership issues.', category:'Debug', platform:'server' },
];

const CATEGORIES = [...new Set(COMMANDS.map(c => c.category))];

export default function AdminCommands({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [platform, setPlatform] = useState<'all'|'server'|'client'>('all');
  const [showDangerous, setShowDangerous] = useState(true);
  const [copied, setCopied] = useState<string|null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return COMMANDS.filter(c =>
      (cat === 'All' || c.category === cat) &&
      (platform === 'all' || c.platform === 'all' || c.platform === platform) &&
      (!q || c.cmd.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)) &&
      (showDangerous || !c.dangerous)
    );
  }, [search, cat, platform, showDangerous]);

  const copyCmd = (cmd: string) => {
    onCopy(cmd, 'command');
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1500);
  };

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inpBg = dark ? 'bg-white/[0.04] border-white/[0.08]' : 'bg-gray-50 border-gray-200';
  const btn = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white transition-all`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🛠️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Admin Commands Reference</h2>
          <p className="text-xs text-white/60 mt-0.5">{COMMANDS.length} commands across all categories. Click any command to copy. Red = dangerous, use with care!</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Filters */}
      <div className={`${card} border rounded-2xl p-4 space-y-3`}>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${inpBg}`}>
          <span>🔍</span>
          <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search commands…" className="flex-1 bg-transparent text-sm outline-none"/>
          {search && <button onClick={()=>setSearch('')} className={dark?'text-gray-600':'text-gray-400'}>×</button>}
          <span className={`text-[10px] mono ${dark?'text-gray-700':'text-gray-400'}`}>{filtered.length}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 items-center">
          <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btn}>All</button>
          {CATEGORIES.map(c => <button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btn}>{c}</button>)}
          <div className={`w-px h-4 ${dark?'bg-gray-800':'bg-gray-200'}`}/>
          <button onClick={()=>setPlatform('all')} className={platform==='all'?btnA:btn}>All Platforms</button>
          <button onClick={()=>setPlatform('server')} className={platform==='server'?btnA:btn}>Server Only</button>
          <button onClick={()=>setPlatform('client')} className={platform==='client'?btnA:btn}>Client Only</button>
          <div className={`w-px h-4 ${dark?'bg-gray-800':'bg-gray-200'}`}/>
          <label className={`flex items-center gap-1.5 text-xs cursor-pointer ${dark?'text-gray-400':'text-gray-500'}`}>
            <input type="checkbox" checked={showDangerous} onChange={e=>setShowDangerous(e.target.checked)} className="accent-red-500"/>
            Show Dangerous
          </label>
        </div>
      </div>

      {/* Commands */}
      <div className={`${card} border rounded-2xl overflow-hidden`}>
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.03]">
          {filtered.map(c => (
            <div key={c.cmd} className={`flex items-start gap-3 px-4 py-3 group transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'} ${c.dangerous?'border-l-2 border-red-500/40':''}`}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <code className={`text-xs font-black mono ${c.dangerous?'text-red-400':(dark?'text-emerald-400':'text-emerald-600')}`}>{c.cmd}</code>
                  {c.dangerous && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/25 font-bold">⚠ DANGEROUS</span>}
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-semibold ${dark?'bg-white/5 border-white/10 text-gray-600':'bg-gray-100 border-gray-200 text-gray-400'}`}>{c.category}</span>
                  {c.platform === 'server' && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">Server</span>}
                </div>
                <p className={`text-[11px] ${dark?'text-gray-500':'text-gray-500'}`}>{c.desc}</p>
                {c.example && <code className={`text-[10px] mono mt-0.5 block ${dark?'text-gray-700':'text-gray-400'}`}>Example: {c.example}</code>}
              </div>
              <button onClick={() => copyCmd(c.example || c.cmd)}
                className={`shrink-0 text-[10px] px-2.5 py-1.5 rounded-xl border font-semibold opacity-0 group-hover:opacity-100 transition-all
                  ${copied === (c.example || c.cmd) ? 'bg-emerald-600 text-white border-emerald-500' : (dark?'border-white/10 bg-white/5 text-gray-400':'border-gray-200 bg-gray-100 text-gray-500')}`}>
                {copied === (c.example || c.cmd) ? '✓' : '📋'}
              </button>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className={`text-center py-12 text-sm ${dark?'text-gray-600':'text-gray-400'}`}>No commands match "{search}"</div>
          )}
        </div>
      </div>
    </div>
  );
}
