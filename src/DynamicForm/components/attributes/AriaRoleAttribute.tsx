import { Select } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { ariaRoleAttribute } from "../../attributes/ariaRole";

export const AriaRoleAttribute = createAttributeComponent(
  ariaRoleAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    const roleOptions = [
      { label: "None", value: "" },
      { label: "button", value: "button" },
      { label: "checkbox", value: "checkbox" },
      { label: "radio", value: "radio" },
      { label: "textbox", value: "textbox" },
      { label: "combobox", value: "combobox" },
      { label: "listbox", value: "listbox" },
      { label: "slider", value: "slider" },
      { label: "switch", value: "switch" },
      { label: "tab", value: "tab" },
      { label: "treeitem", value: "treeitem" },
    ];

    return (
      <div className="space-y-2">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          ARIA Role
        </label>
        <Select
          id={id}
          value={props.attribute.value || ""}
          onChange={props.setValue}
          className="w-full"
          placeholder="Select ARIA role"
          allowClear
        >
          {roleOptions.map((option) => (
            <Select.Option key={option.value} value={option.value}>
              {option.label}
            </Select.Option>
          ))}
        </Select>
        <p className="text-xs text-gray-500">
          ARIA role for accessibility (optional)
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
