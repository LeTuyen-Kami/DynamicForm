import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const gridColumnsAttribute = createAttribute({
  name: "gridColumns",
  validate(value) {
    return z.number().min(1).max(12).optional().parse(value);
  },
});
