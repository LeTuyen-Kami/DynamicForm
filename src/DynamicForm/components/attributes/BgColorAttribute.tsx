import { ColorPicker } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { bgColorAttribute } from "../../attributes/bgcolor";

export const BgColorAttribute = createAttributeComponent(
  bgColorAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1 flex flex-col">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Background Color
        </label>
        <ColorPicker
          value={props.attribute.value}
          onChangeComplete={(color) => props.setValue(color?.toHexString())}
          className="w-fit"
          showText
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
