import { Input } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { prefixAttribute } from "../../attributes/prefix";

export const PrefixAttribute = createAttributeComponent(
  prefixAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Prefix Text
        </label>
        <Input
          id={id}
          name={id}
          value={props.attribute.value ?? ""}
          onChange={(e) => props.setValue(e.target.value)}
          placeholder="Enter prefix text"
          allowClear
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
