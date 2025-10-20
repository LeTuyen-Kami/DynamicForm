import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const showCountAttribute = createAttribute({
  name: "showCount",
  validate(value) {
    return z.boolean().default(false).parse(value);
  },
});
