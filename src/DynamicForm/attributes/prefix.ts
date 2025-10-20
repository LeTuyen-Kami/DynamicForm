import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const prefixAttribute = createAttribute({
  name: "prefix",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
