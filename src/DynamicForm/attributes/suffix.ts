import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const suffixAttribute = createAttribute({
  name: "suffix",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
