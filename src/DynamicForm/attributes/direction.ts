import { createAttribute } from "@coltorapps/builder";
import { z } from "zod";

export const directionAttribute = createAttribute({
  name: "direction",

  validate(value) {
    return z
      .enum(["horizontal", "vertical"])
      .default("horizontal")
      .parse(value);
  },
});
