import z from "zod";
import Upgrade from "../../enums/upgrade";
import upgradeConfig from "../../config/upgradeConfig";

export default z
  .object({
    type: z.enum(Upgrade),
    amount: z.number().gt(0),
    effect: z.enum(["addition", "multiplication"]),
  })
  .refine((data) => {
    const config = upgradeConfig[data.type];
    return config.allowedEffects.includes(data.effect);
  });
