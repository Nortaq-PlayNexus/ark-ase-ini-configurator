// ============================================================
// ARK Survival Evolved — COMPLETE INI Settings Database
// Every known setting from GameUserSettings.ini, Game.ini
// ============================================================

export type SettingType = 'boolean' | 'number' | 'string' | 'select' | 'slider' | 'textarea';
export interface SettingOption { label: string; value: string; }

export interface Setting {
  key: string;
  label: string;
  description: string;
  type: SettingType;
  default: string | number | boolean;
  min?: number; max?: number; step?: number;
  options?: SettingOption[];
  file: 'GameUserSettings' | 'Game';
  section: string;
  danger?: boolean;
  advanced?: boolean;
  tag?: string[];
}

export interface SettingCategory {
  id: string; label: string; icon: string; color: string; textColor: string;
  description: string; settings: Setting[];
}

const GUS = 'GameUserSettings';
const GME = 'Game';
const SRV = 'ServerSettings';
const SGM = '/Script/ShooterGame.ShooterGameMode';
const ENG = '/Script/Engine.GameSession';
const SESS = 'SessionSettings';
const MOTD = 'MessageOfTheDay';
const SCAL = 'ScalabilityGroups';
const GUSET = '/Script/ShooterGame.ShooterGameUserSettings';
const NET = '/Script/Engine.GameNetworkManager';
const RAG = 'Ragnarok';

const Q = (opts: string[]) => opts.map((l,i) => ({ label: `${l} (${i})`, value: String(i) }));


export const CATEGORIES: SettingCategory[] = [

// ══════════════════════════════════════════════════════════════════
{ id:'server', label:'Server Identity', icon:'🖥️',
  color:'from-slate-700 to-slate-900', textColor:'text-slate-300',
  description:'Session name, player slots, MOTD, network ports and RCON.',
  settings:[
    {key:'SessionName',label:'Server Name',description:'Name shown in the server browser',type:'string',default:'My ARK Server',file:GUS,section:SESS},
    {key:'MaxPlayers',label:'Max Players',description:'Maximum concurrent players',type:'number',default:70,min:1,max:400,step:1,file:GUS,section:ENG},
    {key:'MultiHome',label:'MultiHome IP',description:'Bind to specific IP (leave blank for auto)',type:'string',default:'',file:GUS,section:SESS,advanced:true},
    {key:'Port',label:'Game Port',description:'UDP game port (default 7777)',type:'number',default:7777,min:1024,max:65535,step:1,file:GUS,section:SESS,advanced:true},
    {key:'QueryPort',label:'Query Port',description:'Steam query port (default 27015)',type:'number',default:27015,min:1024,max:65535,step:1,file:GUS,section:SESS,advanced:true},
    {key:'ServerPassword',label:'Join Password',description:'Required to join. Leave blank for public',type:'string',default:'',file:GUS,section:SRV},
    {key:'ServerAdminPassword',label:'Admin Password',description:'Password for enablecheats command. Keep secret!',type:'string',default:'',file:GUS,section:SRV,danger:true},
    {key:'SpectatorPassword',label:'Spectator Password',description:'Password for spectator mode via RequestSpectator command',type:'string',default:'',file:GUS,section:SRV},
    {key:'Message',label:'Message of the Day',description:'Popup message shown to players on join. Supports <RichColor> tags.',type:'textarea',default:'',file:GUS,section:MOTD},
    {key:'Duration',label:'MOTD Duration (sec)',description:'How long the MOTD popup stays visible',type:'number',default:40,min:5,max:600,step:5,file:GUS,section:MOTD},
    {key:'RCONEnabled',label:'RCON Enabled',description:'Enable remote console access for external tools',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'RCONPort',label:'RCON Port',description:'Port for RCON connections',type:'number',default:27020,min:1024,max:65535,step:1,file:GUS,section:SRV},
    {key:'RCONServerGameLogBuffer',label:'RCON Log Buffer Lines',description:'Number of lines buffered for RCON game log',type:'number',default:600,min:100,max:10000,step:100,file:GUS,section:SRV,advanced:true},
    {key:'BanListURL',label:'Ban List URL',description:'URL to external ban list text file',type:'string',default:'http://arkdedicated.com/banlist.txt',file:GUS,section:SRV,advanced:true},
    {key:'ActiveMods',label:'Active Mods (comma-separated IDs)',description:'Steam Workshop mod IDs, comma-separated, no spaces. Leftmost = highest priority.',type:'string',default:'',file:GUS,section:SRV},
    {key:'MaxSpectators',label:'Max Spectators',description:'Maximum spectators allowed at once',type:'number',default:2,min:0,max:20,step:1,file:GUS,section:ENG,advanced:true},
    {key:'bRequiresPushToTalk',label:'Push-to-Talk Required',description:'Require holding a button to transmit voice',type:'boolean',default:true,file:GUS,section:ENG,advanced:true},
    // Network manager
    {key:'TotalNetBandwidth',label:'Total Net Bandwidth (bps)',description:'Total server outgoing bandwidth in bits/sec',type:'number',default:600000,min:10000,max:10000000,step:10000,file:GUS,section:NET,advanced:true},
    {key:'MaxDynamicBandwidth',label:'Max Dynamic Bandwidth',description:'Maximum dynamic bandwidth per client',type:'number',default:15000,min:1000,max:100000,step:1000,file:GUS,section:NET,advanced:true},
    {key:'MinDynamicBandwidth',label:'Min Dynamic Bandwidth',description:'Minimum dynamic bandwidth per client',type:'number',default:15000,min:1000,max:100000,step:1000,file:GUS,section:NET,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'gamemode', label:'Game Mode', icon:'🎮',
  color:'from-orange-700 to-red-900', textColor:'text-orange-300',
  description:'PvP/PvE, hardcore, HUD, chat, notifications and core game-mode switches.',
  settings:[
    {key:'ServerPVE',label:'PvE Mode',description:'Enables PvE — players cannot kill each other',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'ServerHardcore',label:'Hardcore Mode',description:'On death the character is reset to level 1 (permadeath)',type:'boolean',default:false,file:GUS,section:SRV,danger:true},
    {key:'AllowThirdPersonPlayer',label:'Third-Person View',description:'Allow players to switch to third-person camera',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'ServerCrosshair',label:'Crosshair',description:'Enable the default crosshair reticle',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'ServerForceNoHUD',label:'Force No Floating Names',description:'Hide floating player name tags above characters',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'GlobalVoiceChat',label:'Global Voice Chat',description:'All players hear each other regardless of distance',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'ProximityChat',label:'Proximity Text Chat',description:'Text chat only visible to nearby players',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'ShowMapPlayerLocation',label:'Show Map Location',description:'Show player\'s own icon on the map',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'AllowHitMarkers',label:'Hit Markers',description:'Show hit-marker UI for ranged attacks',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'ShowFloatingDamageText',label:'Floating Damage Numbers',description:'Show RPG-style damage numbers above targets',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'EnablePvPGamma',label:'PvP Gamma Adjustment',description:'Allow gamma/brightness adjustments in PvP',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'DisablePvEGamma',label:'Disable PvE Gamma',description:'Prevent gamma adjustments in PvE',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AlwaysNotifyPlayerLeft',label:'Notify Player Left',description:'Show global message when a player disconnects',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'DontAlwaysNotifyPlayerJoined',label:'Suppress Join Notifications',description:'Don\'t show global join notification',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AdminLogging',label:'Admin Command Logging',description:'Log admin commands to tribe log',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AutoSavePeriodMinutes',label:'Auto-Save Interval (min)',description:'World auto-save frequency in minutes',type:'number',default:15,min:1,max:120,step:1,file:GUS,section:SRV},
    {key:'KickIdlePlayersPeriod',label:'Kick Idle Players (sec)',description:'Seconds before an idle player is kicked. 0 = disabled',type:'number',default:3600,min:0,max:86400,step:60,file:GUS,section:SRV},
    {key:'PreventSpawnAnimations',label:'Prevent Spawn Animations',description:'Remove wake-up animation when spawning/respawning',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'DestroyUnconnectedWaterPipes',label:'Destroy Unconnected Pipes',description:'Auto-destroy water pipes disconnected for 2+ days',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'bUseSingleplayerSettings',label:'Use Singleplayer Settings',description:'Apply default SP stat boosts automatically',type:'boolean',default:false,file:GME,section:SGM},
    {key:'ServerAutoForceRespawnWildDinosInterval',label:'Auto Dino Wipe Interval (sec)',description:'Seconds between automatic wild dino respawns. 0 = disabled',type:'number',default:0,min:0,max:2592000,step:3600,file:GUS,section:SRV,advanced:true},
    {key:'ActiveEvent',label:'Active Event',description:'Force a seasonal event to be active',type:'select',default:'',options:[
      {label:'None',value:''},{label:'🎃 Fear Evolved (Halloween)',value:'FearEvolved'},
      {label:'🎄 Winter Wonderland (Christmas)',value:'Winter'},{label:'🐣 Eggcellent Adventure (Easter)',value:'Easter'},
      {label:'🦃 Turkey Trial (Thanksgiving)',value:'TurkeyTrial'},{label:'☀️ Summer Bash',value:'Summer'},
      {label:'🎂 ARK Birthday',value:'Birthday'},{label:'⛏️ ARKeology',value:'ARKaeology'},
    ],file:GUS,section:SRV},
    {key:'EnableDeathTeamSpectator',label:'Death Spectator Mode',description:'Allow dead players to spectate from their death location',type:'boolean',default:false,file:GUS,section:SRV,advanced:true},
    {key:'bShowCreativeMode',label:'Show Creative Mode',description:'Make creative mode option visible/accessible to admins',type:'boolean',default:false,file:GME,section:SGM},
    {key:'ImplantSuicideCD',label:'Implant Suicide Cooldown (sec)',description:'Cooldown between using the genesis implant self-destruct',type:'number',default:28800,min:0,max:86400,step:600,file:GUS,section:SRV,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'difficulty', label:'Difficulty & XP', icon:'🎯',
  color:'from-orange-600 to-orange-900', textColor:'text-orange-200',
  description:'Wild creature levels, all XP multipliers, max level overrides and respecs.',
  settings:[
    {key:'DifficultyOffset',label:'Difficulty Offset',description:'Controls wild creature level distribution (0–1). Use 1.0 with OverrideOfficialDifficulty.',type:'slider',default:1,min:0,max:1,step:0.01,file:GUS,section:SRV},
    {key:'OverrideOfficialDifficulty',label:'Max Wild Dino Level (÷30)',description:'Max wild level = this × 30. (5=150, 6.667=200, 10=300, 20=600)',type:'slider',default:5,min:1,max:20,step:0.5,file:GUS,section:SRV},
    {key:'MaxDifficulty',label:'Force Max Difficulty',description:'Force maximum creature difficulty regardless of offset',type:'boolean',default:true,file:GME,section:SGM},
    {key:'XPMultiplier',label:'XP Multiplier (Global)',description:'Global multiplier on all XP earned by players',type:'slider',default:1,min:0.1,max:100,step:0.5,file:GUS,section:SRV},
    {key:'KillXPMultiplier',label:'Kill XP Multiplier',description:'XP from killing creatures',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'HarvestXPMultiplier',label:'Harvest XP Multiplier',description:'XP from harvesting resources',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'CraftXPMultiplier',label:'Craft XP Multiplier',description:'XP from crafting items',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'GenericXPMultiplier',label:'Generic (Passive) XP Multiplier',description:'XP gained passively over time',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'SpecialXPMultiplier',label:'Special Event XP Multiplier',description:'XP from special event actions',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'BossKillXPMultiplier',label:'Boss Kill XP Multiplier',description:'XP from killing bosses',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'AlphaKillXPMultiplier',label:'Alpha Kill XP Multiplier',description:'XP from killing alpha creatures',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'CaveKillXPMultiplier',label:'Cave Kill XP Multiplier',description:'XP from kills inside caves',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'TamedKillXPMultiplier',label:'Tamed Dino Kill XP Multiplier',description:'XP from kills made by tamed creatures',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'WildKillXPMultiplier',label:'Wild Kill XP Multiplier',description:'XP from killing wild creatures',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'ExplorerNoteXPMultiplier',label:'Explorer Note XP Multiplier',description:'XP from finding explorer notes',type:'slider',default:1,min:0,max:100,step:0.1,file:GME,section:SGM},
    {key:'OverrideMaxExperiencePointsPlayer',label:'Max Player XP Cap Override',description:'Override player max XP cap (0 = game default ~351,952)',type:'number',default:0,min:0,max:2000000000,step:100000,file:GME,section:SGM},
    {key:'OverrideMaxExperiencePointsDino',label:'Max Dino XP Cap Override',description:'Override tamed dino max XP cap (0 = game default)',type:'number',default:0,min:0,max:2000000000,step:100000,file:GME,section:SGM},
    {key:'bAllowUnlimitedRespecs',label:'Unlimited Mindwipe Respecs',description:'Remove the 24-hour cooldown on Mindwipe Tonic',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bAutoUnlockAllEngrams',label:'Auto-Unlock All Engrams',description:'Automatically unlock every engram as levels are reached',type:'boolean',default:false,file:GME,section:SGM},
    {key:'OnlyAllowSpecifiedEngrams',label:'Whitelist Engrams Only',description:'Block all engrams except those explicitly enabled via OverrideEngramEntries',type:'boolean',default:false,file:GUS,section:SRV,danger:true},
    {key:'DestroyTamesOverLevelClamp',label:'Destroy Tames Over Level Clamp',description:'Auto-destroy tamed creatures that exceed this level. 0 = disabled',type:'number',default:0,min:0,max:10000,step:1,file:GME,section:SGM,advanced:true},
    {key:'MaxFallSpeedMultiplier',label:'Max Fall Speed Multiplier',description:'Threshold for fall damage. Higher = more fall speed before damage',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'player', label:'Player Stats', icon:'🧍',
  color:'from-blue-600 to-blue-900', textColor:'text-blue-300',
  description:'Survival drain rates, health regen, damage, resistance and per-level stat multipliers.',
  settings:[
    {key:'PlayerCharacterFoodDrainMultiplier',label:'Food Drain Rate',description:'Hunger depletion speed. Lower = slower (0.5 = half speed)',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'PlayerCharacterWaterDrainMultiplier',label:'Water Drain Rate',description:'Thirst depletion speed. Lower = slower',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'PlayerCharacterStaminaDrainMultiplier',label:'Stamina Drain Rate',description:'Stamina depletion speed. Lower = slower',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'PlayerCharacterHealthRecoveryMultiplier',label:'Health Recovery Rate',description:'HP regeneration speed. Higher = faster regen',type:'slider',default:1,min:0,max:20,step:0.05,file:GUS,section:SRV},
    {key:'PlayerDamageMultiplier',label:'Player Damage Multiplier',description:'Damage output by players. Higher = more damage',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'PlayerResistanceMultiplier',label:'Player Resistance Multiplier',description:'Damage received by players. Lower = tankier',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'PlayerHarvestingDamageMultiplier',label:'Player Harvest Damage',description:'How hard players hit resource nodes. Higher = faster harvest',type:'slider',default:1,min:0,max:10,step:0.05,file:GME,section:SGM},
    {key:'HairGrowthSpeedMultiplier',label:'Hair Growth Speed',description:'How fast player hair grows',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM,advanced:true},
    // Per-level multipliers — Player
    {key:'PerLevelStatsMultiplier_Player[0]',label:'Health per Level ×',description:'Health gained per player level point allocated (stat index 0)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[1]',label:'Stamina per Level ×',description:'Stamina per level point (stat index 1)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[3]',label:'Oxygen per Level ×',description:'Oxygen per level point (stat index 3)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[4]',label:'Food per Level ×',description:'Food capacity per level point (stat index 4)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[5]',label:'Water per Level ×',description:'Water capacity per level point (stat index 5)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[7]',label:'Weight per Level ×',description:'Weight capacity per level point (stat index 7)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[8]',label:'Melee Damage per Level ×',description:'Melee damage % per level point (stat index 8)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[9]',label:'Movement Speed per Level ×',description:'Movement speed % per level point (stat index 9)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[10]',label:'Fortitude per Level ×',description:'Fortitude per level point (stat index 10)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_Player[11]',label:'Crafting Speed per Level ×',description:'Crafting speed % per level point (stat index 11)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    // Base stat multipliers
    {key:'PlayerBaseStatMultipliers[0]',label:'Base Health Multiplier',description:'Multiplies the starting health value before any levels',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[1]',label:'Base Stamina Multiplier',description:'Multiplies starting stamina',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[3]',label:'Base Oxygen Multiplier',description:'Multiplies starting oxygen',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[4]',label:'Base Food Multiplier',description:'Multiplies starting food capacity',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[5]',label:'Base Water Multiplier',description:'Multiplies starting water capacity',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[7]',label:'Base Weight Multiplier',description:'Multiplies starting weight capacity',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[8]',label:'Base Melee Multiplier',description:'Multiplies starting melee damage',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'PlayerBaseStatMultipliers[9]',label:'Base Speed Multiplier',description:'Multiplies starting movement speed',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'bAllowSpeedLeveling',label:'Allow Speed Leveling',description:'Allow players to level the movement speed stat',type:'boolean',default:false,file:GME,section:SGM},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'taming', label:'Taming & Wild Dinos', icon:'🦖',
  color:'from-emerald-700 to-green-900', textColor:'text-emerald-300',
  description:'Taming speed, dino damage/resistance/food, wild AI behavior, NPC stasis ranges.',
  settings:[
    {key:'TamingSpeedMultiplier',label:'Taming Speed ×',description:'How fast taming progress accumulates. Higher = faster',type:'slider',default:1,min:0.1,max:100,step:0.5,file:GUS,section:SRV},
    {key:'MaxTamedDinos',label:'Max Tamed Dinos (Global)',description:'Global cap on all tamed dinos across the entire map',type:'number',default:5500,min:100,max:20000,step:100,file:GUS,section:SRV},
    {key:'MaxPersonalTamedDinos',label:'Max Personal Tamed Dinos',description:'Max tamed dinos per player/tribe. 0 = unlimited',type:'number',default:0,min:0,max:1000,step:10,file:GUS,section:SRV},
    {key:'TamedDinoDamageMultiplier',label:'Tamed Dino Damage ×',description:'Damage dealt by tamed creatures',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'TamedDinoResistanceMultiplier',label:'Tamed Dino Resistance ×',description:'Damage received by tamed creatures. Lower = tankier',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'DinoDamageMultiplier',label:'Wild Dino Damage ×',description:'Damage dealt by wild creatures',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'DinoResistanceMultiplier',label:'Wild Dino Resistance ×',description:'Damage received by wild creatures. Lower = harder to kill',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'DinoCharacterFoodDrainMultiplier',label:'Tamed Dino Food Drain ×',description:'How fast tamed dinos consume food. Lower = eat slower',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'DinoCharacterStaminaDrainMultiplier',label:'Dino Stamina Drain ×',description:'How fast dinos deplete stamina',type:'slider',default:1,min:0,max:10,step:0.05,file:GUS,section:SRV},
    {key:'DinoCharacterHealthRecoveryMultiplier',label:'Dino Health Recovery ×',description:'How fast tamed dinos regenerate health',type:'slider',default:1,min:0,max:20,step:0.05,file:GUS,section:SRV},
    {key:'WildDinoCharacterFoodDrainMultiplier',label:'Wild Dino Food Drain ×',description:'Wild dino food consumption speed (affects KO taming duration)',type:'slider',default:1,min:0,max:10,step:0.05,file:GME,section:SGM},
    {key:'WildDinoTorporDrainMultiplier',label:'Wild Dino Torpor Drain ×',description:'How fast torpor drains on unconscious dinos. Lower = easier KO taming',type:'slider',default:1,min:0,max:5,step:0.05,file:GME,section:SGM},
    {key:'PassiveTameIntervalMultiplier',label:'Passive Tame Request Interval ×',description:'Frequency of passive-tame feed requests. Lower = more frequent',type:'slider',default:1,min:0.01,max:10,step:0.05,file:GME,section:SGM},
    {key:'DinoCountMultiplier',label:'Wild Dino Count ×',description:'Overall wild dino population multiplier',type:'slider',default:1,min:0,max:5,step:0.1,file:GUS,section:SRV},
    {key:'DinoHarvestingDamageMultiplier',label:'Dino Harvesting Damage ×',description:'How hard tamed dinos hit resource nodes',type:'slider',default:3.2,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'DinoTurretDamageMultiplier',label:'Turret Damage to Dinos ×',description:'Damage multiplier turrets deal to dinos',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM},
    {key:'bDisableDinoTaming',label:'Disable All Taming',description:'Prevent players from taming any dinos',type:'boolean',default:false,file:GME,section:SGM,danger:true},
    {key:'bDisableDinoRiding',label:'Disable Riding',description:'Prevent players from riding tamed dinos',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bAllowFlyerSpeedLeveling',label:'Allow Flyer Speed Leveling',description:'Allow tamed flyers to level movement speed',type:'boolean',default:false,file:GME,section:SGM},
    {key:'ForceAllowCaveFlyers',label:'Allow Cave Flyers',description:'Allow tamed flyers to enter caves',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'bForceCanRideFliers',label:'Force Can Ride Flyers',description:'Allow riding flyers even without a saddle (Genesis)',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowFlyingStaminaRecovery',label:'Flyer Stamina Recovery While Moving',description:'Allow flyers to recover stamina while airborne',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'ForceFlyerExplosives',label:'Force Flyer Explosives',description:'Allow C4, rockets etc. to damage flyers in flight',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowMultipleAttachedC4',label:'Allow Multiple C4 on Dinos',description:'Allow attaching multiple C4 charges to a single dino',type:'boolean',default:false,file:GUS,section:SRV,advanced:true},
    {key:'PvEDinoDecayPeriodMultiplier',label:'PvE Dino Decay Period ×',description:'How long inactive tamed dinos persist before decaying in PvE',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'DisableDinoDecayPvE',label:'Disable Dino Decay (PvE)',description:'Prevent tamed dino decay in PvE',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'AutoDestroyDecayedDinos',label:'Auto-Destroy Decayed Dinos',description:'Automatically delete dinos that reach the decay timer',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'MinimumDinoReuploadInterval',label:'Min Dino Re-upload Interval (sec)',description:'Minimum time before a downloaded dino can be re-uploaded. 0 = no limit',type:'number',default:0,min:0,max:86400,step:60,file:GUS,section:SRV,advanced:true},
    {key:'bUseTameLimitForStructuresOnly',label:'Tame Limit for Structures Only',description:'Apply tame limit only to platform-structure dinos',type:'boolean',default:false,file:GME,section:SGM,advanced:true},
    {key:'NPCNetworkStasisRangeScalePlayerCountStart',label:'NPC Stasis Range Scale Player Start',description:'Player count at which NPC stasis range starts scaling',type:'number',default:70,min:1,max:200,step:1,file:GUS,section:SRV,advanced:true},
    {key:'NPCNetworkStasisRangeScalePlayerCountEnd',label:'NPC Stasis Range Scale Player End',description:'Player count at which NPC stasis range reaches minimum',type:'number',default:120,min:1,max:400,step:1,file:GUS,section:SRV,advanced:true},
    {key:'NPCNetworkStasisRangeScalePercentEnd',label:'NPC Stasis Range Scale Min %',description:'Minimum stasis range as fraction of normal (0.5 = 50%)',type:'slider',default:0.5,min:0.1,max:1,step:0.05,file:GUS,section:SRV,advanced:true},
    // Per-Level — Tamed Dinos
    {key:'PerLevelStatsMultiplier_DinoTamed[0]',label:'Tamed: Health per Level ×',description:'Health per tamed level point (stat index 0)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed[1]',label:'Tamed: Stamina per Level ×',description:'Stamina per tamed level point (index 1)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed[3]',label:'Tamed: Oxygen per Level ×',description:'Oxygen per tamed level point (index 3)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed[4]',label:'Tamed: Food per Level ×',description:'Food capacity per tamed level point (index 4)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed[7]',label:'Tamed: Weight per Level ×',description:'Weight per tamed level point (index 7)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed[8]',label:'Tamed: Melee per Level ×',description:'Melee damage per tamed level point (index 8)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoTamed_Add[0]',label:'Tamed Add: Health/Level',description:'Flat additive health bonus per tamed level (index 0)',type:'slider',default:0.14,min:0,max:5,step:0.01,file:GME,section:SGM,advanced:true},
    {key:'PerLevelStatsMultiplier_DinoTamed_Add[8]',label:'Tamed Add: Melee/Level',description:'Flat additive melee bonus per tamed level (index 8)',type:'slider',default:0.14,min:0,max:5,step:0.01,file:GME,section:SGM,advanced:true},
    {key:'PerLevelStatsMultiplier_DinoTamed_Affinity[0]',label:'Affinity: Health ×',description:'Health affinity bonus at 100% tame effectiveness (index 0)',type:'slider',default:0.44,min:0,max:5,step:0.01,file:GME,section:SGM,advanced:true},
    {key:'PerLevelStatsMultiplier_DinoTamed_Affinity[8]',label:'Affinity: Melee ×',description:'Melee affinity bonus at 100% tame effectiveness (index 8)',type:'slider',default:0.44,min:0,max:5,step:0.01,file:GME,section:SGM,advanced:true},
    // Per-Level — Wild Dinos
    {key:'PerLevelStatsMultiplier_DinoWild[0]',label:'Wild: Health per Level ×',description:'Health per wild level (index 0)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoWild[1]',label:'Wild: Stamina per Level ×',description:'Stamina per wild level (index 1)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoWild[7]',label:'Wild: Weight per Level ×',description:'Weight per wild level (index 7)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoWild[8]',label:'Wild: Melee per Level ×',description:'Melee per wild level (index 8)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM},
    {key:'PerLevelStatsMultiplier_DinoWild[9]',label:'Wild: Speed per Level ×',description:'Movement speed per wild level (index 9)',type:'slider',default:1,min:0,max:20,step:0.1,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'breeding', label:'Breeding', icon:'🥚',
  color:'from-pink-600 to-rose-900', textColor:'text-pink-300',
  description:'Mating, egg hatching, baby maturation, imprinting and cuddle intervals.',
  settings:[
    {key:'MatingIntervalMultiplier',label:'Mating Interval ×',description:'Cooldown between mating attempts. Lower = remate sooner',type:'slider',default:1,min:0.001,max:10,step:0.001,file:GME,section:SGM},
    {key:'MatingSpeedMultiplier',label:'Mating Speed ×',description:'Speed the mating progress completes',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GME,section:SGM},
    {key:'EggHatchSpeedMultiplier',label:'Egg Hatch Speed ×',description:'Incubation speed. Higher = faster hatching',type:'slider',default:1,min:0.1,max:500,step:1,file:GME,section:SGM},
    {key:'LayEggIntervalMultiplier',label:'Egg Lay Interval ×',description:'Egg laying frequency. Lower = more frequent',type:'slider',default:1,min:0.01,max:10,step:0.05,file:GME,section:SGM},
    {key:'BabyMatureSpeedMultiplier',label:'Baby Mature Speed ×',description:'Baby growth rate. Higher = faster maturation',type:'slider',default:1,min:0.1,max:1000,step:1,file:GME,section:SGM},
    {key:'BabyFoodConsumptionSpeedMultiplier',label:'Baby Food Consumption ×',description:'How fast babies eat. Lower = easier to raise',type:'slider',default:1,min:0.01,max:10,step:0.01,file:GME,section:SGM},
    {key:'BabyImprintingStatScaleMultiplier',label:'Imprint Stat Scale ×',description:'Bonus from imprinting. Higher = bigger stat bonus',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM},
    {key:'BabyImprintAmountMultiplier',label:'Imprint Amount per Cuddle ×',description:'Imprint % gained per cuddle. Higher = fewer cuddles to 100%',type:'slider',default:1,min:0.1,max:100,step:0.1,file:GME,section:SGM},
    {key:'BabyCuddleIntervalMultiplier',label:'Cuddle Interval ×',description:'Time between cuddle requests. Lower = more frequent',type:'slider',default:1,min:0.001,max:10,step:0.001,file:GME,section:SGM},
    {key:'BabyCuddleGracePeriodMultiplier',label:'Cuddle Grace Period ×',description:'How long the cuddle window stays open',type:'slider',default:1,min:0.1,max:100,step:0.1,file:GME,section:SGM},
    {key:'BabyCuddleLoseImprintQualitySpeedMultiplier',label:'Imprint Quality Loss Speed ×',description:'How fast imprint quality drops when cuddle is missed. 0 = no loss',type:'slider',default:1,min:0,max:10,step:0.001,file:GME,section:SGM},
    {key:'AllowAnyoneBabyImprintCuddle',label:'Anyone Can Imprint Cuddle',description:'Any player can cuddle babies, not just the original imprinter',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'DisableImprintDinoBuff',label:'Disable Imprint Stat Buff',description:'Remove the bonus stats from imprinting',type:'boolean',default:false,file:GUS,section:SRV},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'harvesting', label:'Harvesting & Resources', icon:'⛏️',
  color:'from-yellow-600 to-amber-900', textColor:'text-yellow-300',
  description:'Harvest yields, resource health, respawn rates, crops, spoiling, decomposition and stacks.',
  settings:[
    {key:'HarvestAmountMultiplier',label:'Harvest Amount ×',description:'Resources per harvest action. Higher = more per hit',type:'slider',default:1,min:0.1,max:100,step:0.5,file:GUS,section:SRV},
    {key:'HarvestHealthMultiplier',label:'Harvest Node Health ×',description:'HP of trees/rocks/bushes. Higher = more hits needed',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GUS,section:SRV},
    {key:'ResourcesRespawnPeriodMultiplier',label:'Resource Respawn Rate ×',description:'Resource respawn timer. Lower = faster respawn',type:'slider',default:1,min:0.01,max:10,step:0.05,file:GUS,section:SRV},
    {key:'ResourceNoReplenishRadiusPlayers',label:'No-Respawn Radius (Players) ×',description:'Resources won\'t spawn near players within this radius',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM},
    {key:'ResourceNoReplenishRadiusStructures',label:'No-Respawn Radius (Structures) ×',description:'Resources won\'t spawn near structures within this radius',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM},
    {key:'UseOptimizedHarvestingHealth',label:'Optimized Harvesting Health',description:'Use optimized harvesting health calculation for performance',type:'boolean',default:true,file:GUS,section:SRV,advanced:true},
    {key:'ItemStackSizeMultiplier',label:'Item Stack Size ×',description:'Multiplies max stack size of all items',type:'slider',default:1,min:1,max:100,step:1,file:GUS,section:SRV},
    {key:'GlobalSpoilingTimeMultiplier',label:'Global Spoiling Time ×',description:'How long perishables last. Higher = lasts longer',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'ClampItemSpoilingTimes',label:'Clamp Item Spoiling Times',description:'Prevent items from having spoil times extended beyond defaults',type:'boolean',default:false,file:GUS,section:SRV,advanced:true},
    {key:'GlobalItemDecompositionTimeMultiplier',label:'Item Decomposition Time ×',description:'How long dropped items/loot bags persist',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'GlobalCorpseDecompositionTimeMultiplier',label:'Corpse Decomposition Time ×',description:'How long player/creature corpses persist',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'FuelConsumptionIntervalMultiplier',label:'Fuel Consumption Interval ×',description:'Interval between fuel consumption ticks. Higher = fuel lasts longer',type:'slider',default:1,min:0.1,max:20,step:0.1,file:GME,section:SGM},
    {key:'CropGrowthSpeedMultiplier',label:'Crop Growth Speed ×',description:'How fast crops grow in crop plots',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GME,section:SGM},
    {key:'CropDecaySpeedMultiplier',label:'Crop Decay Speed ×',description:'How fast crops decay when not watered',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GME,section:SGM},
    {key:'CraftingSkillBonusMultiplier',label:'Crafting Skill Bonus ×',description:'Bonus applied from the crafting speed stat',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'bAllowCustomRecipes',label:'Allow Custom Recipes',description:'Allow players to create custom food and dye recipes',type:'boolean',default:true,file:GME,section:SGM},
    {key:'CustomRecipeEffectivenessMultiplier',label:'Custom Recipe Effectiveness ×',description:'Multiplier on the effectiveness/quality of custom recipes',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM,advanced:true},
    {key:'CustomRecipeSkillMultiplier',label:'Custom Recipe Skill Multiplier ×',description:'Multiplier on how much crafting skill affects custom recipe quality',type:'slider',default:1,min:0,max:10,step:0.1,file:GME,section:SGM,advanced:true},
    {key:'PoopIntervalMultiplier',label:'Poop Interval ×',description:'Frequency of defecation for players/dinos. Lower = more poop',type:'slider',default:1,min:0.1,max:10,step:0.1,file:GME,section:SGM},
    {key:'GlobalPoweredBatteryDurabilityDecreasePerSecond',label:'Battery Durability Loss/sec',description:'How fast powered batteries lose durability (default 3)',type:'slider',default:3,min:0,max:30,step:0.1,file:GME,section:SGM,advanced:true},
    {key:'LimitNonPlayerDroppedItemsCount',label:'Limit Dropped Items Count',description:'Max dropped items in an area. 0 = unlimited',type:'number',default:0,min:0,max:10000,step:100,file:GME,section:SGM,advanced:true},
    {key:'LimitNonPlayerDroppedItemsRange',label:'Limit Dropped Items Range',description:'Radius for dropped items count limit check',type:'number',default:0,min:0,max:50000,step:500,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'structures', label:'Structures & Building', icon:'🏗️',
  color:'from-cyan-600 to-teal-900', textColor:'text-cyan-300',
  description:'Structure damage, limits, decay timers, pickup windows, platform saddles and cave building.',
  settings:[
    {key:'StructureDamageMultiplier',label:'Structure Damage ×',description:'Damage dealt TO structures. Higher = easier to destroy',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'StructureResistanceMultiplier',label:'Structure Resistance ×',description:'Resistance of structures. Lower = harder to destroy',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'TheMaxStructuresInRange',label:'Max Structures In Range',description:'Max structures per foundation-based area',type:'number',default:10500,min:1000,max:50000,step:500,file:GUS,section:SRV},
    {key:'StructurePreventResourceRadiusMultiplier',label:'Structure Resource Block Radius ×',description:'Distance around structures where resources can\'t spawn',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'PerPlatformMaxStructuresMultiplier',label:'Platform Saddle Structures ×',description:'Max structures on platform saddles multiplier',type:'slider',default:1,min:0.5,max:10,step:0.5,file:GUS,section:SRV},
    {key:'MaxPlatformSaddleStructureLimit',label:'Hard Platform Structure Limit',description:'Absolute hard cap on structures per platform saddle',type:'number',default:50,min:10,max:500,step:10,file:GUS,section:SRV},
    {key:'PlatformSaddleBuildAreaBoundsMultiplier',label:'Platform Build Bounds ×',description:'Expand buildable area on platform saddles',type:'slider',default:1,min:0.5,max:10,step:0.1,file:GUS,section:SRV},
    {key:'PersonalTamedDinosSaddleStructureCost',label:'Personal Saddle Structure Cost',description:'Structure count cost per platform dino toward personal tame limit',type:'number',default:19,min:0,max:200,step:1,file:GUS,section:SRV,advanced:true},
    {key:'AlwaysAllowStructurePickup',label:'Always Allow Structure Pickup',description:'Structures can be picked up at any time',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'StructurePickupTimeAfterPlacement',label:'Structure Pickup Window (sec)',description:'Seconds after placement structures can be picked up',type:'number',default:30,min:0,max:86400,step:10,file:GUS,section:SRV},
    {key:'StructurePickupHoldDuration',label:'Structure Pickup Hold Duration (sec)',description:'Button hold time required to pick up a structure',type:'number',default:0.5,min:0,max:5,step:0.1,file:GUS,section:SRV},
    {key:'StructureDamageRepairCooldown',label:'Structure Repair Cooldown (sec)',description:'Cooldown before a damaged structure can be repaired. 0 = no cooldown',type:'number',default:180,min:0,max:3600,step:10,file:GME,section:SGM},
    {key:'DisableStructureDecayPvE',label:'Disable Structure Decay (PvE)',description:'Prevent decay timers on structures in PvE',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PvEStructureDecayPeriodMultiplier',label:'PvE Structure Decay Period ×',description:'Multiplier on PvE structure decay timer. Higher = slower decay',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'PvEStructureDecayDestructionPeriod',label:'PvE Structure Decay Destruction Period',description:'Time period (days) for PvE structure decay destruction cycle',type:'number',default:1,min:0,max:100,step:1,file:GUS,section:SRV,advanced:true},
    {key:'OnlyAutoDestroyCoreStructures',label:'Only Auto-Destroy Core Structures',description:'Auto-destroy only foundation/pillar structures, not decorative',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AutoDestroyOldStructuresMultiplier',label:'Auto-Destroy Structures ×',description:'Multiplier on auto-destroy timer for unclaimed structures',type:'slider',default:0,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'AutoDestroyStructures',label:'Auto-Destroy Structures (Enable)',description:'Enable automatic destruction of abandoned structures',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'FastDecayInterval',label:'Fast Decay Interval (sec)',description:'Interval for fast decay on disconnected/unpowered structures (seconds)',type:'number',default:43200,min:3600,max:604800,step:3600,file:GME,section:SGM,advanced:true},
    {key:'ForceAllStructureLocking',label:'Force All Structure Locking',description:'All newly placed structures default to locked',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowCaveBuildingPvE',label:'Cave Building (PvE)',description:'Allow building inside caves in PvE',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowCaveBuildingPvP',label:'Cave Building (PvP)',description:'Allow building inside caves in PvP',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'bDisableStructurePlacementCollision',label:'Disable Structure Collision',description:'Allow structures to clip into terrain and each other',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bAllowPlatformSaddleMultiFloors',label:'Platform Saddle Multi-Floors',description:'Allow multiple floor layers on platform saddles',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'OverrideStructurePlatformPrevention',label:'Override Platform Weapon Prevention',description:'Allow turrets and spike walls on platform saddles',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowCrateSpawnsOnTopOfStructures',label:'Supply Drops on Structures',description:'Allow supply crates to land on player structures',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PvEAllowStructuresAtSupplyDrops',label:'Build Near Supply Drops (PvE)',description:'Allow structures to be built near supply drop locations in PvE',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'EnableExtraStructurePreventionVolumes',label:'Extra Structure Prevention Zones',description:'Enable extra no-build zones in resource-rich areas',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'AllowIntegratedSPlusStructures',label:'S+ Integrated Structures',description:'Enable Homestead/S+ integrated structures',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'PvPZoneStructureDamageMultiplier',label:'PvP Cave Zone Damage ×',description:'Damage multiplier to structures in cave PvP zones',type:'slider',default:6,min:1,max:20,step:0.5,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'world', label:'World & Environment', icon:'🌍',
  color:'from-violet-600 to-purple-900', textColor:'text-violet-300',
  description:'Day/night cycle, weather, loot quality, dino wipe interval and world-level settings.',
  settings:[
    {key:'DayCycleSpeedScale',label:'Day/Night Cycle Speed ×',description:'Overall cycle speed. Lower = longer days and nights',type:'slider',default:1,min:0.1,max:10,step:0.05,file:GUS,section:SRV},
    {key:'DayTimeSpeedScale',label:'Daytime Speed ×',description:'Speed of daytime only. Lower = longer days',type:'slider',default:1,min:0.1,max:10,step:0.05,file:GUS,section:SRV},
    {key:'NightTimeSpeedScale',label:'Nighttime Speed ×',description:'Speed of nighttime only. Higher = shorter nights',type:'slider',default:1,min:0.1,max:10,step:0.05,file:GUS,section:SRV},
    {key:'StartTimeOverride',label:'Override Start Time of Day',description:'Set a specific time when the server loads',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'StartTimeHour',label:'Start Time Hour (0–24)',description:'Hour of day on server start when override is enabled',type:'slider',default:0.25,min:0,max:24,step:0.25,file:GUS,section:SRV},
    {key:'DisableWeatherFog',label:'Disable Weather Fog',description:'Remove fog from all weather events',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'SupplyCrateLootQualityMultiplier',label:'Supply Crate Loot Quality ×',description:'Item quality in supply crates',type:'slider',default:1,min:0.1,max:5,step:0.1,file:GUS,section:SRV},
    {key:'FishingLootQualityMultiplier',label:'Fishing Loot Quality ×',description:'Item quality from fishing',type:'slider',default:1,min:0.1,max:5,step:0.1,file:GME,section:SGM},
    {key:'RandomSupplyCratePoints',label:'Random Supply Drop Locations',description:'Randomize supply crate spawn positions',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'bDisableLootCrates',label:'Disable Supply Crate Drops',description:'Remove all supply drop crates from the world',type:'boolean',default:false,file:GME,section:SGM,danger:true},
    {key:'OxygenSwimSpeedStatMultiplier',label:'Oxygen → Swim Speed ×',description:'Swim speed bonus gained per oxygen stat point',type:'slider',default:1,min:0,max:5,step:0.1,file:GUS,section:SRV},
    {key:'bAutoPvETimer',label:'Auto PvE/PvP Timer',description:'Automatically switch between PvP and PvE based on time of day',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bAutoPvEUseSystemTime',label:'Auto PvE Use System Time',description:'Use real-world system time for the Auto PvE timer',type:'boolean',default:true,file:GME,section:SGM},
    {key:'AutoPvEStartTimeSeconds',label:'Auto PvE Start Time (sec from midnight)',description:'Time of day (seconds) to switch from PvP to PvE',type:'number',default:0,min:0,max:86400,step:900,file:GME,section:SGM,advanced:true},
    {key:'AutoPvEStopTimeSeconds',label:'Auto PvE Stop Time (sec from midnight)',description:'Time of day (seconds) to switch from PvE back to PvP',type:'number',default:0,min:0,max:86400,step:900,file:GME,section:SGM,advanced:true},
    {key:'IncreasePvPRespawnIntervalCheckPeriod',label:'PvP Respawn Check Period (sec)',description:'How often PvP respawn penalty is evaluated',type:'number',default:300,min:10,max:3600,step:10,file:GME,section:SGM,advanced:true},
    {key:'IncreasePvPRespawnIntervalMultiplier',label:'PvP Respawn Interval Multiplier',description:'How much the respawn delay increases per death',type:'slider',default:2,min:1,max:10,step:0.5,file:GME,section:SGM,advanced:true},
    {key:'IncreasePvPRespawnIntervalBaseAmount',label:'PvP Respawn Interval Base (sec)',description:'Base respawn penalty in seconds',type:'number',default:60,min:0,max:3600,step:10,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'pvp', label:'PvP & Tribe Combat', icon:'⚔️',
  color:'from-red-600 to-rose-900', textColor:'text-red-300',
  description:'Offline raid protection, tribe settings, turret limits, friendly fire and war mechanics.',
  settings:[
    {key:'PreventOfflinePvP',label:'Offline Raid Protection (ORP)',description:'Protect tribes when all members are offline',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventOfflinePvPInterval',label:'ORP Activation Delay (sec)',description:'Seconds after last member logs out before ORP activates',type:'number',default:900,min:0,max:7200,step:60,file:GUS,section:SRV},
    {key:'PvPStructureDecay',label:'PvP Structure Decay',description:'Enable decay timer on structures in PvP',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PvPDinoDecay',label:'PvP Dino Decay',description:'Enable decay timer on tamed dinos in PvP',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PvPStructureDecayDestructionMultiplier',label:'PvP Structure Decay Destruction ×',description:'Multiplier on PvP structure decay destruction intensity',type:'slider',default:1,min:1,max:20,step:0.5,file:GUS,section:SRV,advanced:true},
    {key:'PreventTribeAlliances',label:'Prevent Tribe Alliances',description:'Disable the tribe alliance system entirely',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'MaxNumberOfPlayersInTribe',label:'Max Tribe Size',description:'Maximum players per tribe. 0 = unlimited',type:'number',default:0,min:0,max:1000,step:1,file:GME,section:SGM},
    {key:'MaxAlliancesPerTribe',label:'Max Alliances per Tribe',description:'Maximum number of alliances a tribe can form',type:'number',default:0,min:0,max:20,step:1,file:GME,section:SGM,advanced:true},
    {key:'MaxTribesPerAlliance',label:'Max Tribes per Alliance',description:'Maximum number of tribes in a single alliance',type:'number',default:0,min:0,max:20,step:1,file:GME,section:SGM,advanced:true},
    {key:'MaxTribeLogs',label:'Max Tribe Log Entries',description:'Maximum entries stored in the tribe log',type:'number',default:100,min:10,max:10000,step:10,file:GME,section:SGM,advanced:true},
    {key:'TribeNameChangeCooldown',label:'Tribe Name Change Cooldown (min)',description:'Minutes before a tribe can rename itself again',type:'number',default:15,min:0,max:10080,step:1,file:GUS,section:SRV},
    {key:'bDisableFriendlyFire',label:'Disable Friendly Fire (PvP)',description:'Tribe members cannot damage each other in PvP',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bPvEDisableFriendlyFire',label:'Disable Friendly Fire (PvE)',description:'Tribe members cannot damage each other in PvE',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bPassiveDefensesDamageRiderlessDinos',label:'Passive Defenses Hit Riderless Dinos',description:'Spike walls etc. damage riderless dinos',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bHardLimitTurretsInRange',label:'Hard Turret Limit In Range',description:'Enforce hard cap on turrets per area',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bIncreasePvPRespawnInterval',label:'PvP Respawn Penalty',description:'Respawn delay increases with death frequency in PvP',type:'boolean',default:false,file:GME,section:SGM},
    {key:'AllowHideDamageSourceFromLogs',label:'Allow Hidden Damage Source',description:'Allow hiding damage source from tribe logs',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'TribeLogDestroyedEnemyStructures',label:'Log Enemy Structure Destruction',description:'Show in tribe log which enemy tribe destroyed structures',type:'boolean',default:true,file:GUS,section:SRV},
    {key:'AllowFlyerCarryPvE',label:'Flyer Carry in PvE',description:'Allow flyers to pick up players/dinos in PvE',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'bPvEAllowTribeWar',label:'PvE Tribe War',description:'Allow tribes to declare mutual war in PvE',type:'boolean',default:true,file:GME,section:SGM},
    {key:'bPvEAllowTribeWarCancel',label:'PvE Tribe War Cancellation',description:'Allow tribes to cancel their war declaration in PvE',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bFlyerPlatformAllowUnalignedDinoBasing',label:'Unaligned Dino Basing on Platforms',description:'Allow non-allied dinos to base on Quetz platforms etc.',type:'boolean',default:false,file:GME,section:SGM},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'transfers', label:'Obelisk & Transfers', icon:'📡',
  color:'from-indigo-600 to-indigo-900', textColor:'text-indigo-300',
  description:'Upload/download restrictions, tribute timers, and dino re-upload intervals.',
  settings:[
    {key:'NoTributeDownloads',label:'Block All Obelisk Downloads',description:'Prevent any downloads from Obelisks/terminals',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventDownloadSurvivors',label:'Block Download Survivors',description:'Prevent downloading player characters',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventDownloadItems',label:'Block Download Items',description:'Prevent downloading items from other servers',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventDownloadDinos',label:'Block Download Dinos',description:'Prevent downloading tamed dinos',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventUploadSurvivors',label:'Block Upload Survivors',description:'Prevent uploading player characters to Obelisks',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventUploadItems',label:'Block Upload Items',description:'Prevent uploading items to Obelisks',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'PreventUploadDinos',label:'Block Upload Dinos',description:'Prevent uploading tamed dinos to Obelisks',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'MaxTributeDinos',label:'Max Tribute Dinos in Obelisk',description:'Max dinos stored at once per obelisk',type:'number',default:20,min:1,max:200,step:1,file:GUS,section:SRV},
    {key:'MaxTributeItems',label:'Max Tribute Items in Obelisk',description:'Max items stored at once per obelisk',type:'number',default:50,min:1,max:500,step:10,file:GUS,section:SRV},
    {key:'TributeItemExpirationSeconds',label:'Tribute Item Expiration (sec)',description:'How long items stay in obelisk before expiring',type:'number',default:86400,min:3600,max:31449600,step:3600,file:GUS,section:SRV},
    {key:'TributeDinoExpirationSeconds',label:'Tribute Dino Expiration (sec)',description:'How long dinos stay in obelisk before expiring',type:'number',default:86400,min:3600,max:31449600,step:3600,file:GUS,section:SRV},
    {key:'TributeCharacterExpirationSeconds',label:'Tribute Character Expiration (sec)',description:'How long player data stays in obelisk before expiring',type:'number',default:86400,min:3600,max:31449600,step:3600,file:GUS,section:SRV},
    {key:'RaidDinoCharacterFoodDrainMultiplier',label:'Raid Dino Food Drain ×',description:'Food drain for raid-tier dinos (Titanosaur etc.)',type:'slider',default:1,min:0,max:10,step:0.1,file:GUS,section:SRV},
    {key:'AllowRaidDinoFeeding',label:'Allow Raid Dino Feeding',description:'Allow players to permanently tame and feed raid-tier dinos',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'CrossARKAllowForeignDinoDownloads',label:'Cross-ARK Foreign Dino Downloads',description:'Allow dinos from other maps to be downloaded onto Aberration etc.',type:'boolean',default:false,file:GUS,section:SRV},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'health', label:'Health, Disease & Death', icon:'🦠',
  color:'from-teal-600 to-teal-900', textColor:'text-teal-300',
  description:'Disease mechanics, corpse locator, respawn, fall damage and death-related settings.',
  settings:[
    {key:'PreventDiseases',label:'Prevent All Diseases',description:'Disable all disease/sickness globally',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'NonPermanentDiseases',label:'Non-Permanent Diseases',description:'Diseases cure on death instead of persisting indefinitely',type:'boolean',default:false,file:GUS,section:SRV},
    {key:'bUseCorpseLocator',label:'Corpse Locator Beam',description:'Green light beam at player death location to find body',type:'boolean',default:false,file:GME,section:SGM},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'dlc', label:'DLC-Specific Settings', icon:'🗺️',
  color:'from-amber-600 to-yellow-900', textColor:'text-amber-300',
  description:'Settings specific to Ragnarok, Aberration, Genesis 1 & 2, Extinction, and other DLC maps.',
  settings:[
    // Ragnarok
    {key:'AllowMultipleTamedUnicorns',label:'[Ragnarok] Multiple Tamed Unicorns',description:'Allow more than one tamed Unicorn per server',type:'boolean',default:false,file:GUS,section:RAG},
    {key:'UnicornSpawnInterval',label:'[Ragnarok] Unicorn Spawn Interval (hrs)',description:'Hours between Unicorn respawns',type:'number',default:24,min:1,max:168,step:1,file:GUS,section:RAG},
    {key:'VolcanoIntensity',label:'[Ragnarok] Volcano Intensity',description:'Ragnarok volcano eruption intensity multiplier',type:'slider',default:1,min:0,max:5,step:0.1,file:GUS,section:RAG},
    {key:'VolcanoInterval',label:'[Ragnarok] Volcano Interval',description:'Time between volcano eruptions on Ragnarok',type:'number',default:0,min:0,max:1000,step:1,file:GUS,section:RAG},
    {key:'EnableVolcano',label:'[Ragnarok] Enable Volcano',description:'Enable the Ragnarok volcano events',type:'boolean',default:true,file:GUS,section:RAG},
    // Genesis
    {key:'bDisableGenesisMissions',label:'[Genesis] Disable Missions',description:'Disable Genesis mission system entirely',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bDisableDefaultMapItemSets',label:'[Genesis 2] Disable Default Tek Suit',description:'Disable the default Genesis 2 Tek Suit spawn for new survivors',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bDisableWorldBuffs',label:'[Genesis 2] Disable World Effects',description:'Disable Genesis 2 biome-specific world buff effects',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bEnableWorldBuffScaling',label:'[Genesis 2] Enable World Buff Scaling',description:'Scale Genesis 2 world effects with player count',type:'boolean',default:false,file:GME,section:SGM},
    {key:'bGenesisUseStructuresPreventionVolumes',label:'[Genesis] Prevent Building in Mission Areas',description:'Prevent building structures in Genesis mission volumes',type:'boolean',default:true,file:GME,section:SGM},
    {key:'bIgnoreStructuresPreventionVolumes',label:'[Genesis] Ignore Structure Prevention Volumes',description:'Allow building in Genesis mission volumes (override)',type:'boolean',default:false,file:GME,section:SGM},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'battle', label:'Battle/Conquest Mode', icon:'🏆',
  color:'from-red-700 to-orange-900', textColor:'text-red-200',
  description:'ARK: Conquest and Battle Royale mode settings (BattleNumOfTribes, TimeToCollapseROD etc.)',
  settings:[
    {key:'BattleNumOfTribesToStartGame',label:'Tribes Required to Start',description:'Number of tribes required to start a Battle Royale/Conquest game',type:'number',default:2,min:2,max:50,step:1,file:GUS,section:SRV},
    {key:'TimeToCollapseROD',label:'ROD Collapse Time',description:'Time until Ring of Death collapses (battle mode)',type:'number',default:100,min:10,max:99999,step:10,file:GUS,section:SRV},
    {key:'BattleAutoStartGameInterval',label:'Battle Auto-Start Interval',description:'Seconds before a battle game auto-starts',type:'number',default:100,min:10,max:3600,step:10,file:GUS,section:SRV},
    {key:'BattleAutoRestartGameInterval',label:'Battle Auto-Restart Interval',description:'Seconds before a battle game auto-restarts after ending',type:'number',default:45,min:10,max:3600,step:5,file:GUS,section:SRV},
    {key:'BattleSuddenDeathInterval',label:'Battle Sudden Death Interval',description:'Time until sudden death begins in battle mode',type:'number',default:300,min:60,max:7200,step:30,file:GUS,section:SRV},
    {key:'WarmupTime',label:'Match Warmup Time (sec)',description:'Warmup period at start of match',type:'number',default:15,min:0,max:300,step:5,file:GME,section:SGM,advanced:true},
    {key:'RoundTime',label:'Round Time (sec)',description:'Duration of a single battle round',type:'number',default:300,min:60,max:7200,step:60,file:GME,section:SGM,advanced:true},
    {key:'TimeBetweenMatches',label:'Time Between Matches (sec)',description:'Downtime between consecutive matches',type:'number',default:15,min:0,max:600,step:5,file:GME,section:SGM,advanced:true},
    {key:'KillScore',label:'Kill Score',description:'Score awarded per kill in battle mode',type:'number',default:2,min:0,max:100,step:1,file:GME,section:SGM,advanced:true},
    {key:'DeathScore',label:'Death Score Penalty',description:'Score deducted per death in battle mode',type:'number',default:-1,min:-100,max:0,step:1,file:GME,section:SGM,advanced:true},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'graphics', label:'Scalability Groups', icon:'🎨',
  color:'from-lime-600 to-green-900', textColor:'text-lime-300',
  description:'Client-side graphics quality presets stored in GameUserSettings.ini [ScalabilityGroups].',
  settings:[
    {key:'sg.ResolutionQuality',label:'Resolution Quality %',description:'Internal render resolution as % of native (75 = performance, 100 = native, 150 = supersampling)',type:'slider',default:100,min:25,max:200,step:5,file:GUS,section:SCAL},
    {key:'sg.ViewDistanceQuality',label:'View Distance Quality',description:'How far terrain and objects render',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.AntiAliasingQuality',label:'Anti-Aliasing Quality',description:'Edge smoothing quality',type:'select',default:'3',options:Q(['Off','Low','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.ShadowQuality',label:'Shadow Quality',description:'Shadow resolution and complexity',type:'select',default:'3',options:Q(['Off','Low','Medium','High']),file:GUS,section:SCAL},
    {key:'sg.PostProcessQuality',label:'Post-Process Quality',description:'Post-processing effects quality (bloom, depth of field etc.)',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.TextureQuality',label:'Texture Quality',description:'Texture resolution quality',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.EffectsQuality',label:'Effects Quality',description:'Particle and visual effects quality',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.TrueSkyQuality',label:'Sky/Atmosphere Quality',description:'TrueSky atmospheric quality',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.GroundClutterQuality',label:'Ground Clutter Quality',description:'Grass, pebbles and foliage clutter quality',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
    {key:'sg.GroundClutterRadius',label:'Ground Clutter Radius',description:'Max distance foliage clutter renders (meters)',type:'number',default:10000,min:1000,max:50000,step:1000,file:GUS,section:SCAL},
    {key:'sg.IBLQuality',label:'IBL (Image-Based Lighting) Quality',description:'IBL lighting quality',type:'select',default:'1',options:[{label:'Low (0)',value:'0'},{label:'High (1)',value:'1'}],file:GUS,section:SCAL},
    {key:'sg.HeightFieldShadowQuality',label:'Height Field Shadow Quality',description:'Terrain-based shadow quality',type:'select',default:'3',options:Q(['Low','Medium','High','Epic']),file:GUS,section:SCAL},
  ]
},

// ══════════════════════════════════════════════════════════════════
{ id:'clientgfx', label:'Client Video & Audio', icon:'🖥️',
  color:'from-purple-600 to-purple-900', textColor:'text-purple-300',
  description:'All per-client video settings, audio volumes, UI, camera and accessibility options.',
  settings:[
    // Resolution & Display
    {key:'ResolutionSizeX',label:'Resolution Width',description:'Horizontal resolution in pixels',type:'number',default:1920,min:640,max:7680,step:1,file:GUS,section:GUSET},
    {key:'ResolutionSizeY',label:'Resolution Height',description:'Vertical resolution in pixels',type:'number',default:1080,min:480,max:4320,step:1,file:GUS,section:GUSET},
    {key:'FullscreenMode',label:'Window Mode',description:'Display mode: 0=Fullscreen, 1=Fullscreen Window, 2=Windowed',type:'select',default:'2',options:[{label:'Fullscreen (0)',value:'0'},{label:'Fullscreen Window (1)',value:'1'},{label:'Windowed (2)',value:'2'}],file:GUS,section:GUSET},
    {key:'bUseDesktopResolutionForFullscreen',label:'Use Desktop Resolution (Fullscreen)',description:'Match desktop resolution in fullscreen mode',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bUseVSync',label:'VSync',description:'Enable vertical synchronization to prevent screen tearing',type:'boolean',default:false,file:GUS,section:GUSET},
    // Audio
    {key:'MasterAudioVolume',label:'Master Volume',description:'Overall game volume (0.0 = mute, 1.0 = max)',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    {key:'MusicAudioVolume',label:'Music Volume',description:'Background music volume',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    {key:'SFXAudioVolume',label:'Sound Effects Volume',description:'Game sound effects volume',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    {key:'VoiceAudioVolume',label:'Voice Chat Volume',description:'Player voice chat volume',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    {key:'CharacterAudioVolume',label:'Character Audio Volume',description:'Character-specific audio volume (footsteps, breathing etc.)',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    // Camera & View
    {key:'FOVMultiplier',label:'FOV Multiplier',description:'Field of view multiplier (1.0 = default ~87°)',type:'slider',default:1,min:0.7,max:1.5,step:0.01,file:GUS,section:GUSET},
    {key:'Gamma1',label:'Gamma — Daytime',description:'Daytime gamma/brightness level',type:'slider',default:2.2,min:1,max:5,step:0.05,file:GUS,section:GUSET},
    {key:'Gamma2',label:'Gamma — Nighttime',description:'Nighttime gamma/brightness level',type:'slider',default:3.0,min:1,max:5,step:0.05,file:GUS,section:GUSET},
    {key:'bFirstPersonRiding',label:'First-Person Riding',description:'Use first-person view while mounted',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bThirdPersonPlayer',label:'Default Third-Person View',description:'Default to third-person camera on spawn',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'CameraShakeScale',label:'Camera Shake Scale',description:'Intensity of camera shake effects. 0 = disabled',type:'slider',default:1,min:0,max:2,step:0.05,file:GUS,section:GUSET},
    {key:'bCameraViewBob',label:'Camera View Bob',description:'Enable camera movement/head bob while walking',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bInvertLookY',label:'Invert Y-Axis Look',description:'Invert vertical mouse/stick look direction',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'LookLeftRightSensitivity',label:'Horizontal Look Sensitivity',description:'Mouse/stick sensitivity on horizontal axis',type:'slider',default:1,min:0.1,max:5,step:0.05,file:GUS,section:GUSET},
    {key:'LookUpDownSensitivity',label:'Vertical Look Sensitivity',description:'Mouse/stick sensitivity on vertical axis',type:'slider',default:1,min:0.1,max:5,step:0.05,file:GUS,section:GUSET},
    // Graphics toggles
    {key:'bFilmGrain',label:'Film Grain',description:'Enable film grain post-process effect',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bMotionBlur',label:'Motion Blur',description:'Enable motion blur post-process effect',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bUseDFAO',label:'Distance Field AO (DFAO)',description:'Enable distance field ambient occlusion',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bUseSSAO',label:'Screen Space AO (SSAO)',description:'Enable screen space ambient occlusion',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bDistanceFieldShadowing',label:'Distance Field Shadowing',description:'Enable distance field based shadows',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'LODScalar',label:'LOD Distance Scalar',description:'Level of detail draw distance scalar. Higher = better quality at range',type:'slider',default:1,min:0.1,max:3,step:0.1,file:GUS,section:GUSET},
    {key:'GroundClutterDensity',label:'Ground Clutter Density',description:'Density of grass/rock/foliage ground clutter (0–1)',type:'slider',default:1,min:0,max:1,step:0.05,file:GUS,section:GUSET},
    {key:'HighQualityMaterials',label:'High Quality Materials',description:'Enable high quality material shaders',type:'boolean',default:true,file:GUS,section:GUSET,advanced:true},
    {key:'HighQualitySurfaces',label:'High Quality Surfaces',description:'Enable high quality surface tessellation',type:'boolean',default:true,file:GUS,section:GUSET,advanced:true},
    {key:'bHighQualityAnisotropicFiltering',label:'High Quality Anisotropic Filtering',description:'Enable maximum anisotropic texture filtering',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bHighQualityLODs',label:'High Quality LODs',description:'Force high quality level-of-detail models',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bDisableBloom',label:'Disable Bloom',description:'Disable bloom glow post-process effect for performance',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bDisableLightShafts',label:'Disable Light Shafts',description:'Disable light shaft/god ray effects for performance',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bLowQualityVFX',label:'Low Quality VFX',description:'Use low quality particle/visual effects for performance',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bEnableColorGrading',label:'Enable Color Grading',description:'Enable post-process color grading/LUT',type:'boolean',default:true,file:GUS,section:GUSET,advanced:true},
    {key:'bUseLowQualityLevelStreaming',label:'Low Quality Level Streaming',description:'Use lower quality streaming for world chunks',type:'boolean',default:true,file:GUS,section:GUSET,advanced:true},
    {key:'bExtraLevelStreamingDistance',label:'Extra Level Streaming Distance',description:'Stream extra world level sections for better transitions',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bForceDisableSuperDetailMode',label:'Force Disable Super Detail Mode',description:'Force disable super-detail rendering mode',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    // UI
    {key:'UIScaling',label:'UI Scale',description:'Scale of the HUD and inventory UI',type:'slider',default:1,min:0.5,max:2,step:0.05,file:GUS,section:GUSET},
    {key:'UIQuickbarScaling',label:'Quick Bar Scale',description:'Scale of the bottom action bar',type:'slider',default:0.65,min:0.3,max:2,step:0.05,file:GUS,section:GUSET},
    {key:'bShowStatusNotificationMessages',label:'Status Notification Messages',description:'Show buff/debuff status notification messages',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bShowChatBox',label:'Show Chat Box',description:'Display the in-game chat window',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bFloatingNames',label:'Show Floating Player Names',description:'Show names floating above other players',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bChatBubbles',label:'Chat Speech Bubbles',description:'Show speech bubbles for nearby text chat',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bChatShowSteamName',label:'Show Steam Name in Chat',description:'Display Steam name alongside tribe name in chat',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bChatShowTribeName',label:'Show Tribe Name in Chat',description:'Display tribe name next to player name in chat',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bReverseTribeLogOrder',label:'Reverse Tribe Log Order',description:'Show newest tribe log entries at top instead of bottom',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bHideServerInfo',label:'Hide Server Info',description:'Hide server information from the HUD',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bJoinNotifications',label:'Show Join Notifications',description:'Show notification when players join the server',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bCraftablesShowAllItems',label:'Craftables Show All Items',description:'Show all craftable items even if unavailable',type:'boolean',default:true,file:GUS,section:GUSET,advanced:true},
    {key:'HideItemTextOverlay',label:'Hide Item Text Overlay',description:'Hide floating text labels on ground items',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bQuickToggleItemNames',label:'Quick Toggle Item Names',description:'Allow quickly toggling item name display',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bEnableInventoryItemTooltips',label:'Inventory Item Tooltips',description:'Show detailed tooltips on inventory items',type:'boolean',default:true,file:GUS,section:GUSET},
    {key:'bNoTooltipDelay',label:'No Tooltip Delay',description:'Show tooltips instantly without hover delay',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bInventoryHideUnlearnedEngrams',label:'Hide Unlearned Engrams',description:'Hide engrams you haven\'t learned from inventory',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    // Gameplay/accessibility
    {key:'bTemperatureF',label:'Temperature in Fahrenheit',description:'Show temperature in °F instead of °C',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bDisableTorporEffect',label:'Disable Torpor Blur Effect',description:'Remove blur screen effect when being knocked out',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bNoBloodEffects',label:'No Blood Effects',description:'Remove blood splatter visual effects',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bDisableMeleeCameraSwingAnims',label:'Disable Melee Camera Swing Anims',description:'Remove camera swinging animations on melee attacks',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bPreventInventoryOpeningSounds',label:'Prevent Inventory Opening Sounds',description:'Disable inventory open/close sound effects',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bPreventItemCraftingSounds',label:'Prevent Crafting Sounds',description:'Disable item crafting sound effects',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bPreventHitMarkers',label:'Prevent Hit Markers (Client)',description:'Disable hit markers on this client regardless of server setting',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bPreventCrosshair',label:'Prevent Crosshair (Client)',description:'Disable crosshair on this client',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'bPreventColorizedItemNames',label:'Prevent Colorized Item Names',description:'Show all item names in default white instead of quality colors',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bSuppressAdminIcon',label:'Suppress Admin Icon',description:'Hide the admin star icon next to your name',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'bToggleToTalk',label:'Toggle to Talk',description:'Toggle voice chat on/off instead of push-to-talk',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'GraphicsQuality',label:'Overall Graphics Quality',description:'0=Low, 1=Medium, 2=High, 3=Ultra — general preset',type:'select',default:'2',options:Q(['Low','Medium','High','Ultra']),file:GUS,section:GUSET},
    {key:'ActiveLingeringWorldTiles',label:'Active Lingering World Tiles',description:'Number of world tiles to keep active while loading',type:'number',default:10,min:1,max:50,step:1,file:GUS,section:GUSET,advanced:true},
    {key:'ClientNetQuality',label:'Client Net Quality',description:'Network packet quality: 1=Low, 2=Medium, 3=High',type:'select',default:'3',options:[{label:'Low (1)',value:'1'},{label:'Medium (2)',value:'2'},{label:'High (3)',value:'3'}],file:GUS,section:GUSET,advanced:true},
    {key:'ShowExplorerNoteSubtitles',label:'Explorer Note Subtitles',description:'Show subtitle text during explorer note audio playback',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'DisableMenuMusic',label:'Disable Menu Music',description:'Disable music on the main menu',type:'boolean',default:false,file:GUS,section:GUSET},
    {key:'DOFSettingInterpTime',label:'Depth of Field Interp Time',description:'Transition time for depth of field focus changes',type:'slider',default:0,min:0,max:2,step:0.05,file:GUS,section:GUSET,advanced:true},
    {key:'bUseSimpleDistanceMovement',label:'Simple Distance Movement',description:'Use simplified movement calculation at distance for performance',type:'boolean',default:false,file:GUS,section:GUSET,advanced:true},
    {key:'EmoteKeyBind1',label:'Emote Keybind Slot 1',description:'Emote index bound to slot 1',type:'number',default:0,min:0,max:100,step:1,file:GUS,section:GUSET,advanced:true},
    {key:'EmoteKeyBind2',label:'Emote Keybind Slot 2',description:'Emote index bound to slot 2',type:'number',default:0,min:0,max:100,step:1,file:GUS,section:GUSET,advanced:true},
  ]
},
];

// ─── INI Generation ──────────────────────────────────────────────────────────

export type ValuesMap = Record<string, string | number | boolean>;

export function buildDefaults(): ValuesMap {
  const d: ValuesMap = {};
  for (const cat of CATEGORIES) for (const s of cat.settings) d[s.key] = s.default;
  return d;
}

export function generateINI(values: ValuesMap, fileType: 'GameUserSettings' | 'Game'): string {
  const sections: Record<string, Array<[string, string]>> = {};

  for (const cat of CATEGORIES) {
    for (const s of cat.settings) {
      if (s.file !== fileType) continue;
      const val = values[s.key] !== undefined ? values[s.key] : s.default;
      let strVal: string;
      if (s.type === 'boolean') strVal = val ? 'True' : 'False';
      else strVal = String(val);

      // Skip empty strings that are defaults
      if (s.type === 'string' && strVal === '' && s.default === '') continue;

      if (!sections[s.section]) sections[s.section] = [];
      if (!sections[s.section].find(e => e[0] === s.key)) {
        sections[s.section].push([s.key, strVal]);
      }
    }
  }

  let out = '';
  for (const [section, pairs] of Object.entries(sections)) {
    if (!pairs.length) continue;
    out += `[${section}]\n`;
    for (const [k, v] of pairs) out += `${k}=${v}\n`;
    out += '\n';
  }
  return out.trim();
}
