import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { sizeAttribute } from "../attributes/size";
import { disabledAttribute } from "../attributes/disabled";
import { statusAttribute } from "../attributes/status";
import { gridSpanAttribute } from "../attributes/gridSpan";
import { alignmentAttribute } from "../attributes/alignment";
import { tabIndexAttribute } from "../attributes/tabIndex";
import { ariaRoleAttribute } from "../attributes/ariaRole";

export const colorpickerFieldEntity = createEntity({
  name: "colorpickerField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    sizeAttribute,
    disabledAttribute,
    statusAttribute,
    gridSpanAttribute,
    alignmentAttribute,
    tabIndexAttribute,
    ariaRoleAttribute,
  ],
  validate(value, context) {
    const schema = z.string();

    const requiredConfig = context?.entity?.attributes?.required;
    if (!requiredConfig?.enabled) {
      return schema.optional().parse(value);
    }

    const customErrorMessage =
      requiredConfig?.errorMessage || "Trường này là bắt buộc";

    return schema
      .optional()
      .refine((v) => typeof v === "string" && v.trim().length > 0, {
        message: customErrorMessage,
      })
      .parse(value);
  },
});
