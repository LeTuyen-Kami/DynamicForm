import { Radio } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { optionTypeAttribute } from "../../attributes/optionType";

export const OptionTypeAttribute = createAttributeComponent(
  optionTypeAttribute,
  (props) => {
    const optionTypeOptions = [
      { label: "Default", value: "default" },
      { label: "Button", value: "button" },
    ];

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Option Type</label>
        <Radio.Group
          block
          value={props.attribute.value || "default"}
          onChange={(e) => props.setValue(e.target.value)}
          className="w-full"
          options={optionTypeOptions}
          optionType="button"
          buttonStyle="solid"
        />
        <p className="text-xs text-gray-500">
          Option type for radio group components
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
