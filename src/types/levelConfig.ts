import Upgrade from "./upgrade";

type LevelConfig = {
  level: number;
  xpRequired: number;
  rewards: {
    cash: number;
    stocks: Map<string, number>;
    upgrades: Map<string, Omit<Upgrade, "type">>;
  };
};

export default LevelConfig;
