import { Radio } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { directionAttribute } from "../../attributes/direction";

export const DirectionAttribute = createAttributeComponent(
  directionAttribute,
  (props) => {
    const directionOptions = [
      { label: "Horizontal", value: "horizontal" },
      { label: "Vertical", value: "vertical" },
    ];

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Direction</label>
        <Radio.Group
          block
          value={props.attribute.value || "horizontal"}
          onChange={(e) => props.setValue(e.target.value)}
          className="w-full"
          options={directionOptions}
          optionType="button"
          buttonStyle="solid"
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
