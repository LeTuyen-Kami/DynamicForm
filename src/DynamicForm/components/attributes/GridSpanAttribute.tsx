import { Select } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { gridSpanAttribute } from "../../attributes/gridSpan";

export const GridSpanAttribute = createAttributeComponent(
  gridSpanAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    // Generate options from 1 to 12
    const options = Array.from({ length: 12 }, (_, i) => ({
      value: i + 1,
      label: `${i + 1} columns ( ${Math.round(((i + 1) / 12) * 100)}% )`,
    }));

    return (
      <div className="space-y-2">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Column Span
        </label>
        <Select
          id={id}
          value={props.attribute.value || 1}
          onChange={(val) => props.setValue(val)}
          options={options}
          className="w-full"
          placeholder="Select columns to span"
          showSearch
          optionFilterProp="label"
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
