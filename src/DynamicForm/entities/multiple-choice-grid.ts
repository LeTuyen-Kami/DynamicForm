import { z } from "zod";
import { createEntity } from "@coltorapps/builder";
import { labelAttribute } from "../attributes/label";
import { requiredAttribute } from "../attributes/required";
import { gridRowsAttribute, gridColumnsAttribute } from "../attributes/grid";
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

export const multipleChoiceGridEntity = createEntity({
  name: "multipleChoiceGrid",
  attributes: [
    labelAttribute,
    requiredAttribute,
    gridRowsAttribute,
    gridColumnsAttribute,
    sizeAttribute,
    disabledAttribute,
    statusAttribute,
    colorAttribute,
    bgColorAttribute,
    borderColorAttribute,
    gridColumnsAttribute,
    gridSpanAttribute,
    alignmentAttribute,
    tabIndexAttribute,
    ariaRoleAttribute,
    buttonStyleAttribute,
  ],
  validate(value, context) {
    const schema = z.record(z.string(), z.string());

    const requiredConfig = context?.entity?.attributes?.required;
    if (!requiredConfig?.enabled) {
      return schema.optional().parse(value);
    }

    const customErrorMessage =
      requiredConfig?.errorMessage || "Vui lòng chọn đầy đủ các cột";

    return schema
      .optional()
      .refine((v) => !!v && Object.keys(v).length > 0, {
        message: customErrorMessage,
      })
      .parse(value);
  },
  defaultValue() {
    return {};
  },
});
