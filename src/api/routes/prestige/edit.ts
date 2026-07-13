import Route from "../../../types/route";
import create from "./create";
import prestigeConfig from "../../../database/schemas/prestigeConfig";

export default {
  path: "/prestige/edit/:prestige",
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
  execute: async (_, req, res) => {
    const { prestige } = req.params;

    const update = await prestigeConfig.updateOne(
      {
        prestige: parseInt(prestige),
      },
      req.body,
    );

    if (update.matchedCount == 0)
      return res.json({
        error: `Prestige ${prestige} doesn't exist`,
      });

    res.json({
      success: `updated prestige ${prestige}`,
    });
  },
} satisfies Route;
