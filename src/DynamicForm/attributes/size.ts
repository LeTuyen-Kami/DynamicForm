import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const sizeAttribute = createAttribute({
  name: "size",
  validate(value) {
    return z.enum(["small", "middle", "large"]).default("middle").parse(value);
  },
});
