import { Checkbox } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { checkboxFieldEntity } from "../../entities/checkbox-field";
import z, { ZodError } from "zod";

export const CheckboxFieldEntity = createEntityComponent(
  checkboxFieldEntity,
  (props) => {
    const id = `${props.entity.id}-checkbox-field`;

    const gridSpan = props.entity.attributes.gridSpan || 1;
    const alignment = props.entity.attributes.alignment || "left";

    // Calculate grid span class
    const spanClass = `col-span-${gridSpan}`;

    // Alignment classes
    const alignmentClass =
      {
        left: "items-start",
        center: "items-center",
        right: "items-end",
      }[alignment] || "items-start";

    return (
      <div className={`${spanClass} space-y-1 flex flex-col ${alignmentClass}`}>
        <Checkbox
          id={id}
          name={id}
          checked={props.entity.value ?? false}
          onChange={(e) => props.setValue(e.target.checked)}
          disabled={props.entity.attributes.disabled ?? false}
          style={{
            color: props.entity.attributes.color,
          }}
        >
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </Checkbox>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
