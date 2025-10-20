import { Switch } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { showCountAttribute } from "../../attributes/showcount";

export const ShowCountAttribute = createAttributeComponent(
  showCountAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label
            htmlFor={id}
            className="text-sm font-medium text-gray-700 flex-1 truncate"
          >
            Show Character Count
          </label>

          <Switch
            id={id}
            checked={props.attribute.value ?? false}
            onChange={(checked) => props.setValue(checked)}
          />
        </div>
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">Invalid input</div>
        ) : null}
      </div>
    );
  }
);
