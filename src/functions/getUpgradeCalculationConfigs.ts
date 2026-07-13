import levelConfig from "../database/schemas/levelConfig";
import prestigeConfig from "../database/schemas/prestigeConfig";
import shopConfig from "../database/schemas/shopConfig";
import UpgradeCalculationConfigs from "../types/upgradeCalculationConfigs";

const getUpgradeCalculationConfigs =
  async (): Promise<UpgradeCalculationConfigs> => {
    const [levelConfigs, shopConfigs, prestigeConfigs] = await Promise.all([
      levelConfig.find(),
      shopConfig.find(),
      prestigeConfig.find(),
    ]);

    return { levelConfigs, shopConfigs, prestigeConfigs };
  };

export default getUpgradeCalculationConfigs;
