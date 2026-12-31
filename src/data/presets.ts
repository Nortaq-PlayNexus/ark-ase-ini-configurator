import { ValuesMap } from './settingsData';

export interface Preset {
  label: string;
  desc: string;
  emoji: string;
  values: Partial<ValuesMap>;
  engramPoints?: number[];
}

export const PRESETS: Record<string, Preset> = {
  singleplayer: {
    label: 'Singleplayer Boosted',
    desc: 'Balanced SP experience — 5× taming, 2× XP/harvest, fast breeding, full QoL',
    emoji: '🎮',
    values: {
      TamingSpeedMultiplier: 5, XPMultiplier: 2, HarvestAmountMultiplier: 2,
      DifficultyOffset: 1, OverrideOfficialDifficulty: 5,
      BabyMatureSpeedMultiplier: 20, BabyCuddleIntervalMultiplier: 0.015,
      EggHatchSpeedMultiplier: 10, MatingIntervalMultiplier: 0.01,
      BabyCuddleGracePeriodMultiplier: 10, BabyImprintAmountMultiplier: 2,
      BabyFoodConsumptionSpeedMultiplier: 0.25,
      ResourcesRespawnPeriodMultiplier: 0.25, ItemStackSizeMultiplier: 5,
      AllowThirdPersonPlayer: true, bUseSingleplayerSettings: false,
      bUseCorpseLocator: true, bAllowUnlimitedRespecs: true,
      ShowFloatingDamageText: true, ShowMapPlayerLocation: true,
      AllowFlyerCarryPvE: true, bAllowCustomRecipes: true,
      bAllowSpeedLeveling: true, bAllowFlyerSpeedLeveling: true,
      ServerCrosshair: true, DisableDinoDecayPvE: true,
      DisableStructureDecayPvE: true, GlobalSpoilingTimeMultiplier: 2,
      PlayerCharacterFoodDrainMultiplier: 0.5, PlayerCharacterWaterDrainMultiplier: 0.5,
    }
  },
  pvpserver: {
    label: 'PvP Server (Competitive)',
    desc: 'Competitive PvP with ORP, 3× taming, balanced rates, turret limits',
    emoji: '⚔️',
    values: {
      ServerPVE: false, TamingSpeedMultiplier: 3, XPMultiplier: 1.5,
      HarvestAmountMultiplier: 2, DifficultyOffset: 1, OverrideOfficialDifficulty: 5,
      BabyMatureSpeedMultiplier: 36, BabyCuddleIntervalMultiplier: 0.015,
      EggHatchSpeedMultiplier: 10, MatingIntervalMultiplier: 0.1,
      PreventOfflinePvP: true, PreventOfflinePvPInterval: 600,
      PvPStructureDecay: true, PvPDinoDecay: true,
      ShowFloatingDamageText: true, ForceAllStructureLocking: true,
      ServerCrosshair: true, bHardLimitTurretsInRange: true,
      MaxTamedDinos: 3000, AllowHitMarkers: true,
      ItemStackSizeMultiplier: 2, TribeLogDestroyedEnemyStructures: true,
    }
  },
  pveserver: {
    label: 'PvE Server (Friendly)',
    desc: 'Friendly community PvE — no decay, QoL improvements, tribe wars optional',
    emoji: '🌱',
    values: {
      ServerPVE: true, TamingSpeedMultiplier: 3, XPMultiplier: 2,
      HarvestAmountMultiplier: 2, DifficultyOffset: 1, OverrideOfficialDifficulty: 5,
      BabyMatureSpeedMultiplier: 20, EggHatchSpeedMultiplier: 10,
      MatingIntervalMultiplier: 0.1, BabyImprintAmountMultiplier: 2,
      DisableStructureDecayPvE: true, DisableDinoDecayPvE: true,
      AllowCaveBuildingPvE: true, AllowFlyerCarryPvE: true,
      AllowAnyoneBabyImprintCuddle: true, bPvEAllowTribeWar: true,
      bUseCorpseLocator: true, ShowFloatingDamageText: true,
      bAllowUnlimitedRespecs: true, ItemStackSizeMultiplier: 5,
      GlobalSpoilingTimeMultiplier: 3, AllowCrateSpawnsOnTopOfStructures: true,
    }
  },
  hardcore: {
    label: 'Hardcore Survival',
    desc: 'True challenge — permadeath, low rates, faster drain, vanilla difficulty',
    emoji: '💀',
    values: {
      ServerHardcore: true, TamingSpeedMultiplier: 0.5, XPMultiplier: 0.5,
      HarvestAmountMultiplier: 0.75, DifficultyOffset: 1, OverrideOfficialDifficulty: 6,
      PlayerCharacterFoodDrainMultiplier: 1.5, PlayerCharacterWaterDrainMultiplier: 1.5,
      PlayerCharacterStaminaDrainMultiplier: 1.25,
      DinoCharacterFoodDrainMultiplier: 1.25, ResourcesRespawnPeriodMultiplier: 2,
      PreventDiseases: false, bAllowUnlimitedRespecs: false, ItemStackSizeMultiplier: 1,
      BabyMatureSpeedMultiplier: 0.5,
    }
  },
  raidserver: {
    label: 'Raid / Mega-Tribe Server',
    desc: '10× taming, high rates, 500 tribe max, boosted structures and dinos',
    emoji: '🔥',
    values: {
      TamingSpeedMultiplier: 10, XPMultiplier: 5, HarvestAmountMultiplier: 5,
      DifficultyOffset: 1, OverrideOfficialDifficulty: 8,
      BabyMatureSpeedMultiplier: 100, EggHatchSpeedMultiplier: 50,
      MatingIntervalMultiplier: 0.001, BabyImprintAmountMultiplier: 10,
      BabyCuddleIntervalMultiplier: 0.001, ItemStackSizeMultiplier: 10,
      MaxTamedDinos: 10000, MaxNumberOfPlayersInTribe: 100,
      TheMaxStructuresInRange: 25000, OverrideStructurePlatformPrevention: true,
      bAllowPlatformSaddleMultiFloors: true, MaxPlatformSaddleStructureLimit: 300,
      PreventOfflinePvP: true, bHardLimitTurretsInRange: false,
    }
  },
  rp: {
    label: 'Roleplay / Immersive',
    desc: 'Slow, immersive RP experience — realistic hunger/thirst, slow day cycle',
    emoji: '🧙',
    values: {
      ServerPVE: true, TamingSpeedMultiplier: 1, XPMultiplier: 0.75,
      HarvestAmountMultiplier: 0.75, DayCycleSpeedScale: 0.5,
      DayTimeSpeedScale: 0.7, NightTimeSpeedScale: 1.5,
      PlayerCharacterFoodDrainMultiplier: 1.5, PlayerCharacterWaterDrainMultiplier: 1.5,
      GlobalSpoilingTimeMultiplier: 0.5, ItemStackSizeMultiplier: 1,
      bAllowCustomRecipes: true, ServerCrosshair: false, ServerForceNoHUD: true,
      ProximityChat: true,
    }
  },
  maxperformance: {
    label: 'Max PC Performance',
    desc: 'Lowest graphics settings for maximum FPS on weak hardware',
    emoji: '🚀',
    values: {
      'sg.ResolutionQuality': 75, 'sg.ViewDistanceQuality': '0',
      'sg.AntiAliasingQuality': '0', 'sg.ShadowQuality': '0',
      'sg.PostProcessQuality': '0', 'sg.TextureQuality': '1',
      'sg.EffectsQuality': '0', 'sg.TrueSkyQuality': '0',
      'sg.GroundClutterQuality': '0', 'sg.GroundClutterRadius': 2000,
      'sg.IBLQuality': '0', 'sg.HeightFieldShadowQuality': '0',
      bMotionBlur: false, bFilmGrain: false, bUseSSAO: false, bUseDFAO: false,
    }
  },
  maxquality: {
    label: 'Max Visual Quality',
    desc: 'All graphics at maximum for the best visual experience',
    emoji: '💎',
    values: {
      'sg.ResolutionQuality': 100, 'sg.ViewDistanceQuality': '3',
      'sg.AntiAliasingQuality': '3', 'sg.ShadowQuality': '3',
      'sg.PostProcessQuality': '3', 'sg.TextureQuality': '3',
      'sg.EffectsQuality': '3', 'sg.TrueSkyQuality': '3',
      'sg.GroundClutterQuality': '3', 'sg.GroundClutterRadius': 10000,
      'sg.IBLQuality': '1', 'sg.HeightFieldShadowQuality': '3',
      bMotionBlur: true, bFilmGrain: false, bUseSSAO: true, bUseDFAO: true,
    }
  },
  engramheavy: {
    label: 'All Engrams Unlocked',
    desc: 'Massive engram point per level so players can unlock everything',
    emoji: '📖',
    values: { bAutoUnlockAllEngrams: true },
    engramPoints: Array(180).fill(1000),
  },
  clusterfriendly: {
    label: 'Cluster-Friendly',
    desc: 'Open transfers between servers — no download restrictions',
    emoji: '🌐',
    values: {
      NoTributeDownloads: false, PreventDownloadSurvivors: false,
      PreventDownloadItems: false, PreventDownloadDinos: false,
      PreventUploadSurvivors: false, PreventUploadItems: false,
      PreventUploadDinos: false,
    }
  },
};
