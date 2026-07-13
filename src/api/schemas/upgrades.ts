import z from "zod";
import upgradeConfig from "../../config/upgradeConfig";

export default z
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
  .partial();
