import { createAttribute } from "@coltorapps/builder";
import { z } from "zod";

export const acceptAttribute = createAttribute({
  name: "accept",
  validate(value) {
    return z.string().optional().parse(value);
  },
});
