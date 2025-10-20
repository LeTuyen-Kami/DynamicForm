import { InputNumber } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { maxLengthAttribute } from "../../attributes/maxlength";

export const MaxLengthAttribute = createAttributeComponent(
  maxLengthAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Max Length
        </label>
        <InputNumber
          id={id}
          value={props.attribute.value}
          onChange={(value) => props.setValue(value ?? 0)}
          placeholder="Enter max length"
          min={1}
          className="w-full"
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
