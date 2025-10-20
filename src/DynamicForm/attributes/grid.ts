import { z } from "zod";
import { createAttribute } from "@coltorapps/builder";

export const gridRowsAttribute = createAttribute({
  name: "gridRows",
  validate(value) {
    return z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([
        { label: "Row 1", value: "row1" },
        { label: "Row 2", value: "row2" },
      ])
      .parse(value);
  },
});

export const gridColumnsAttribute = createAttribute({
  name: "gridColumns",
  validate(value) {
    return z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .default([
        { label: "Column 1", value: "col1" },
        { label: "Column 2", value: "col2" },
      ])
      .parse(value);
  },
});
