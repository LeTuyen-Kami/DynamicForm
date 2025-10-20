import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const colorAttribute = createAttribute({
  name: "color",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
