import { Radio } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { alignmentAttribute } from "../../attributes/alignment";

export const AlignmentAttribute = createAttributeComponent(
  alignmentAttribute,
  (props) => {
    const alignmentOptions = [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" },
    ];

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Alignment</label>
        <Radio.Group
          block
          value={props.attribute.value || "left"}
          onChange={(e) => props.setValue(e.target.value)}
          className="w-full"
          options={alignmentOptions}
          optionType="button"
          buttonStyle="solid"
        />
        <p className="text-xs text-gray-500">
          Text alignment for small components (switch, radio, etc.)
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
