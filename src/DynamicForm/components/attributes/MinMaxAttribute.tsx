import { InputNumber } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { minAttribute, maxAttribute } from "../../attributes/min-max";

export const MinAttribute = createAttributeComponent(minAttribute, (props) => {
  const id = `${props.entity.id}-${props.attribute.name}`;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        Minimum Value
      </label>
      <InputNumber
        id={id}
        name={id}
        value={props.attribute.value}
        onChange={(value) => props.setValue(value ?? undefined)}
        placeholder="Enter minimum value"
        className="w-full"
        status={props.attribute.error ? "error" : undefined}
      />
      {props.attribute.error ? (
        <div className="text-red-500 text-xs">Invalid input</div>
      ) : null}
    </div>
  );
});

export const MaxAttribute = createAttributeComponent(maxAttribute, (props) => {
  const id = `${props.entity.id}-${props.attribute.name}`;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        Maximum Value
      </label>
      <InputNumber
        id={id}
        name={id}
        value={props.attribute.value}
        onChange={(value) => props.setValue(value ?? undefined)}
        placeholder="Enter maximum value"
        className="w-full"
        status={props.attribute.error ? "error" : undefined}
      />
      {props.attribute.error ? (
        <div className="text-red-500 text-xs">Invalid input</div>
      ) : null}
    </div>
  );
});
