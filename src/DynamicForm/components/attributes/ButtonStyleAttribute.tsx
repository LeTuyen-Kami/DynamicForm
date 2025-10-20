import { Radio } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { buttonStyleAttribute } from "../../attributes/buttonStyle";

export const ButtonStyleAttribute = createAttributeComponent(
  buttonStyleAttribute,
  (props) => {
    const buttonStyleOptions = [
      { label: "Outline", value: "outline" },
      { label: "Solid", value: "solid" },
    ];

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Button Style
        </label>
        <Radio.Group
          block
          value={props.attribute.value || "outline"}
          onChange={(e) => props.setValue(e.target.value)}
          className="w-full"
          options={buttonStyleOptions}
          optionType="button"
          buttonStyle="solid"
        />
        <p className="text-xs text-gray-500">
          Button style for radio group components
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
