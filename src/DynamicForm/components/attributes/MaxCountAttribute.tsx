import { InputNumber } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { maxCountAttribute } from "../../attributes/maxCount";

export const MaxCountAttribute = createAttributeComponent(
  maxCountAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Maximum Number of Files
        </label>
        <InputNumber
          id={id}
          value={props.attribute.value ?? 1}
          onChange={(value) => props.setValue(value ?? 1)}
          placeholder="Enter max count"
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
