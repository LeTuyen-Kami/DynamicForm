import { createAttribute } from "@coltorapps/builder";
import { z } from "zod";

export const buttonStyleAttribute = createAttribute({
  name: "buttonStyle",
  validate(value) {
    return z.enum(["outline", "solid"]).default("outline").parse(value);
  },
});
