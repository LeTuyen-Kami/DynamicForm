import { Button, Input } from "antd";
import { Icon } from "@iconify/react";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { optionsAttribute } from "../../attributes/options";

export const OptionsAttribute = createAttributeComponent(
  optionsAttribute,
  (props) => {
    const options = props.attribute.value ?? [];

    const addOption = () => {
      const newOptions = [
        ...options,
        {
          label: `Option ${options.length + 1}`,
          value: `option${options.length + 1}`,
        },
      ];
      props.setValue(newOptions);
    };

    const updateOption = (
      index: number,
      field: "label" | "value",
      value: string
    ) => {
      const newOptions = [...options];
      newOptions[index] = { ...newOptions[index], [field]: value };
      props.setValue(newOptions);
    };

    const removeOption = (index: number) => {
      const newOptions = options.filter((_, i) => i !== index);
      props.setValue(newOptions);
    };

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">Options</label>
        <div className="space-y-2">
          {options.map((option, index) => (
            <div key={index} className="flex gap-2 items-center">
              <Input
                value={option.label}
                onChange={(e) => updateOption(index, "label", e.target.value)}
                placeholder="Label"
                className="flex-1"
              />
              <Input
                value={option.value}
                onChange={(e) => updateOption(index, "value", e.target.value)}
                placeholder="Value"
                className="flex-1"
              />
              <Button
                type="text"
                danger
                size="small"
                icon={<Icon icon="mdi:close" />}
                onClick={() => removeOption(index)}
              />
            </div>
          ))}
          <Button
            type="dashed"
            size="small"
            icon={<Icon icon="mdi:plus" />}
            onClick={addOption}
            className="w-full"
          >
            Add Option
          </Button>
        </div>
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">
            {String(props.attribute.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
