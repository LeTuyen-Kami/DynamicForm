import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const borderedAttribute = createAttribute({
  name: "bordered",
  validate(value) {
    return z.boolean().default(true).parse(value);
  },
});
