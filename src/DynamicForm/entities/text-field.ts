import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { placeholderAttribute } from "../attributes/placeholder";
import { requiredAttribute } from "../attributes/required";
import { sizeAttribute } from "../attributes/size";
import { disabledAttribute } from "../attributes/disabled";
import { readonlyAttribute } from "../attributes/readonly";
import { showCountAttribute } from "../attributes/showcount";
import { maxLengthAttribute } from "../attributes/maxlength";
import { prefixAttribute } from "../attributes/prefix";
import { suffixAttribute } from "../attributes/suffix";
import { allowClearAttribute } from "../attributes/allowclear";
import { borderedAttribute } from "../attributes/bordered";
import { statusAttribute } from "../attributes/status";
import { colorAttribute } from "../attributes/color";
import { bgColorAttribute } from "../attributes/bgcolor";
import { borderColorAttribute } from "../attributes/bordercolor";
import { gridSpanAttribute } from "../attributes/gridSpan";
import { alignmentAttribute } from "../attributes/alignment";
import { tabIndexAttribute } from "../attributes/tabIndex";
import { ariaRoleAttribute } from "../attributes/ariaRole";
import { variantAttribute } from "../attributes/variant";

export const textFieldEntity = createEntity({
  name: "textField",
  attributes: [
    labelAttribute,
    placeholderAttribute,
    requiredAttribute,
    sizeAttribute,
    disabledAttribute,
    readonlyAttribute,
    showCountAttribute,
    maxLengthAttribute,
    prefixAttribute,
    suffixAttribute,
    allowClearAttribute,
    borderedAttribute,
    statusAttribute,
    colorAttribute,
    bgColorAttribute,
    borderColorAttribute,
    gridSpanAttribute,
    alignmentAttribute,
    tabIndexAttribute,
    ariaRoleAttribute,
    variantAttribute,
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
