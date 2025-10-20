import { Radio, Space } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { radioFieldEntity } from "../../entities/radio-field";
import z, { ZodError } from "zod";

export const RadioFieldEntity = createEntityComponent(
  radioFieldEntity,
  (props) => {
    const id = `${props.entity.id}-radio-field`;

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
        <Radio.Group
          id={id}
          name={id}
          value={props.entity.value}
          onChange={(e) => props.setValue(e.target.value)}
          disabled={props.entity.attributes.disabled ?? false}
          size={props.entity.attributes.size ?? "middle"}
          buttonStyle={props.entity.attributes.buttonStyle ?? "outline"}
          optionType={props.entity.attributes.optionType ?? "default"}
          style={{
            display: "flex",
            flexDirection:
              props.entity.attributes.direction === "vertical"
                ? "column"
                : "row",
          }}
        >
          {props.entity.attributes.options?.map((option) => (
            <Radio key={option.value} value={option.value}>
              {option.label}
            </Radio>
          ))}
        </Radio.Group>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
