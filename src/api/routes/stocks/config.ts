import stockConfig from "../../../database/schemas/stockConfig";
import Route from "../../../types/route";

export default {
  path: "/stocks/config",
  method: "get",
  execute: async (__, _, res) => res.json(await stockConfig.find()),
} satisfies Route;
