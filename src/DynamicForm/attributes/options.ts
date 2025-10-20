import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const optionsAttribute = createAttribute({
  name: "options",
  validate(value) {
    return z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([])
      .parse(value);
  },
});
