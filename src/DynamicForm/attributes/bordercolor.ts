import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const borderColorAttribute = createAttribute({
  name: "borderColor",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
