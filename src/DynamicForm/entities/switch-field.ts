import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { sizeAttribute } from "../attributes/size";
import { disabledAttribute } from "../attributes/disabled";
import { statusAttribute } from "../attributes/status";
import { colorAttribute } from "../attributes/color";
import { bgColorAttribute } from "../attributes/bgcolor";
import { borderColorAttribute } from "../attributes/bordercolor";
import { gridSpanAttribute } from "../attributes/gridSpan";
import { alignmentAttribute } from "../attributes/alignment";
import { tabIndexAttribute } from "../attributes/tabIndex";
import { ariaRoleAttribute } from "../attributes/ariaRole";

export const switchFieldEntity = createEntity({
  name: "switchField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    sizeAttribute,
    disabledAttribute,
    statusAttribute,
    colorAttribute,
    bgColorAttribute,
    borderColorAttribute,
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
      requiredConfig?.errorMessage || "Bạn phải bật lựa chọn này";

    return schema
      .optional()
      .refine((v) => v === true, { message: customErrorMessage })
      .parse(value);
  },
});
