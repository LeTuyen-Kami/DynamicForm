import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const maxLengthAttribute = createAttribute({
  name: "maxLength",
  validate(value) {
    return z.number().min(1).optional().parse(value);
  },
});
