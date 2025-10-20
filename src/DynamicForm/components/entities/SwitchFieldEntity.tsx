import { Switch } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { switchFieldEntity } from "../../entities/switch-field";

export const SwitchFieldEntity = createEntityComponent(
  switchFieldEntity,
  (props) => {
    const id = `${props.entity.id}-switch-field`;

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
        <Switch
          id={id}
          checked={(props.entity.value as boolean) || false}
          onChange={(checked) => props.setValue(checked)}
          className="w-fit"
          disabled={props.entity.attributes.disabled ?? false}
          size={props.entity.attributes.size === "small" ? "small" : undefined}
        />
        {props.entity.error ? (
          <div className="text-red-500 text-xs">
            {String(props.entity.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
