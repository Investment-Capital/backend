import levelConfig from "../../../database/schemas/levelConfig";
import Route from "../../../types/route";

export default {
  path: "/levels/config",
  method: "get",
  execute: async (__, _, res) => res.json(await levelConfig.find()),
} satisfies Route;
