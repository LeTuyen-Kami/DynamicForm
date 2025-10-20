import { Checkbox } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { checkboxGridEntity } from "../../entities/checkbox-grid";
import z, { ZodError } from "zod";

export const CheckboxGridEntity = createEntityComponent(
  checkboxGridEntity,
  (props) => {
    const id = `${props.entity.id}-checkbox-grid`;

    // Fallback values if attributes are not set
    const gridRows = props.entity.attributes.gridRows || [
      { label: "Row 1", value: "row1" },
      { label: "Row 2", value: "row2" },
    ];
    const gridColumns = props.entity.attributes.gridColumns || [
      { label: "Column 1", value: "col1" },
      { label: "Column 2", value: "col2" },
    ];

    const handleGridCheckboxChange = (
      rowValue: string,
      columnValue: string,
      checked: boolean
    ) => {
      const currentValue =
        (props.entity.value as Record<string, string[]>) || {};
      const rowValues = currentValue[rowValue] || [];

      if (checked) {
        if (!rowValues.includes(columnValue)) {
          props.setValue({
            ...currentValue,
            [rowValue]: [...rowValues, columnValue],
          });
        }
      } else {
        props.setValue({
          ...currentValue,
          [rowValue]: rowValues.filter((v) => v !== columnValue),
        });
      }
    };

    const gridSpan = props.entity.attributes.gridSpan || 1;
    const tabIndex = props.entity.attributes.tabIndex;
    const ariaRole = props.entity.attributes.ariaRole;

    // Calculate grid span class
    const spanClass = `col-span-${gridSpan}`;

    return (
      <div className={`${spanClass} space-y-1 flex flex-col`}>
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        <div className="overflow-x-auto">
          <div
            className="shadow-sm rounded-lg overflow-hidden"
            style={{
              backgroundColor: props.entity.attributes.bgColor,
              borderColor: props.entity.attributes.borderColor,
            }}
          >
            <table
              className="w-full border-separate border-spacing-0"
              tabIndex={tabIndex}
              role={ariaRole}
            >
              <thead>
                <tr>
                  <th
                    className="bg-gray-50 p-3 font-semibold text-left border first:rounded-tl-lg"
                    style={{
                      color: props.entity.attributes.color,
                      borderColor:
                        props.entity.attributes.borderColor || "#d1d5db",
                    }}
                  ></th>
                  {gridColumns.map((column: any, index: number) => (
                    <th
                      key={column.value}
                      className={`bg-gray-50 p-3 font-semibold text-center border-b border-r border-t ${
                        index === gridColumns.length - 1 ? "rounded-tr-lg" : ""
                      }`}
                      style={{
                        color: props.entity.attributes.color,
                        borderColor:
                          props.entity.attributes.borderColor || "#d1d5db",
                      }}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {gridRows.map((row: any, rowIndex: number) => (
                  <tr key={row.value}>
                    <td
                      className={`bg-gray-50 p-3 font-medium text-left border-r border-b border-l ${
                        rowIndex === gridRows.length - 1 ? "rounded-bl-lg" : ""
                      }`}
                      style={{
                        color: props.entity.attributes.color,
                        borderColor:
                          props.entity.attributes.borderColor || "#d1d5db",
                      }}
                    >
                      {row.label}
                    </td>
                    {gridColumns.map((column: any, colIndex: number) => (
                      <td
                        key={column.value}
                        className={`p-3 text-center border-b border-r hover:bg-gray-50 transition-colors cursor-pointer ${
                          rowIndex === gridRows.length - 1 &&
                          colIndex === gridColumns.length - 1
                            ? "rounded-br-lg"
                            : ""
                        }`}
                        style={{
                          borderColor:
                            props.entity.attributes.borderColor || "#d1d5db",
                        }}
                        onClick={() => {
                          handleGridCheckboxChange(
                            row.value,
                            column.value,
                            !((props.entity.value as Record<
                              string,
                              string[]
                            >) || {})[row.value]?.includes(column.value)
                          );
                        }}
                      >
                        <Checkbox
                          checked={
                            ((props.entity.value as Record<string, string[]>) ||
                              {})[row.value]?.includes(column.value) || false
                          }
                          onChange={(e) =>
                            handleGridCheckboxChange(
                              row.value,
                              column.value,
                              e.target.checked
                            )
                          }
                          disabled={props.entity.attributes.disabled ?? false}
                          style={{
                            color: props.entity.attributes.color,
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
