import { Select } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { statusAttribute } from "../../attributes/status";

export const StatusAttribute = createAttributeComponent(
  statusAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Field Status
        </label>
        <Select
          id={id}
          value={props.attribute.value}
          onChange={(value) => props.setValue(value)}
          className="w-full"
          allowClear
          placeholder="Select status"
          options={[
            { label: "Error", value: "error" },
            { label: "Warning", value: "warning" },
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
