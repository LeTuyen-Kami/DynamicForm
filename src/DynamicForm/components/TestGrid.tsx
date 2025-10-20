import React, { useState } from "react";
import { Checkbox, Radio, Button } from "antd";

interface TestGridProps {
  type: "checkbox" | "radio";
}

export const TestGrid: React.FC<TestGridProps> = ({ type }) => {
  const [checkboxValue, setCheckboxValue] = useState<Record<string, string[]>>(
    {}
  );
  const [radioValue, setRadioValue] = useState<Record<string, string>>({});

  const rows = [
    { label: "Row 1", value: "row1" },
    { label: "Row 2", value: "row2" },
  ];

  const columns = [
    { label: "Column 1", value: "col1" },
    { label: "Column 2", value: "col2" },
  ];

  const handleCheckboxChange = (
    rowValue: string,
    columnValue: string,
    checked: boolean
  ) => {
    const currentValue = { ...checkboxValue };
    const rowValues = currentValue[rowValue] || [];

    if (checked) {
      if (!rowValues.includes(columnValue)) {
        setCheckboxValue({
          ...currentValue,
          [rowValue]: [...rowValues, columnValue],
        });
      }
    } else {
      setCheckboxValue({
        ...currentValue,
        [rowValue]: rowValues.filter((v) => v !== columnValue),
      });
    }
  };

  const handleRadioChange = (rowValue: string, columnValue: string) => {
    setRadioValue({
      ...radioValue,
      [rowValue]: columnValue,
    });
  };

  return (
    <div className="space-y-4">
      <h3>Test {type === "checkbox" ? "Checkbox" : "Radio"} Grid</h3>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 rounded-lg bg-white">
          <thead>
            <tr>
              <th className="border border-gray-300 p-3 bg-gray-50 font-semibold text-left"></th>
              {columns.map((column) => (
                <th
                  key={column.value}
                  className="border border-gray-300 p-3 bg-gray-50 font-semibold text-center"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.value}>
                <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-left">
                  {row.label}
                </td>
                {columns.map((column) => (
                  <td
                    key={column.value}
                    className="border border-gray-300 p-3 text-center"
                  >
                    {type === "checkbox" ? (
                      <Checkbox
                        checked={
                          checkboxValue[row.value]?.includes(column.value) ||
                          false
                        }
                        onChange={(e) =>
                          handleCheckboxChange(
                            row.value,
                            column.value,
                            e.target.checked
                          )
                        }
                      />
                    ) : (
                      <Radio
                        name={`grid-${row.value}`}
                        value={column.value}
                        checked={radioValue[row.value] === column.value}
                        onChange={() =>
                          handleRadioChange(row.value, column.value)
                        }
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <Button onClick={() => console.log("Checkbox value:", checkboxValue)}>
          Log Checkbox Value
        </Button>
        <Button
          onClick={() => console.log("Radio value:", radioValue)}
          className="ml-2"
        >
          Log Radio Value
        </Button>
      </div>
    </div>
  );
};
