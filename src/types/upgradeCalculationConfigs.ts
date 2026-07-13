import LevelConfig from "./levelConfig";
import PrestigeConfig from "./prestigeConfig";
import ShopConfig from "./shopConfig";

type UpgradeCalculationConfigs = {
  levelConfigs: LevelConfig[];
  shopConfigs: ShopConfig[];
  prestigeConfigs: PrestigeConfig[];
};

export default UpgradeCalculationConfigs;
