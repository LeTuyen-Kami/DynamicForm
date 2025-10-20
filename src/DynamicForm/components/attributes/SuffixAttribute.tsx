import { Input } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { suffixAttribute } from "../../attributes/suffix";

export const SuffixAttribute = createAttributeComponent(
  suffixAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Suffix Text
        </label>
        <Input
          id={id}
          name={id}
          value={props.attribute.value ?? ""}
          onChange={(e) => props.setValue(e.target.value)}
          placeholder="Enter suffix text"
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
