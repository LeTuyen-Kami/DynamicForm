import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { placeholderAttribute } from "../attributes/placeholder";
import { requiredAttribute } from "../attributes/required";
import { optionsAttribute } from "../attributes/options";
import { sizeAttribute } from "../attributes/size";
import { disabledAttribute } from "../attributes/disabled";
import { readonlyAttribute } from "../attributes/readonly";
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

export const autocompleteFieldEntity = createEntity({
  name: "autocompleteField",
  attributes: [
    labelAttribute,
    placeholderAttribute,
    requiredAttribute,
    optionsAttribute,
    sizeAttribute,
    disabledAttribute,
    readonlyAttribute,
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
