import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { Dayjs } from "dayjs";
import { placeholderAttribute } from "../attributes/placeholder";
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

export const dateFieldEntity = createEntity({
  name: "dateField",
  attributes: [
    labelAttribute,
    requiredAttribute,
    placeholderAttribute,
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
    const schema = z.custom<Dayjs>();

    const requiredConfig = context?.entity?.attributes?.required;
    if (!requiredConfig?.enabled) {
      return schema.optional().parse(value);
    }

    const customErrorMessage =
      requiredConfig?.errorMessage || "Vui lòng chọn ngày";

    return schema
      .optional()
      .refine((v) => !!v, { message: customErrorMessage })
      .parse(value);
  },
});
