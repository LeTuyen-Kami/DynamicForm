import { createEntity } from "@coltorapps/builder";
import { z } from "zod";
import { colorAttribute } from "../attributes/color";
import { disabledAttribute } from "../attributes/disabled";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { sizeAttribute } from "../attributes/size";
import { statusAttribute } from "../attributes/status";
import { gridSpanAttribute } from "../attributes/gridSpan";
import { alignmentAttribute } from "../attributes/alignment";
import { tabIndexAttribute } from "../attributes/tabIndex";
import { ariaRoleAttribute } from "../attributes/ariaRole";

export const checkboxFieldEntity = createEntity({
  name: "checkboxField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    sizeAttribute,
    disabledAttribute,
    statusAttribute,
    colorAttribute,
    gridSpanAttribute,
    alignmentAttribute,
    tabIndexAttribute,
    ariaRoleAttribute,
  ],
  validate(value, context) {
    const schema = z.boolean();

    const requiredConfig = context?.entity?.attributes?.required;
    if (!requiredConfig?.enabled) {
      return schema.optional().parse(value);
    }

    const customErrorMessage =
      requiredConfig?.errorMessage || "Bạn phải đồng ý lựa chọn này";

    return schema
      .optional()
      .refine((v) => v === true, { message: customErrorMessage })
      .parse(value);
  },
});
