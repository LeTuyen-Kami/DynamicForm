import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const gridSpanAttribute = createAttribute({
  name: "gridSpan",
  validate(value) {
    return z.number().min(1).max(12).optional().parse(value);
  },
});
