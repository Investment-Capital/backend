import Upgrade from "./upgrade";

type UpgradeConfig = {
  allowedEffects: Upgrade["effect"][];
  baseValue: number | null;
};

export default UpgradeConfig;
