import z from "zod";
import Route from "../../../types/route";
import levelConfig from "../../../database/schemas/levelConfig";
import upgradesSchema from "../../schemas/upgrades";

export default {
  path: "/levels/create",
  method: "post",
  authorized: true,
  admin: true,
  schema: {
    xpRequirement: z.number().gte(0),
    rewards: z.object({
      cash: z.number().gte(0),
      stocks: z.record(z.string(), z.number().gt(0)),
      upgrades: upgradesSchema,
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
