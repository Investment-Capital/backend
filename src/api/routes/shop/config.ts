import shopConfig from "../../../database/schemas/shopConfig";
import Route from "../../../types/route";

export default {
  path: "/shop/config",
  method: "get",
  execute: async (__, _, res) => res.json(await shopConfig.find()),
} satisfies Route;
