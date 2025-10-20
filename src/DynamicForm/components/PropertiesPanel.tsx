import React from "react";
import {
  Card,
  Typography,
  Input,
  InputNumber,
  Checkbox,
  Button,
  Space,
} from "antd";
import { Icon } from "@iconify/react";

const { Text } = Typography;

interface FormEntity {
  id: string;
  type: string;
  attributes: {
    label?: string;
    placeholder?: string;
    required?: boolean;
    options?: { label: string; value: string }[];
    rows?: number;
    min?: number;
    max?: number;
    gridRows?: { label: string; value: string }[];
    gridColumns?: { label: string; value: string }[];
  };
}

interface PropertiesPanelProps {
  selectedEntity: FormEntity | null;
  onUpdateEntityAttribute: (
    entityId: string,
    attributeName: string,
    value: any
  ) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedEntity,
  onUpdateEntityAttribute,
}) => {
  if (!selectedEntity) {
    return (
      <Card title="Properties" className="h-fit max-h-[80vh] overflow-y-auto">
        <div className="text-center py-8 text-gray-500">
          <Icon icon="mdi:cog" className="text-4xl mb-4 mx-auto" />
          <Text type="secondary">Select an element to edit its properties</Text>
        </div>
      </Card>
    );
  }

  const isGridField = ["checkboxGrid", "multipleChoiceGrid"].includes(
    selectedEntity.type
  );

  return (
    <Card title="Properties" className="h-fit max-h-[80vh] overflow-y-auto">
      <Space direction="vertical" size="large" className="w-full">
        {/* Label */}
        <div>
          <Text strong className="mb-2 block">
            Label
          </Text>
          <Input
            value={selectedEntity.attributes.label || ""}
            onChange={(e) =>
              onUpdateEntityAttribute(
                selectedEntity.id,
                "label",
                e.target.value
              )
            }
            placeholder="Enter label"
          />
        </div>

        {/* Placeholder - for basic fields */}
        {[
          "textField",
          "textareaField",
          "numberField",
          "emailField",
          "passwordField",
          "phoneField",
          "autocompleteField",
        ].includes(selectedEntity.type) && (
          <div>
            <Text strong className="mb-2 block">
              Placeholder
            </Text>
            <Input
              value={selectedEntity.attributes.placeholder || ""}
              onChange={(e) =>
                onUpdateEntityAttribute(
                  selectedEntity.id,
                  "placeholder",
                  e.target.value
                )
              }
              placeholder="Enter placeholder"
            />
          </div>
        )}

        {/* Required */}
        <div>
          <Checkbox
            checked={selectedEntity.attributes.required || false}
            onChange={(e) =>
              onUpdateEntityAttribute(
                selectedEntity.id,
                "required",
                e.target.checked
              )
            }
          >
            Required
          </Checkbox>
        </div>

        {/* Rows - for textarea */}
        {selectedEntity.type === "textareaField" && (
          <div>
            <Text strong className="mb-2 block">
              Rows
            </Text>
            <InputNumber
              value={selectedEntity.attributes.rows || 3}
              onChange={(value) =>
                onUpdateEntityAttribute(selectedEntity.id, "rows", value || 3)
              }
              min={1}
              max={10}
              className="w-full"
            />
          </div>
        )}

        {/* Min/Max - for number and rating fields */}
        {["numberField", "ratingField"].includes(selectedEntity.type) && (
          <>
            <div>
              <Text strong className="mb-2 block">
                Min Value
              </Text>
              <InputNumber
                value={selectedEntity.attributes.min || undefined}
                onChange={(value) =>
                  onUpdateEntityAttribute(
                    selectedEntity.id,
                    "min",
                    value || undefined
                  )
                }
                placeholder="Minimum value"
                className="w-full"
              />
            </div>
            <div>
              <Text strong className="mb-2 block">
                Max Value
              </Text>
              <InputNumber
                value={selectedEntity.attributes.max || undefined}
                onChange={(value) =>
                  onUpdateEntityAttribute(
                    selectedEntity.id,
                    "max",
                    value || undefined
                  )
                }
                placeholder="Maximum value"
                className="w-full"
              />
            </div>
          </>
        )}

        {/* Options - for select/radio/autocomplete/checkbox group fields */}
        {[
          "selectField",
          "radioField",
          "autocompleteField",
          "checkboxGroupField",
        ].includes(selectedEntity.type) && (
          <div>
            <Text strong className="mb-2 block">
              Options
            </Text>
            <Space direction="vertical" size="small" className="w-full">
              {(selectedEntity.attributes.options || []).map(
                (option, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <Input
                      value={option.label}
                      onChange={(e) => {
                        const newOptions = [
                          ...(selectedEntity.attributes.options || []),
                        ];
                        newOptions[index] = {
                          ...option,
                          label: e.target.value,
                        };
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "options",
                          newOptions
                        );
                      }}
                      placeholder="Option label"
                      className="flex-1"
                    />
                    <Input
                      value={option.value}
                      onChange={(e) => {
                        const newOptions = [
                          ...(selectedEntity.attributes.options || []),
                        ];
                        newOptions[index] = {
                          ...option,
                          value: e.target.value,
                        };
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "options",
                          newOptions
                        );
                      }}
                      placeholder="Option value"
                      className="flex-1"
                    />
                    <Button
                      type="text"
                      danger
                      icon={<Icon icon="mdi:delete" />}
                      onClick={() => {
                        const newOptions = (
                          selectedEntity.attributes.options || []
                        ).filter((_, i) => i !== index);
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "options",
                          newOptions
                        );
                      }}
                    />
                  </div>
                )
              )}
              <Button
                type="dashed"
                block
                icon={<Icon icon="mdi:plus" />}
                onClick={() => {
                  const newOptions = [
                    ...(selectedEntity.attributes.options || []),
                    { label: "", value: "" },
                  ];
                  onUpdateEntityAttribute(
                    selectedEntity.id,
                    "options",
                    newOptions
                  );
                }}
              >
                Add Option
              </Button>
            </Space>
          </div>
        )}

        {/* Grid Rows - for grid fields */}
        {isGridField && (
          <div>
            <Text strong className="mb-2 block">
              Rows
            </Text>
            <Space direction="vertical" size="small" className="w-full">
              {(selectedEntity.attributes.gridRows || []).map((row, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <Input
                    value={row.label}
                    onChange={(e) => {
                      const newRows = [
                        ...(selectedEntity.attributes.gridRows || []),
                      ];
                      newRows[index] = { ...row, label: e.target.value };
                      onUpdateEntityAttribute(
                        selectedEntity.id,
                        "gridRows",
                        newRows
                      );
                    }}
                    placeholder="Row label"
                    className="flex-1"
                  />
                  <Input
                    value={row.value}
                    onChange={(e) => {
                      const newRows = [
                        ...(selectedEntity.attributes.gridRows || []),
                      ];
                      newRows[index] = { ...row, value: e.target.value };
                      onUpdateEntityAttribute(
                        selectedEntity.id,
                        "gridRows",
                        newRows
                      );
                    }}
                    placeholder="Row value"
                    className="flex-1"
                  />
                  <Button
                    type="text"
                    danger
                    icon={<Icon icon="mdi:delete" />}
                    onClick={() => {
                      const newRows = (
                        selectedEntity.attributes.gridRows || []
                      ).filter((_, i) => i !== index);
                      onUpdateEntityAttribute(
                        selectedEntity.id,
                        "gridRows",
                        newRows
                      );
                    }}
                  />
                </div>
              ))}
              <Button
                type="dashed"
                block
                icon={<Icon icon="mdi:plus" />}
                onClick={() => {
                  const newRows = [
                    ...(selectedEntity.attributes.gridRows || []),
                    { label: "", value: "" },
                  ];
                  onUpdateEntityAttribute(
                    selectedEntity.id,
                    "gridRows",
                    newRows
                  );
                }}
              >
                Add Row
              </Button>
            </Space>
          </div>
        )}

        {/* Grid Columns - for grid fields */}
        {isGridField && (
          <div>
            <Text strong className="mb-2 block">
              Columns
            </Text>
            <Space direction="vertical" size="small" className="w-full">
              {(selectedEntity.attributes.gridColumns || []).map(
                (column, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <Input
                      value={column.label}
                      onChange={(e) => {
                        const newColumns = [
                          ...(selectedEntity.attributes.gridColumns || []),
                        ];
                        newColumns[index] = {
                          ...column,
                          label: e.target.value,
                        };
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "gridColumns",
                          newColumns
                        );
                      }}
                      placeholder="Column label"
                      className="flex-1"
                    />
                    <Input
                      value={column.value}
                      onChange={(e) => {
                        const newColumns = [
                          ...(selectedEntity.attributes.gridColumns || []),
                        ];
                        newColumns[index] = {
                          ...column,
                          value: e.target.value,
                        };
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "gridColumns",
                          newColumns
                        );
                      }}
                      placeholder="Column value"
                      className="flex-1"
                    />
                    <Button
                      type="text"
                      danger
                      icon={<Icon icon="mdi:delete" />}
                      onClick={() => {
                        const newColumns = (
                          selectedEntity.attributes.gridColumns || []
                        ).filter((_, i) => i !== index);
                        onUpdateEntityAttribute(
                          selectedEntity.id,
                          "gridColumns",
                          newColumns
                        );
                      }}
                    />
                  </div>
                )
              )}
              <Button
                type="dashed"
                block
                icon={<Icon icon="mdi:plus" />}
                onClick={() => {
                  const newColumns = [
                    ...(selectedEntity.attributes.gridColumns || []),
                    { label: "", value: "" },
                  ];
                  onUpdateEntityAttribute(
                    selectedEntity.id,
                    "gridColumns",
                    newColumns
                  );
                }}
              >
                Add Column
              </Button>
            </Space>
          </div>
        )}
      </Space>
    </Card>
  );
};
