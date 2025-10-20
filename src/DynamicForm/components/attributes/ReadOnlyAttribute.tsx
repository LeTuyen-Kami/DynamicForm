import { Switch } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { readonlyAttribute } from "../../attributes/readonly";

export const ReadOnlyAttribute = createAttributeComponent(
  readonlyAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-1">
          <label htmlFor={id} className="text-sm font-medium text-gray-700">
            Read Only Field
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
