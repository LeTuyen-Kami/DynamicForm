import React, { useState, useMemo } from "react";
import {
  Card,
  Typography,
  Button,
  Space,
  Input,
  Tooltip,
  Collapse,
} from "antd";
import { Icon } from "@iconify/react";

const { Text } = Typography;

interface FieldType {
  type: string;
  label: string;
  icon: string;
}

interface ElementsPanelProps {
  fieldTypes: FieldType[];
  onAddField: (entityType: string) => void;
}

export const ElementsPanel: React.FC<ElementsPanelProps> = ({
  fieldTypes,
  onAddField,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeKeys, setActiveKeys] = useState<string[]>([
    "basic",
    "choice",
    "grid",
    "other",
  ]);

  // Filter field types based on search query
  const filteredFieldTypes = useMemo(() => {
    if (!searchQuery.trim()) return fieldTypes;

    return fieldTypes.filter(
      (field) =>
        field.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        field.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [fieldTypes, searchQuery]);

  const basicFields = filteredFieldTypes.filter((field) =>
    [
      "textField",
      "emailField",
      "passwordField",
      "numberField",
      "phoneField",
      "textareaField",
      "dateField",
      "timeField",
    ].includes(field.type)
  );

  const choiceFields = filteredFieldTypes.filter((field) =>
    [
      "selectField",
      "autocompleteField",
      "radioField",
      "checkboxGroupField",
      "checkboxField",
      "switchField",
      "colorpickerField",
    ].includes(field.type)
  );

  const gridFields = filteredFieldTypes.filter((field) =>
    ["checkboxGrid", "multipleChoiceGrid"].includes(field.type)
  );

  const otherFields = filteredFieldTypes.filter((field) =>
    ["fileField", "ratingField"].includes(field.type)
  );

  const collapseItems = [
    {
      key: "basic",
      label: (
        <Text strong className="text-gray-600 uppercase tracking-wide text-xs">
          Basic Fields
        </Text>
      ),
      children: (
        <Space direction="vertical" size="small" className="w-full">
          {basicFields.map((fieldType) => (
            <Button
              key={fieldType.type}
              icon={<Icon icon={fieldType.icon} />}
              onClick={() => onAddField(fieldType.type)}
              className="w-full justify-start"
            >
              {fieldType.label}
            </Button>
          ))}
        </Space>
      ),
    },
    {
      key: "choice",
      label: (
        <Text strong className="text-gray-600 uppercase tracking-wide text-xs">
          Choice Fields
        </Text>
      ),
      children: (
        <Space direction="vertical" size="small" className="w-full">
          {choiceFields.map((fieldType) => (
            <Button
              key={fieldType.type}
              icon={<Icon icon={fieldType.icon} />}
              onClick={() => onAddField(fieldType.type)}
              className="w-full justify-start"
            >
              {fieldType.label}
            </Button>
          ))}
        </Space>
      ),
    },
    {
      key: "grid",
      label: (
        <Text strong className="text-gray-600 uppercase tracking-wide text-xs">
          Grid Fields
        </Text>
      ),
      children: (
        <Space direction="vertical" size="small" className="w-full">
          {gridFields.map((fieldType) => (
            <Button
              key={fieldType.type}
              icon={<Icon icon={fieldType.icon} />}
              onClick={() => onAddField(fieldType.type)}
              className="w-full justify-start"
            >
              <Tooltip title={fieldType.label}>
                <span className="w-full truncate text-left">
                  {fieldType.label}
                </span>
              </Tooltip>
            </Button>
          ))}
        </Space>
      ),
    },
    {
      key: "other",
      label: (
        <Text strong className="text-gray-600 uppercase tracking-wide text-xs">
          Other Fields
        </Text>
      ),
      children: (
        <Space direction="vertical" size="small" className="w-full">
          {otherFields.map((fieldType) => (
            <Button
              key={fieldType.type}
              icon={<Icon icon={fieldType.icon} />}
              onClick={() => onAddField(fieldType.type)}
              className="w-full justify-start"
            >
              {fieldType.label}
            </Button>
          ))}
        </Space>
      ),
    },
  ];

  return (
    <Card title="Add Elements" className="h-fit" size="small">
      <Space direction="vertical" size="small" className="w-full">
        {/* Search Input */}
        <Input
          placeholder="Search field types..."
          prefix={<Icon icon="mdi:magnify" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          allowClear
          className="w-full"
        />

        {/* Collapsible Sections */}
        <Collapse
          activeKey={activeKeys}
          onChange={setActiveKeys}
          items={collapseItems}
          size="small"
          bordered={false}
          expandIconPosition="end"
        />
      </Space>
    </Card>
  );
};
