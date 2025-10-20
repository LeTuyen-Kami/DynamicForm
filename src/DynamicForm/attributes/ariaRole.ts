import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const ariaRoleAttribute = createAttribute({
  name: "ariaRole",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
