import shopConfig from "../../../database/schemas/shopConfig";
import Route from "../../../types/route";
import create from "./create";

export default {
  path: "/shop/edit/:id",
  method: "post",
  authorized: true,
  admin: true,
  schema: Object.entries(create.schema).reduce(
    (all: Record<string, any>, [key, schema]) => {
      all[key] = schema.optional();
      return all;
    },
    {},
  ),
  execute: async (_, req, res, __, { shopConfigs }) => {
    const { id } = req.params;
    const { name } = req.body;

    if (name) {
      const nameData = shopConfigs.find((config) => config.name == name);
      if (nameData && nameData.id !== id)
        return res.json({
          error:
            "Another shop item has this name already, pick a different name to change to",
        });
    }

    const update = await shopConfig.updateOne({ id }, req.body);
    if (update.matchedCount == 0)
      return res.json({
        error: "No shop item with this ID exists.",
      });

    res.json({ id });
  },
} satisfies Route;
