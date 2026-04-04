import upgradeConfig from "../../../config/upgradeConfig";

import Route from "../../../types/route";

export default {
  path: "/upgrades/config",
  method: "get",
  execute: async (__, _, res) => res.json(upgradeConfig),
} satisfies Route;
