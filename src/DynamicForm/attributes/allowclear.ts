import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const allowClearAttribute = createAttribute({
  name: "allowClear",
  validate(value) {
    return z.boolean().default(false).parse(value);
  },
});
