import { Input } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { textFieldEntity } from "../../entities/text-field";
import z, { ZodError } from "zod";

export const TextFieldEntity = createEntityComponent(
  textFieldEntity,
  (props) => {
    const id = `${props.entity.id}-text-field`;

    const gridSpan = props.entity.attributes.gridSpan || 1;
    const alignment = props.entity.attributes.alignment || "left";
    const tabIndex = props.entity.attributes.tabIndex;
    const ariaRole = props.entity.attributes.ariaRole;

    // Calculate grid span class
    const spanClass = `col-span-${gridSpan}`;

    // Alignment classes
    const alignmentClass =
      {
        left: "justify-start",
        center: "justify-center",
        right: "justify-end",
      }[alignment] || "justify-start";

    return (
      <div className={`${spanClass} space-y-1 flex flex-col`}>
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        <div className={`flex ${alignmentClass}`}>
          <Input
            id={id}
            name={id}
            value={props.entity.value ?? ""}
            onChange={(e) => props.setValue(e.target.value)}
            placeholder={props.entity.attributes.placeholder}
            size={props.entity.attributes.size ?? "middle"}
            disabled={props.entity.attributes.disabled ?? false}
            readOnly={props.entity.attributes.readOnly ?? false}
            showCount={props.entity.attributes.showCount ?? false}
            maxLength={props.entity.attributes.maxLength}
            prefix={props.entity.attributes.prefix}
            suffix={props.entity.attributes.suffix}
            allowClear={props.entity.attributes.allowClear ?? false}
            status={
              props.entity.attributes.status ||
              (props.entity.error ? "error" : undefined)
            }
            variant={props.entity.attributes.variant ?? "outlined"}
            tabIndex={tabIndex}
            role={ariaRole}
            style={{
              color: props.entity.attributes.color,
              backgroundColor: props.entity.attributes.bgColor,
              borderColor: props.entity.attributes.borderColor,
            }}
          />
        </div>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
