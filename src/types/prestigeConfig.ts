import Upgrade from "./upgrade";

type PrestigeConfig = {
  prestige: number;
  cashRequirement: number;
  rewards: {
    upgrades: Map<string, Omit<Upgrade, "type">>;
    xp: number;
  };
};

export default PrestigeConfig;
