import { InputNumber } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { tabIndexAttribute } from "../../attributes/tabIndex";

export const TabIndexAttribute = createAttributeComponent(
  tabIndexAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-2">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Tab Index
        </label>
        <InputNumber
          id={id}
          value={props.attribute.value}
          onChange={(val) => props.setValue(val ?? undefined)}
          min={-1}
          className="w-full"
          placeholder="Tab order (-1 to skip)"
        />
        <p className="text-xs text-gray-500">
          Tab order for keyboard navigation (-1 to skip tabbing)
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
