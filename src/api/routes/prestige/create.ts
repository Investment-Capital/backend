import z from "zod";
import Route from "../../../types/route";
import upgradesSchema from "../../schemas/upgrades";
import prestigeConfig from "../../../database/schemas/prestigeConfig";

export default {
  path: "/prestige/create",
  method: "post",
  authorized: true,
  admin: true,
  schema: {
    cashRequirement: z.number().gte(0),
    rewards: z.object({
      xp: z.number().gte(0),
      upgrades: upgradesSchema,
    }),
  },
  execute: async (_, req, res, __, { prestigeConfigs }) => {
    const highestPrestige = prestigeConfigs.length + 1;

    await new prestigeConfig({
      level: highestPrestige + 1,
      ...req.body,
    }).save();

    res.json({
      success: `Added prestige ${highestPrestige + 1}`,
    });
  },
} satisfies Route;
