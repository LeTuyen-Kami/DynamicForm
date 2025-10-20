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
import { maxCountAttribute } from "../attributes/maxCount";
import { acceptAttribute } from "../attributes/accept";
import type { UploadFile } from "antd";

export const fileFieldEntity = createEntity({
  name: "fileField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    maxCountAttribute,
    acceptAttribute,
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
    const schema = z.custom<UploadFile[]>();

    const requiredConfig = context?.entity?.attributes?.required;
    if (!requiredConfig?.enabled) {
      return schema.optional().parse(value);
    }

    const customErrorMessage =
      requiredConfig?.errorMessage || "Trường này là bắt buộc";

    return schema
      .optional()
      .refine((v) => Array.isArray(v) && v.length > 0, {
        message: customErrorMessage,
      })
      .parse(value);
  },
});
