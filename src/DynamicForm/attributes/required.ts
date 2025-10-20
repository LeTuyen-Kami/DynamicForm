import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const requiredAttribute = createAttribute({
  name: "required",
  validate(value) {
    return z
      .object({
        enabled: z.boolean().default(false),
        errorMessage: z.string().optional(),
      })
      .default({ enabled: false, errorMessage: "" })
      .parse(value);
  },
});
