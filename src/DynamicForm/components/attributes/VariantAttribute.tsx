import { Radio } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { variantAttribute } from "../../attributes/variant";

export const VariantAttribute = createAttributeComponent(
  variantAttribute,
  (props) => {
    const variantOptions = [
      { label: "Outlined", value: "outlined" },
      { label: "Borderless", value: "borderless" },
      { label: "Filled", value: "filled" },
      { label: "Underlined", value: "underlined" },
    ];

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Variant</label>
        <Radio.Group
          block
          value={props.attribute.value || "outlined"}
          onChange={(e) => props.setValue(e.target.value)}
          className="w-full flex flex-col items-start"
          options={variantOptions}
          //   optionType="button"
          //   buttonStyle="solid"
        />
        <p className="text-xs text-gray-500">
          Visual style variant for input components
        </p>
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">
            {String(props.attribute.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
