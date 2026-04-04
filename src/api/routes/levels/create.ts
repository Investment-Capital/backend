import z from "zod";
import Route from "../../../types/route";
import levelConfig from "../../../database/schemas/levelConfig";
import upgradeConfig from "../../../config/upgradeConfig";

export default {
  path: "/levels/create",
  method: "post",
  authorized: true,
  admin: true,
  schema: {
    xpRequired: z.number().gte(0),
    rewards: z.object({
      cash: z.number().gte(0).optional(),
      stocks: z.record(z.string(), z.number().gt(0)).optional(),
      upgrades: z
        .object(
          Object.fromEntries(
            Object.entries(upgradeConfig).map(([name, config]) => [
              name,
              z.object({
                effect: z.enum(config.allowedEffects),
                amount: z.number().gt(0),
              }),
            ]),
          ),
        )
        .strict()
        .partial()
        .optional(),
    }),
  },
  execute: async (_, req, res, __, { levelConfigs }) => {
    const highestLevel = levelConfigs.length;

    await new levelConfig({
      level: highestLevel + 1,
      ...req.body,
    }).save();

    res.json({
      success: `Added level ${highestLevel + 1}`,
    });
  },
} satisfies Route;
