import { Button, Input, Typography } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { gridColumnsAttribute } from "../../attributes/grid";
import { Icon } from "@iconify/react";

const { Text } = Typography;

export const GridColumnsAttribute = createAttributeComponent(
  gridColumnsAttribute,
  (props) => {
    const addColumn = () => {
      const currentColumns = props.attribute.value || [];
      const newColumn = {
        label: `Column ${currentColumns.length + 1}`,
        value: `col${currentColumns.length + 1}`,
      };
      props.setValue([...currentColumns, newColumn]);
    };

    const removeColumn = (index: number) => {
      const currentColumns = props.attribute.value || [];
      const newColumns = currentColumns.filter((_, i) => i !== index);
      props.setValue(newColumns);
    };

    const updateColumn = (
      index: number,
      field: "label" | "value",
      value: string
    ) => {
      const currentColumns = props.attribute.value || [];
      const newColumns = [...currentColumns];
      newColumns[index] = { ...newColumns[index], [field]: value };
      props.setValue(newColumns);
    };

    return (
      <div className="space-y-2">
        <Text strong className="text-sm">
          Grid Columns
        </Text>
        <div className="space-y-2">
          {(props.attribute.value || []).map((column: any, index: number) => (
            <div key={index} className="flex gap-2 items-center">
              <Input
                placeholder="Column Label"
                value={column.label}
                onChange={(e) => updateColumn(index, "label", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="Column Value"
                value={column.value}
                onChange={(e) => updateColumn(index, "value", e.target.value)}
                className="flex-1"
              />
              <Button
                type="text"
                danger
                size="small"
                icon={<Icon icon="mdi:close" />}
                onClick={() => removeColumn(index)}
              />
            </div>
          ))}
        </div>
        <Button
          type="dashed"
          size="small"
          icon={<Icon icon="mdi:plus" />}
          onClick={addColumn}
          className="w-full"
        >
          Add Column
        </Button>
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">
            {String(props.attribute.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
