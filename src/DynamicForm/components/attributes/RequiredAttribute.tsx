import { Input, Switch } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { requiredAttribute } from "../../attributes/required";

export const RequiredAttribute = createAttributeComponent(
  requiredAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;
    const errorMessageId = `${props.entity.id}-error-message`;

    const currentValue = props.attribute.value || {
      enabled: false,
      errorMessage: "",
    };

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-1">
          <label htmlFor={id} className="text-sm font-medium text-gray-700">
            Required Field
          </label>

          <Switch
            id={id}
            checked={currentValue.enabled}
            onChange={(checked) => {
              props.setValue({
                ...currentValue,
                enabled: checked,
              });
            }}
          />
        </div>

        {currentValue.enabled && (
          <div className="mt-2">
            <Input
              id={errorMessageId}
              placeholder="Enter custom error message..."
              value={currentValue.errorMessage || ""}
              allowClear
              onChange={(e) => {
                props.setValue({
                  ...currentValue,
                  errorMessage: e.target.value,
                });
              }}
            />
          </div>
        )}

        {props.attribute.error ? (
          <div className="text-red-500 text-xs">Invalid input</div>
        ) : null}
      </div>
    );
  }
);
