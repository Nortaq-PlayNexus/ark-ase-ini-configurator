export type SettingType = 'boolean' | 'number' | 'string' | 'select' | 'slider';

export interface SettingOption {
  label: string;
  value: string;
}

export interface Setting {
  key: string;
  label: string;
  description: string;
  type: SettingType;
  default: string | number | boolean;
  min?: number;
  max?: number;
  step?: number;
  options?: SettingOption[];
  file: 'GameUserSettings' | 'Game';
  section: string;
  tag?: string[];
}

export interface SettingCategory {
  id: string;
  label: string;
  icon: string;
  color: string;
  settings: Setting[];
}

export const CATEGORIES: SettingCategory[] = [
  {
    id: 'general',
    label: 'General / Server',
    icon: '⚙️',
    color: 'from-slate-600 to-slate-800',
    settings: [
      { key: 'SessionName', label: 'Session Name', description: 'Name displayed in server browser', type: 'string', default: 'My ARK Server', file: 'GameUserSettings', section: 'SessionSettings' },
      { key: 'MaxPlayers', label: 'Max Players', description: 'Maximum simultaneous players allowed', type: 'number', default: 70, min: 1, max: 200, step: 1, file: 'GameUserSettings', section: '/Script/Engine.GameSession' },
      { key: 'ServerPassword', label: 'Server Password', description: 'Password required to join (leave blank for public)', type: 'string', default: '', file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ServerAdminPassword', label: 'Admin Password', description: 'Password for admin commands (keep private!)', type: 'string', default: '', file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ServerPVE', label: 'PvE Mode', description: 'Enable Player vs Environment (players cannot harm each other)', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ServerHardcore', label: 'Hardcore Mode', description: 'On death, character is deleted (permadeath)', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ServerCrosshair', label: 'Show Crosshair', description: 'Enable the crosshair for all players', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ServerForceNoHUD', label: 'Force No HUD', description: 'Disable floating player name tags', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'GlobalVoiceChat', label: 'Global Voice Chat', description: 'All players can hear voice chat globally', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ProximityChat', label: 'Proximity Chat', description: 'Text chat only visible to nearby players', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ShowMapPlayerLocation', label: 'Show Player Location on Map', description: 'Show the player icon on their map', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowHitMarkers', label: 'Hit Markers', description: 'Show hit markers for ranged attacks', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ShowFloatingDamageText', label: 'Floating Damage Text', description: 'Show damage numbers floating above targets', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'EnablePvPGamma', label: 'PvP Gamma Control', description: 'Allow gamma adjustments in PvP', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AutoSavePeriodMinutes', label: 'Auto Save Interval (min)', description: 'How often the world auto-saves in minutes', type: 'number', default: 15, min: 1, max: 120, step: 1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'KickIdlePlayersPeriod', label: 'Kick Idle Players (sec)', description: 'Seconds before idle players are kicked (0 = disable)', type: 'number', default: 3600, min: 0, max: 86400, step: 60, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AdminLogging', label: 'Admin Logging', description: 'Log admin commands to tribe log', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowAnyoneBabyImprintCuddle', label: 'Anyone Can Imprint', description: 'Allow any player to imprint baby dinos (not just the imprinter)', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bUseSingleplayerSettings', label: 'Use Singleplayer Settings', description: 'Apply default singleplayer stat boosts automatically', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'RCONEnabled', label: 'Enable RCON', description: 'Enable Remote Console access', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'RCONPort', label: 'RCON Port', description: 'Port for RCON connections', type: 'number', default: 27020, min: 1024, max: 65535, step: 1, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'difficulty',
    label: 'Difficulty & XP',
    icon: '🎯',
    color: 'from-orange-500 to-red-700',
    settings: [
      { key: 'DifficultyOffset', label: 'Difficulty Offset', description: 'Controls creature level distribution (0-1, use 1.0 for max wild levels with OverrideOfficialDifficulty)', type: 'slider', default: 1.0, min: 0, max: 1, step: 0.01, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'OverrideOfficialDifficulty', label: 'Max Wild Dino Level Override', description: 'Overrides max wild dino level (5.0 = 150 max, 6.0 = 180 max, 10.0 = 300 max)', type: 'slider', default: 5.0, min: 1.0, max: 15.0, step: 0.5, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'XPMultiplier', label: 'XP Multiplier', description: 'Global XP multiplier for all players', type: 'slider', default: 1.0, min: 0.1, max: 50, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'KillXPMultiplier', label: 'Kill XP Multiplier', description: 'XP gained from killing creatures', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'HarvestXPMultiplier', label: 'Harvest XP Multiplier', description: 'XP gained from harvesting resources', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'CraftXPMultiplier', label: 'Craft XP Multiplier', description: 'XP gained from crafting items', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'GenericXPMultiplier', label: 'Generic XP Multiplier', description: 'XP gained over time (passive)', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'SpecialXPMultiplier', label: 'Special Event XP Multiplier', description: 'XP from special event actions', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BossKillXPMultiplier', label: 'Boss Kill XP Multiplier', description: 'XP gained from killing bosses', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'AlphaKillXPMultiplier', label: 'Alpha Kill XP Multiplier', description: 'XP gained from killing alpha creatures', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'CaveKillXPMultiplier', label: 'Cave Kill XP Multiplier', description: 'XP gained from killing cave creatures', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'TamedKillXPMultiplier', label: 'Tamed Kill XP Multiplier', description: 'XP gained when tamed creatures kill things', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'WildKillXPMultiplier', label: 'Wild Kill XP Multiplier', description: 'XP gained from killing wild creatures', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ExplorerNoteXPMultiplier', label: 'Explorer Note XP Multiplier', description: 'XP gained from finding explorer notes', type: 'slider', default: 1.0, min: 0, max: 50, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'OverrideMaxExperiencePointsPlayer', label: 'Max Player XP Override', description: 'Override max XP cap for players (0 = use default)', type: 'number', default: 0, min: 0, max: 100000000, step: 1000, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'OverrideMaxExperiencePointsDino', label: 'Max Dino XP Override', description: 'Override max XP cap for tamed dinos (0 = use default)', type: 'number', default: 0, min: 0, max: 100000000, step: 1000, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bAllowUnlimitedRespecs', label: 'Unlimited Respecs', description: 'Remove the 24-hour cooldown on Mindwipe Tonic', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
    ]
  },
  {
    id: 'player',
    label: 'Player Stats',
    icon: '🧍',
    color: 'from-blue-500 to-blue-800',
    settings: [
      { key: 'PlayerCharacterWaterDrainMultiplier', label: 'Water Drain Multiplier', description: 'How fast player loses water (thirst). Lower = slower drain', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerCharacterFoodDrainMultiplier', label: 'Food Drain Multiplier', description: 'How fast player loses food (hunger). Lower = slower drain', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerCharacterStaminaDrainMultiplier', label: 'Stamina Drain Multiplier', description: 'How fast player loses stamina. Lower = slower drain', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerCharacterHealthRecoveryMultiplier', label: 'Health Recovery Multiplier', description: 'How fast player regenerates health. Higher = faster regen', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerDamageMultiplier', label: 'Player Damage Multiplier', description: 'Damage dealt by players. Higher = more damage', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerResistanceMultiplier', label: 'Player Resistance Multiplier', description: 'Damage received by players. Lower = more resistance', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlayerHarvestingDamageMultiplier', label: 'Player Harvesting Damage Multiplier', description: 'How fast players harvest. Higher = faster gathering', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      // Per Level Stats Multipliers - Player
      { key: 'PerLevelStatsMultiplier_Player[0]', label: 'Player Health per Level', description: 'Health gained per player level (index 0)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[1]', label: 'Player Stamina per Level', description: 'Stamina gained per player level (index 1)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[3]', label: 'Player Oxygen per Level', description: 'Oxygen gained per player level (index 3)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[4]', label: 'Player Food per Level', description: 'Food capacity gained per player level (index 4)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[5]', label: 'Player Water per Level', description: 'Water capacity gained per player level (index 5)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[7]', label: 'Player Weight per Level', description: 'Weight capacity gained per player level (index 7)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[8]', label: 'Player Melee Damage per Level', description: 'Melee damage % gained per player level (index 8)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[9]', label: 'Player Movement Speed per Level', description: 'Movement speed % gained per player level (index 9)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[10]', label: 'Player Fortitude per Level', description: 'Fortitude gained per player level (index 10)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_Player[11]', label: 'Player Crafting Speed per Level', description: 'Crafting speed % gained per player level (index 11)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      // Player Base Stats
      { key: 'PlayerBaseStatMultipliers[0]', label: 'Player Base Health', description: 'Multiplier on starting health value', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PlayerBaseStatMultipliers[1]', label: 'Player Base Stamina', description: 'Multiplier on starting stamina value', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PlayerBaseStatMultipliers[7]', label: 'Player Base Weight', description: 'Multiplier on starting weight capacity', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
    ]
  },
  {
    id: 'taming',
    label: 'Taming',
    icon: '🦖',
    color: 'from-green-500 to-emerald-700',
    settings: [
      { key: 'TamingSpeedMultiplier', label: 'Taming Speed Multiplier', description: 'How fast taming progress accumulates. Higher = faster taming', type: 'slider', default: 1.0, min: 0.1, max: 50, step: 0.5, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'MaxTamedDinos', label: 'Max Tamed Dinos', description: 'Maximum tamed dinos allowed on the server/map', type: 'number', default: 5000, min: 100, max: 10000, step: 100, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'TamedDinoDamageMultiplier', label: 'Tamed Dino Damage Multiplier', description: 'Damage dealt by tamed dinos', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'TamedDinoResistanceMultiplier', label: 'Tamed Dino Resistance Multiplier', description: 'Damage received by tamed dinos. Lower = more resistance', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DinoCharacterFoodDrainMultiplier', label: 'Dino Food Drain Multiplier', description: 'How fast dinos consume food. Lower = slower', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DinoCharacterStaminaDrainMultiplier', label: 'Dino Stamina Drain Multiplier', description: 'How fast dinos use stamina. Lower = slower', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DinoCharacterHealthRecoveryMultiplier', label: 'Dino Health Recovery Multiplier', description: 'How fast tamed dinos regenerate health', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'WildDinoCharacterFoodDrainMultiplier', label: 'Wild Dino Food Drain Multiplier', description: 'How fast wild dinos use food (affects knockout taming)', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.05, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'WildDinoTorporDrainMultiplier', label: 'Wild Dino Torpor Drain Multiplier', description: 'How fast torpor drains on unconscious wild dinos. Lower = easier knockout taming', type: 'slider', default: 1.0, min: 0, max: 5, step: 0.05, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PassiveTameIntervalMultiplier', label: 'Passive Tame Interval Multiplier', description: 'How often passive tame creatures ask for food. Lower = more frequent requests', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bDisableDinoTaming', label: 'Disable Taming', description: 'Prevent all dino taming', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bDisableDinoRiding', label: 'Disable Riding', description: 'Prevent players from riding tamed dinos', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      // Per Level Stats Multipliers - Tamed Dinos
      { key: 'PerLevelStatsMultiplier_DinoTamed[0]', label: 'Tamed Dino Health per Level', description: 'Health gained per tamed dino level (index 0)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed[1]', label: 'Tamed Dino Stamina per Level', description: 'Stamina gained per tamed dino level (index 1)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed[3]', label: 'Tamed Dino Oxygen per Level', description: 'Oxygen gained per tamed dino level (index 3)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed[4]', label: 'Tamed Dino Food per Level', description: 'Food capacity gained per tamed dino level (index 4)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed[7]', label: 'Tamed Dino Weight per Level', description: 'Weight capacity gained per tamed dino level (index 7)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed[8]', label: 'Tamed Dino Melee per Level', description: 'Melee damage gained per tamed dino level (index 8)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed_Add[0]', label: 'Tamed Dino Health Add per Level', description: 'Additive health per tamed dino level (index 0)', type: 'slider', default: 0.14, min: 0, max: 5, step: 0.01, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoTamed_Add[8]', label: 'Tamed Dino Melee Add per Level', description: 'Additive melee per tamed dino level (index 8)', type: 'slider', default: 0.14, min: 0, max: 5, step: 0.01, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoWild[0]', label: 'Wild Dino Health per Level', description: 'Health gained per wild dino level (index 0)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'PerLevelStatsMultiplier_DinoWild[8]', label: 'Wild Dino Melee per Level', description: 'Melee damage gained per wild dino level (index 8)', type: 'slider', default: 1.0, min: 0, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
    ]
  },
  {
    id: 'breeding',
    label: 'Breeding',
    icon: '🥚',
    color: 'from-pink-500 to-rose-700',
    settings: [
      { key: 'MatingIntervalMultiplier', label: 'Mating Interval Multiplier', description: 'Time between mating attempts. Lower = more frequent mating (0.01 = near instant reuse)', type: 'slider', default: 1.0, min: 0.001, max: 10, step: 0.001, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'MatingSpeedMultiplier', label: 'Mating Speed Multiplier', description: 'Speed of the mating process itself. Higher = faster', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'EggHatchSpeedMultiplier', label: 'Egg Hatch Speed Multiplier', description: 'Speed eggs hatch. Higher = faster hatching (10 = 10x faster)', type: 'slider', default: 1.0, min: 0.1, max: 100, step: 0.5, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'LayEggIntervalMultiplier', label: 'Lay Egg Interval Multiplier', description: 'Frequency of egg laying. Lower = more eggs laid more often', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyMatureSpeedMultiplier', label: 'Baby Mature Speed Multiplier', description: 'How fast babies grow to adult. Higher = faster maturation', type: 'slider', default: 1.0, min: 0.1, max: 200, step: 1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyFoodConsumptionSpeedMultiplier', label: 'Baby Food Consumption Multiplier', description: 'How fast babies eat food. Lower = babies eat slower (easier to raise)', type: 'slider', default: 1.0, min: 0.01, max: 10, step: 0.01, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyImprintingStatScaleMultiplier', label: 'Imprint Stat Scale Multiplier', description: 'Stat bonus from imprinting. Higher = bigger imprint bonus', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyImprintAmountMultiplier', label: 'Imprint Amount Multiplier', description: 'How much imprint % each cuddle gives. Higher = reach 100% faster', type: 'slider', default: 1.0, min: 0.1, max: 100, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyCuddleIntervalMultiplier', label: 'Cuddle Interval Multiplier', description: 'Time between imprint cuddle requests. Lower = more frequent requests (0.015 = very fast)', type: 'slider', default: 1.0, min: 0.001, max: 10, step: 0.001, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyCuddleGracePeriodMultiplier', label: 'Cuddle Grace Period Multiplier', description: 'How long the cuddle window stays open. Higher = more time to cuddle', type: 'slider', default: 1.0, min: 0.1, max: 100, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'BabyCuddleLoseImprintQualitySpeedMultiplier', label: 'Imprint Quality Loss Speed', description: 'Speed of losing imprint quality if cuddle missed. Lower = less loss', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.001, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'DisableImprintDinoBuff', label: 'Disable Imprint Buff', description: 'Disable the stat bonus from imprinting', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'harvesting',
    label: 'Harvesting & Resources',
    icon: '⛏️',
    color: 'from-yellow-500 to-amber-700',
    settings: [
      { key: 'HarvestAmountMultiplier', label: 'Harvest Amount Multiplier', description: 'Amount of resources collected per harvest action', type: 'slider', default: 1.0, min: 0.1, max: 50, step: 0.5, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'HarvestHealthMultiplier', label: 'Harvest Node Health Multiplier', description: 'Health of harvestable objects (trees, rocks). Higher = more hits needed', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ResourcesRespawnPeriodMultiplier', label: 'Resource Respawn Rate Multiplier', description: 'How fast resources respawn. Lower = faster respawn (0.5 = twice as fast)', type: 'slider', default: 1.0, min: 0.01, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ResourceNoReplenishRadiusPlayers', label: 'No-Respawn Radius (Players)', description: 'Distance around players where resources do not respawn', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ResourceNoReplenishRadiusStructures', label: 'No-Respawn Radius (Structures)', description: 'Distance around structures where resources do not respawn', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ItemStackSizeMultiplier', label: 'Item Stack Size Multiplier', description: 'Multiplies the max stack size of items', type: 'slider', default: 1.0, min: 1, max: 20, step: 0.5, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'GlobalSpoilingTimeMultiplier', label: 'Global Spoiling Time Multiplier', description: 'How long perishable items last. Higher = lasts longer', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'GlobalItemDecompositionTimeMultiplier', label: 'Item Decomposition Time Multiplier', description: 'How long dropped items stay before disappearing', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'GlobalCorpseDecompositionTimeMultiplier', label: 'Corpse Decomposition Time Multiplier', description: 'How long creature/player corpses last', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'FuelConsumptionIntervalMultiplier', label: 'Fuel Consumption Interval Multiplier', description: 'Interval between fuel consumption checks. Higher = fuel lasts longer', type: 'slider', default: 1.0, min: 0.1, max: 20, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'CraftingSkillBonusMultiplier', label: 'Crafting Skill Bonus Multiplier', description: 'Bonus multiplier from crafting skill stat', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bAllowCustomRecipes', label: 'Allow Custom Recipes', description: 'Allow players to create custom food/dye recipes', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
    ]
  },
  {
    id: 'structures',
    label: 'Structures & Building',
    icon: '🏗️',
    color: 'from-cyan-500 to-teal-700',
    settings: [
      { key: 'StructureDamageMultiplier', label: 'Structure Damage Multiplier', description: 'Damage dealt to structures. Higher = structures take more damage', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StructureResistanceMultiplier', label: 'Structure Resistance Multiplier', description: 'Resistance of structures. Lower = structures are harder (more resistant)', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'TheMaxStructuresInRange', label: 'Max Structures In Range', description: 'Maximum structures allowed in a foundation-based area', type: 'number', default: 10500, min: 1000, max: 50000, step: 500, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StructurePreventResourceRadiusMultiplier', label: 'Structure Resource Block Radius', description: 'Radius around structures where resources cannot spawn', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PerPlatformMaxStructuresMultiplier', label: 'Platform Saddle Structure Multiplier', description: 'Max structures on platform saddles multiplier', type: 'slider', default: 1.0, min: 0.5, max: 10, step: 0.5, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PlatformSaddleBuildAreaBoundsMultiplier', label: 'Platform Saddle Build Bounds', description: 'Expands the build area on platform saddles', type: 'slider', default: 1.0, min: 0.5, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AlwaysAllowStructurePickup', label: 'Always Allow Structure Pickup', description: 'Allow picking up structures at any time (not just shortly after placing)', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StructurePickupTimeAfterPlacement', label: 'Structure Pickup Time (sec)', description: 'Seconds after placement that a structure can be picked up', type: 'number', default: 30, min: 0, max: 86400, step: 10, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StructurePickupHoldDuration', label: 'Structure Pickup Hold Duration (sec)', description: 'How long to hold the button to pick up a structure', type: 'number', default: 0.5, min: 0, max: 5, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StructureDamageRepairCooldown', label: 'Structure Repair Cooldown (sec)', description: 'Cooldown before a structure can be repaired after damage. 0 = no cooldown', type: 'number', default: 180, min: 0, max: 3600, step: 10, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'DisableStructureDecayPvE', label: 'Disable Structure Decay (PvE)', description: 'Prevent structures from decaying in PvE mode', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'OnlyAutoDestroyCoreStructures', label: 'Only Auto-Destroy Core Structures', description: 'Auto-destroy only foundation/core structures, not all structures', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AutoDestroyOldStructuresMultiplier', label: 'Auto Destroy Structures Multiplier', description: 'Multiplier for the auto-destroy timer on unclaimed structures', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ForceAllStructureLocking', label: 'Force All Structure Locking', description: 'Force all structures to be locked by default', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowCaveBuildingPvE', label: 'Cave Building (PvE)', description: 'Allow building inside caves in PvE mode', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowCaveBuildingPvP', label: 'Cave Building (PvP)', description: 'Allow building inside caves in PvP mode', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bDisableStructurePlacementCollision', label: 'Disable Structure Collision', description: 'Allow structures to clip into terrain for flexible building', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bAllowPlatformSaddleMultiFloors', label: 'Platform Saddle Multi-Floors', description: 'Allow multiple floor layers on platform saddles', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'OverrideStructurePlatformPrevention', label: 'Override Platform Weapon Prevention', description: 'Allow turrets and spike walls on platform saddles', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowCrateSpawnsOnTopOfStructures', label: 'Allow Crates on Structures', description: 'Allow supply drops to land on player structures', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'world',
    label: 'World & Environment',
    icon: '🌍',
    color: 'from-violet-500 to-purple-800',
    settings: [
      { key: 'DayCycleSpeedScale', label: 'Day Cycle Speed Scale', description: 'Speed of the day/night cycle. Lower = longer days/nights', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DayTimeSpeedScale', label: 'Daytime Speed Scale', description: 'Speed of daytime specifically. Lower = longer days', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'NightTimeSpeedScale', label: 'Nighttime Speed Scale', description: 'Speed of nighttime specifically. Higher = shorter nights', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.05, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DisableWeatherFog', label: 'Disable Weather Fog', description: 'Remove fog from weather events', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'SupplyCrateLootQualityMultiplier', label: 'Supply Crate Loot Quality', description: 'Quality multiplier for loot in supply crates', type: 'slider', default: 1.0, min: 0.1, max: 5, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'FishingLootQualityMultiplier', label: 'Fishing Loot Quality', description: 'Quality multiplier for fishing loot', type: 'slider', default: 1.0, min: 0.1, max: 5, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'RandomSupplyCratePoints', label: 'Random Supply Crate Locations', description: 'Randomize supply crate spawn locations', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bDisableLootCrates', label: 'Disable Loot Crates', description: 'Remove supply drop crates from spawning', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'DinoCountMultiplier', label: 'Dino Count Multiplier', description: 'Overall wild dino count on the map. Higher = more creatures', type: 'slider', default: 1.0, min: 0, max: 5, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PoopIntervalMultiplier', label: 'Poop Interval Multiplier', description: 'How frequently dinos and players can poop. Lower = more poop', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ActiveEvent', label: 'Active Event', description: 'Force a seasonal event (e.g., ARKeology, Summer Bash, Fear Evolved, Winter Wonderland)', type: 'select', default: '', options: [
        { label: 'None (default)', value: '' },
        { label: 'ARKeology', value: 'ARKaeology' },
        { label: 'Birthday', value: 'Birthday' },
        { label: 'Christmas (Winter Wonderland)', value: 'Winter' },
        { label: 'Easter (Eggcellent Adventure)', value: 'Easter' },
        { label: 'Fear Evolved (Halloween)', value: 'FearEvolved' },
        { label: 'Summer Bash', value: 'Summer' },
        { label: 'Turkey Trial', value: 'TurkeyTrial' },
      ], file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'OxygenSwimSpeedStatMultiplier', label: 'Oxygen Swim Speed Multiplier', description: 'Multiplier for swim speed from oxygen stat', type: 'slider', default: 1.0, min: 0, max: 5, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StartTimeOverride', label: 'Override Start Time', description: 'Enable custom server start time of day', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'StartTimeHour', label: 'Start Time Hour', description: 'Hour of day the server starts at (0.0-24.0)', type: 'slider', default: 0.25, min: 0, max: 24, step: 0.25, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'pvp',
    label: 'PvP Settings',
    icon: '⚔️',
    color: 'from-red-500 to-rose-800',
    settings: [
      { key: 'PreventOfflinePvP', label: 'Prevent Offline PvP', description: 'Enable offline raid protection for players', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventOfflinePvPInterval', label: 'Offline PvP Activation Delay (sec)', description: 'Seconds after logging out before protection activates', type: 'number', default: 600, min: 0, max: 7200, step: 60, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PvPStructureDecay', label: 'PvP Structure Decay', description: 'Enable structure decay timer in PvP mode', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PvPDinoDecay', label: 'PvP Dino Decay', description: 'Enable dino decay timer in PvP mode', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventTribeAlliances', label: 'Prevent Tribe Alliances', description: 'Disable tribe alliance system', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'MaxNumberOfPlayersInTribe', label: 'Max Players Per Tribe', description: 'Maximum number of players in a single tribe (0 = unlimited)', type: 'number', default: 0, min: 0, max: 100, step: 1, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bDisableFriendlyFire', label: 'Disable Friendly Fire', description: 'Prevent tribe members from hurting each other', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bPassiveDefensesDamageRiderlessDinos', label: 'Passive Defenses Damage Riderless Dinos', description: 'Spike walls and other passive defenses damage dinos without riders', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bHardLimitTurretsInRange', label: 'Hard Limit Turrets In Range', description: 'Hard cap on turrets per area (official-style)', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bIncreasePvPRespawnInterval', label: 'Increase PvP Respawn Interval', description: 'Add a respawn delay that increases with death frequency (hardcore PvP)', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'AllowHideDamageSourceFromLogs', label: 'Hide Damage Source From Logs', description: 'Allow hiding damage source in tribe logs', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'TribeLogDestroyedEnemyStructures', label: 'Log Enemy Structure Destruction', description: 'Show which enemy tribe destroyed your structures', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowFlyerCarryPvE', label: 'Allow Flyer Carry (PvE)', description: 'Allow flyers to pick up players/dinos in PvE', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bPvEAllowTribeWar', label: 'Allow PvE Tribe War', description: 'Allow tribes to declare war in PvE mode', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bPvEAllowTribeWarCancel', label: 'Allow PvE Tribe War Cancel', description: 'Allow tribes to cancel war declarations in PvE', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
    ]
  },
  {
    id: 'transfer',
    label: 'Transfers & Downloads',
    icon: '📦',
    color: 'from-indigo-500 to-indigo-800',
    settings: [
      { key: 'NoTributeDownloads', label: 'No Tribute Downloads', description: 'Prevent downloading survivors/dinos from the Obelisk', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventDownloadSurvivors', label: 'Prevent Download Survivors', description: 'Block downloading player characters', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventDownloadItems', label: 'Prevent Download Items', description: 'Block downloading items from other servers', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventDownloadDinos', label: 'Prevent Download Dinos', description: 'Block downloading tamed dinos from other servers', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventUploadSurvivors', label: 'Prevent Upload Survivors', description: 'Block uploading player characters to Obelisk', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventUploadItems', label: 'Prevent Upload Items', description: 'Block uploading items to the Obelisk', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventUploadDinos', label: 'Prevent Upload Dinos', description: 'Block uploading tamed dinos to the Obelisk', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'MaxTributeDinos', label: 'Max Tribute Dinos', description: 'Maximum dinos stored in Obelisk (0 = default)', type: 'number', default: 0, min: 0, max: 100, step: 1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'MaxTributeItems', label: 'Max Tribute Items', description: 'Maximum items stored in Obelisk (0 = default)', type: 'number', default: 0, min: 0, max: 500, step: 10, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'RaidDinoCharacterFoodDrainMultiplier', label: 'Raid Dino Food Drain', description: 'How fast raid dinos (Titanosaurus etc.) consume food', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowRaidDinoFeeding', label: 'Allow Raid Dino Feeding', description: 'Allow players to feed raid-tier dinos', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'flyers',
    label: 'Flyers & Dinos',
    icon: '🦅',
    color: 'from-sky-400 to-blue-700',
    settings: [
      { key: 'bAllowSpeedLeveling', label: 'Allow Speed Leveling', description: 'Allow players to level movement speed stat', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bAllowFlyerSpeedLeveling', label: 'Allow Flyer Speed Leveling', description: 'Allow tamed flyers to level movement speed stat', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ForceAllowCaveFlyers', label: 'Force Allow Cave Flyers', description: 'Allow flyers inside caves', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bFlyerPlatformAllowUnalignedDinoBasing', label: 'Allow Unaligned Dino Basing on Platforms', description: 'Allow dinos to stand on platform saddles without alignment restrictions', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'bForceCanRideFliers', label: 'Force Can Ride Fliers', description: 'Allow riding flyers even when ServerPVE is False', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventSpawnAnimations', label: 'Prevent Spawn Animations', description: 'Remove wake-up animation when spawning (better performance)', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PreventDiseases', label: 'Prevent Diseases', description: 'Disable all disease/sickness mechanics', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'NonPermanentDiseases', label: 'Non-Permanent Diseases', description: 'Diseases are cured upon death/respawn', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'PvEDinoDecayPeriodMultiplier', label: 'PvE Dino Decay Period Multiplier', description: 'How long before unclaimed/inactive tamed dinos decay in PvE', type: 'slider', default: 1.0, min: 0, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'DisableDinoDecayPvE', label: 'Disable Dino Decay (PvE)', description: 'Disable tamed dino decay timer in PvE mode', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'engrams',
    label: 'Engrams & Levels',
    icon: '📖',
    color: 'from-fuchsia-500 to-purple-700',
    settings: [
      { key: 'bShowCreativeMode', label: 'Show Creative Mode', description: 'Enable creative mode option for admins', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'OnlyAllowSpecifiedEngrams', label: 'Only Allow Specified Engrams', description: 'Block all engrams except those explicitly listed', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'bUseCorpseLocator', label: 'Corpse Locator', description: 'Show a green beam at death location to find your body', type: 'boolean', default: false, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'ImplantSuicideCD', label: 'Implant Suicide Cooldown (sec)', description: 'Cooldown between using implant suicide', type: 'number', default: 28800, min: 0, max: 86400, step: 600, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'TribeNameChangeCooldown', label: 'Tribe Name Change Cooldown (min)', description: 'Cooldown before a tribe can change its name again', type: 'number', default: 15, min: 0, max: 10080, step: 1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'MaxDifficulty', label: 'Max Difficulty', description: 'Use maximum difficulty for creature levels', type: 'boolean', default: true, file: 'Game', section: '/Script/ShooterGame.ShooterGameMode' },
      { key: 'EnableExtraStructurePreventionVolumes', label: 'Extra Structure Prevention Volumes', description: 'Enable extra zones where building is blocked', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'ListenServerTetherDistanceMultiplier', label: 'Listen Server Tether Distance', description: 'Multiplier for tether distance on listen servers (non-dedicated)', type: 'slider', default: 1.0, min: 0.1, max: 10, step: 0.1, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowCryoFridgeOnSaddle', label: 'Allow Cryo Fridge on Saddle', description: 'Allow cryo fridges to be placed on platform saddles', type: 'boolean', default: false, file: 'GameUserSettings', section: 'ServerSettings' },
      { key: 'AllowThirdPersonPlayer', label: 'Allow Third Person View', description: 'Allow players to switch to third-person camera', type: 'boolean', default: true, file: 'GameUserSettings', section: 'ServerSettings' },
    ]
  },
  {
    id: 'performance',
    label: 'Performance (Engine.ini)',
    icon: '🚀',
    color: 'from-lime-500 to-green-700',
    settings: [
      { key: 'r.ScreenPercentage', label: 'Render Resolution % (r.ScreenPercentage)', description: 'Internal rendering resolution percentage. 100 = native, 75 = less GPU load', type: 'slider', default: 100, min: 25, max: 200, step: 5, file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.VolumetricCloud', label: 'Volumetric Clouds (r.VolumetricCloud)', description: '1 = enabled, 0 = disabled (big performance gain)', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.VolumetricFog', label: 'Volumetric Fog (r.VolumetricFog)', description: '1 = enabled, 0 = disabled for performance boost', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Fog', label: 'Fog (r.Fog)', description: '1 = enabled, 0 = disabled', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.ShadowQuality', label: 'Shadow Quality (r.ShadowQuality)', description: '0=off, 1=low, 2=medium, 3=high, 4=ultra', type: 'select', default: '3', options: [{ label: 'Off (0)', value: '0' }, { label: 'Low (1)', value: '1' }, { label: 'Medium (2)', value: '2' }, { label: 'High (3)', value: '3' }, { label: 'Ultra (4)', value: '4' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Shadow.Virtual.Enable', label: 'Virtual Shadow Maps (r.Shadow.Virtual.Enable)', description: '1 = high quality shadows, 0 = traditional (better performance)', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Lumen.DiffuseIndirect.Allow', label: 'Lumen GI (r.Lumen.DiffuseIndirect.Allow)', description: '1 = Lumen global illumination, 0 = disabled (major performance gain)', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Lumen.Reflections.Allow', label: 'Lumen Reflections (r.Lumen.Reflections.Allow)', description: '1 = Lumen reflections, 0 = disabled', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.DynamicGlobalIlluminationMethod', label: 'GI Method (r.DynamicGlobalIlluminationMethod)', description: '0=none, 1=Lumen, 2=SSGI', type: 'select', default: '1', options: [{ label: 'None (0)', value: '0' }, { label: 'Lumen (1)', value: '1' }, { label: 'SSGI (2)', value: '2' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.SSR.Quality', label: 'Screen Space Reflections (r.SSR.Quality)', description: '0=off, 1-4 quality levels', type: 'select', default: '4', options: [{ label: 'Off (0)', value: '0' }, { label: 'Low (1)', value: '1' }, { label: 'Medium (2)', value: '2' }, { label: 'High (3)', value: '3' }, { label: 'Ultra (4)', value: '4' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.DetailMode', label: 'Detail Mode (r.DetailMode)', description: '0=low, 1=medium, 2=high — controls prop/foliage detail', type: 'select', default: '2', options: [{ label: 'Low (0)', value: '0' }, { label: 'Medium (1)', value: '1' }, { label: 'High (2)', value: '2' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.MaxAnisotropy', label: 'Max Anisotropy (r.MaxAnisotropy)', description: 'Texture anisotropy filtering level (1, 2, 4, 8, 16)', type: 'select', default: '8', options: [{ label: '1x', value: '1' }, { label: '2x', value: '2' }, { label: '4x', value: '4' }, { label: '8x', value: '8' }, { label: '16x', value: '16' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.TemporalAA', label: 'Temporal AA (r.TemporalAA)', description: '1 = enable temporal anti-aliasing', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 't.MaxFPS', label: 'Max FPS (t.MaxFPS)', description: 'Maximum FPS cap. 0 = uncapped', type: 'number', default: 0, min: 0, max: 300, step: 5, file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.vsync', label: 'VSync (r.vsync)', description: '1 = V-Sync enabled, 0 = disabled', type: 'select', default: '0', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Tonemapper.Sharpen', label: 'Sharpening (r.Tonemapper.Sharpen)', description: 'Image sharpening amount (0 = none, 1 = max)', type: 'slider', default: 0, min: 0, max: 3, step: 0.1, file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'wp.Runtime.HLOD', label: 'HLOD (wp.Runtime.HLOD)', description: '1 = hierarchical LOD system enabled', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.Water.SingleLayer', label: 'Water Single Layer (r.Water.SingleLayer)', description: '1 = single-layer water for performance', type: 'select', default: '1', options: [{ label: 'Enabled (1)', value: '1' }, { label: 'Disabled (0)', value: '0' }], file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
      { key: 'r.SetNearClipPlane', label: 'Near Clip Plane (r.SetNearClipPlane)', description: 'Near clip plane distance (10 = default, lower can cause issues)', type: 'number', default: 10, min: 1, max: 100, step: 1, file: 'Game', section: '/Script/Engine.RendererOverrideSettings' },
    ]
  }
];

export type ValuesMap = Record<string, string | number | boolean>;

export function generateINI(values: ValuesMap, categories: SettingCategory[], fileType: 'GameUserSettings' | 'Game'): string {
  const sections: Record<string, Record<string, string>> = {};

  for (const cat of categories) {
    for (const s of cat.settings) {
      if (s.file !== fileType) continue;
      // Skip performance settings (they go into engine.ini separately)
      if (fileType === 'Game' && s.section === '/Script/Engine.RendererOverrideSettings') continue;

      const val = values[s.key] !== undefined ? values[s.key] : s.default;
      let strVal: string;
      if (s.type === 'boolean') {
        strVal = val ? 'True' : 'False';
      } else {
        strVal = String(val);
      }

      if (!sections[s.section]) sections[s.section] = {};
      sections[s.section][s.key] = strVal;
    }
  }

  let out = '';
  for (const [section, kvs] of Object.entries(sections)) {
    if (Object.keys(kvs).length === 0) continue;
    out += `[${section}]\n`;
    for (const [k, v] of Object.entries(kvs)) {
      out += `${k}=${v}\n`;
    }
    out += '\n';
  }
  return out.trim();
}

export function generateEngineINI(values: ValuesMap, categories: SettingCategory[]): string {
  const kvs: Record<string, string> = {};
  for (const cat of categories) {
    for (const s of cat.settings) {
      if (s.section !== '/Script/Engine.RendererOverrideSettings') continue;
      const val = values[s.key] !== undefined ? values[s.key] : s.default;
      kvs[s.key] = String(val);
    }
  }
  if (Object.keys(kvs).length === 0) return '';
  let out = '[/Script/Engine.RendererOverrideSettings]\n';
  for (const [k, v] of Object.entries(kvs)) {
    out += `${k}=${v}\n`;
  }
  return out.trim();
}

// All file path constants live in src/data/paths.ts

// Paths are exported from ./paths.ts = `C:\\Users\\[YOUR_USERNAME]\\AppData\\Local\\Packages\\StudioWildcard.4558480580BB9_1w2mm55455e38\\LocalState\\Saved\\UWPConfig\\UWP`;
export const STEAM_PATH_STEAM = 'Steam: [STEAM]\\steamapps\\common\\ARK\\ShooterGame\\Saved\\Config\\WindowsNoEditor';
export const STEAM_PATH = `[STEAM]\\steamapps\\common\\ARK Survival Ascended\\ShooterGame\\Saved\\Config\\Windows`;
export const SERVER_PATH = `[SERVER_INSTALL]\\ShooterGame\\Saved\\Config\\WindowsServer`;
