import { createAttribute } from "@coltorapps/builder";
import { z } from "zod";

export const optionTypeAttribute = createAttribute({
  name: "optionType",
  validate(value) {
    return z.enum(["default", "button"]).default("default").parse(value);
  },
});
