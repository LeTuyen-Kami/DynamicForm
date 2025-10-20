import { Checkbox, Space } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { checkboxGroupFieldEntity } from "../../entities/checkbox-group-field";
import z, { ZodError } from "zod";

export const CheckboxGroupFieldEntity = createEntityComponent(
  checkboxGroupFieldEntity,
  (props) => {
    const id = `${props.entity.id}-checkbox-group-field`;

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
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        <Checkbox.Group
          name={id}
          value={(props.entity.value as any) || []}
          onChange={(checkedValues) => props.setValue(checkedValues)}
          disabled={props.entity.attributes.disabled ?? false}
          style={{
            display: "flex",
            flexDirection:
              props.entity.attributes.direction === "vertical"
                ? "column"
                : "row",
          }}
        >
          {props.entity.attributes.options?.map((option) => (
            <Checkbox key={option.value} value={option.value}>
              {option.label}
            </Checkbox>
          ))}
        </Checkbox.Group>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
