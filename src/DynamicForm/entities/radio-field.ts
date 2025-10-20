import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { optionsAttribute } from "../attributes/options";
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
import { buttonStyleAttribute } from "../attributes/buttonStyle";
import { optionTypeAttribute } from "../attributes/optionType";
import { directionAttribute } from "../attributes/direction";

export const radioFieldEntity = createEntity({
  name: "radioField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    optionsAttribute,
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
    buttonStyleAttribute,
    optionTypeAttribute,
    directionAttribute,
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
