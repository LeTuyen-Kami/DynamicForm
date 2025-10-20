import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const alignmentAttribute = createAttribute({
  name: "alignment",
  validate(value) {
    return z.enum(["left", "center", "right"]).optional().parse(value);
  },
});
