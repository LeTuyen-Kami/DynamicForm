import { createAttribute } from "@coltorapps/builder";
import { z } from "zod";

export const variantAttribute = createAttribute({
  name: "variant",
  validate(value) {
    return z
      .enum(["outlined", "borderless", "filled", "underlined"])
      .default("outlined")
      .parse(value);
  },
});
