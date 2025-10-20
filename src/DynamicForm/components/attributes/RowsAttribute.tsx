import { InputNumber } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { rowsAttribute } from "../../attributes/rows";

export const RowsAttribute = createAttributeComponent(
  rowsAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Number of Rows
        </label>
        <InputNumber
          id={id}
          name={id}
          value={props.attribute.value ?? 3}
          onChange={(value) => props.setValue(value ?? 3)}
          placeholder="Enter number of rows"
          min={1}
          className="w-full"
          status={props.attribute.error ? "error" : undefined}
        />
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">Invalid input</div>
        ) : null}
      </div>
    );
  }
);
