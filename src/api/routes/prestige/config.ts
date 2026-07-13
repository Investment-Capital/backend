import prestigeConfig from "../../../database/schemas/prestigeConfig";
import Route from "../../../types/route";

export default {
  path: "/prestige/config",
  method: "get",
  execute: async (__, _, res) => res.json(await prestigeConfig.find()),
} satisfies Route;
