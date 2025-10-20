import { Button, Input, Typography } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { gridRowsAttribute } from "../../attributes/grid";
import { Icon } from "@iconify/react";

const { Text } = Typography;

export const GridRowsAttribute = createAttributeComponent(
  gridRowsAttribute,
  (props) => {
    const addRow = () => {
      const currentRows = props.attribute.value || [];
      const newRow = {
        label: `Row ${currentRows.length + 1}`,
        value: `row${currentRows.length + 1}`,
      };
      props.setValue([...currentRows, newRow]);
    };

    const removeRow = (index: number) => {
      const currentRows = props.attribute.value || [];
      const newRows = currentRows.filter((_, i) => i !== index);
      props.setValue(newRows);
    };

    const updateRow = (
      index: number,
      field: "label" | "value",
      value: string
    ) => {
      const currentRows = props.attribute.value || [];
      const newRows = [...currentRows];
      newRows[index] = { ...newRows[index], [field]: value };
      props.setValue(newRows);
    };

    return (
      <div className="space-y-2">
        <Text strong className="text-sm">
          Grid Rows
        </Text>
        <div className="space-y-2">
          {(props.attribute.value || []).map((row: any, index: number) => (
            <div key={index} className="flex gap-2 items-center">
              <Input
                placeholder="Row Label"
                value={row.label}
                onChange={(e) => updateRow(index, "label", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="Row Value"
                value={row.value}
                onChange={(e) => updateRow(index, "value", e.target.value)}
                className="flex-1"
              />
              <Button
                type="text"
                danger
                size="small"
                icon={<Icon icon="mdi:close" />}
                onClick={() => removeRow(index)}
              />
            </div>
          ))}
        </div>
        <Button
          type="dashed"
          size="small"
          icon={<Icon icon="mdi:plus" />}
          onClick={addRow}
          className="w-full"
        >
          Add Row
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
