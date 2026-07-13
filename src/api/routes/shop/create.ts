import z from "zod";
import Route from "../../../types/route";
import { randomUUID } from "crypto";
import ShopConfig from "../../../types/shopConfig";
import shopConfig from "../../../database/schemas/shopConfig";
import upgradeSchema from "../../schemas/upgrade";

export default {
  path: "/shop/create",
  method: "post",
  authorized: true,
  admin: true,
  schema: {
    permanent: z.boolean(),
    name: z.string(),
    icon: z.string(),
    basePrice: z.number().gt(0),
    tiers: z.int().gte(1),
    priceScale: z.number().gt(0),
    rewards: z.object({
      upgrade: upgradeSchema,
      xp: z.number().gt(0),
    }),
  },
  execute: async (_, req, res, __, { shopConfigs }) => {
    const { name } = req.body;
    const nameData = shopConfigs.find((config) => config.name == name);

    if (nameData)
      return res.json({
        error:
          "A shop item with this name already exists, don't use the same name for 2 items.",
      });

    const data: ShopConfig = {
      id: randomUUID(),
      ...req.body,
    };

    await new shopConfig(data).save();

    res.json(data);
  },
} satisfies Route;
