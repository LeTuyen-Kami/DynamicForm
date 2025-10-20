import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const rowsAttribute = createAttribute({
  name: "rows",
  validate(value) {
    return z.number().min(1).default(3).parse(value);
  },
});
