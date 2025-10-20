import { Input } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { placeholderAttribute } from "../../attributes/placeholder";

export const PlaceholderAttribute = createAttributeComponent(
  placeholderAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Placeholder Text
        </label>
        <Input
          id={id}
          name={id}
          value={props.attribute.value ?? ""}
          onChange={(e) => props.setValue(e.target.value)}
          placeholder="Enter placeholder text"
        />
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">
            {String(props.attribute.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
