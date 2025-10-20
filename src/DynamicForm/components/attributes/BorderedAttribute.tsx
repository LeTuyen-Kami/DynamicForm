import { Switch } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { borderedAttribute } from "../../attributes/bordered";

export const BorderedAttribute = createAttributeComponent(
  borderedAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-1">
          <label htmlFor={id} className="text-sm font-medium text-gray-700">
            Show Border
          </label>
          <Switch
            id={id}
            checked={props.attribute.value ?? true}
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
