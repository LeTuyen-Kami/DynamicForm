import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const tabIndexAttribute = createAttribute({
  name: "tabIndex",
  validate(value) {
    return z.number().min(-1).optional().parse(value);
  },
});
