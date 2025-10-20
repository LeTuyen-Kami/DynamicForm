import z from "zod";
import { createAttribute } from "@coltorapps/builder";

export const maxCountAttribute = createAttribute({
  name: "maxCount",
  validate(value) {
    return z.number().min(1).default(1).parse(value);
  },
});
