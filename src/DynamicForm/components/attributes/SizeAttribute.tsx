import { Select } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { sizeAttribute } from "../../attributes/size";

export const SizeAttribute = createAttributeComponent(
  sizeAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Field Size
        </label>
        <Select
          id={id}
          value={props.attribute.value ?? "middle"}
          onChange={(value) => props.setValue(value)}
          className="w-full"
          options={[
            { label: "Small", value: "small" },
            { label: "Middle", value: "middle" },
            { label: "Large", value: "large" },
          ]}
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
