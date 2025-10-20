import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const statusAttribute = createAttribute({
  name: "status",
  validate(value) {
    return z.enum(["error", "warning"]).optional().parse(value);
  },
});
