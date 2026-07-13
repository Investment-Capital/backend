import Upgrade from "./upgrade";

type LevelConfig = {
  level: number;
  xpRequirement: number;
  rewards: {
    cash: number;
    stocks: Map<string, number>;
    upgrades: Map<string, Omit<Upgrade, "type">>;
  };
};

export default LevelConfig;
