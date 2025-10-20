import React from "react";
import {
  Input,
  InputNumber,
  Select,
  Checkbox,
  Radio,
  DatePicker,
  Upload,
  Typography,
  Space,
  TimePicker,
} from "antd";
import { Icon } from "@iconify/react";
import dayjs, { Dayjs } from "dayjs";

const { TextArea } = Input;
const { Text } = Typography;

interface FormFieldProps {
  type: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  value?: string | boolean | Record<string, string | string[]> | Dayjs;
  onChange?: (
    value: string | boolean | Record<string, string | string[]> | Dayjs
  ) => void;
  rows?: number;
  min?: number;
  max?: number;
  gridRows?: { label: string; value: string }[];
  gridColumns?: { label: string; value: string }[];
}

export const FormField: React.FC<FormFieldProps> = ({
  type,
  label,
  placeholder,
  required,
  options,
  value,
  onChange,
  rows = 3,
  min,
  max,
  gridRows = [],
  gridColumns = [],
}) => {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    if (type === "checkboxField") {
      onChange?.((e.target as HTMLInputElement).checked);
    } else if (type === "numberField") {
      onChange?.(e.target.value);
    } else {
      onChange?.(e.target.value);
    }
  };

  const handleCheckboxChange = (e: any) => {
    onChange?.(e.target.checked);
  };

  const handleCheckboxGroupChange = (checkedValues: string[]) => {
    onChange?.(checkedValues as any);
  };

  const handleRadioChange = (e: any) => {
    onChange?.(e.target.value);
  };

  const handleRatingChange = (value: number) => {
    onChange?.(value as any);
  };

  const handleGridCheckboxChange = (
    rowValue: string,
    columnValue: string,
    checked: boolean
  ) => {
    const currentValue = (value as Record<string, string[]>) || {};
    const rowValues = currentValue[rowValue] || [];

    if (checked) {
      if (!rowValues.includes(columnValue)) {
        onChange?.({
          ...currentValue,
          [rowValue]: [...rowValues, columnValue],
        });
      }
    } else {
      onChange?.({
        ...currentValue,
        [rowValue]: rowValues.filter((v) => v !== columnValue),
      });
    }
  };

  const handleGridRadioChange = (rowValue: string, columnValue: string) => {
    const currentValue = (value as Record<string, string>) || {};
    onChange?.({
      ...currentValue,
      [rowValue]: columnValue,
    });
  };

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center gap-1">
          <Text strong>{label}</Text>
          {required && <Text type="danger">*</Text>}
        </div>
      )}

      {type === "textField" && (
        <Input
          placeholder={placeholder}
          value={(value as string) || ""}
          onChange={handleChange}
        />
      )}

      {type === "textareaField" && (
        <TextArea
          placeholder={placeholder}
          value={(value as string) || ""}
          onChange={handleChange}
          rows={rows}
        />
      )}

      {type === "numberField" && (
        <InputNumber
          placeholder={placeholder}
          value={(value as string) ? Number(value) : undefined}
          onChange={(val) => onChange?.(val?.toString() || "")}
          min={min}
          max={max}
          className="w-full"
        />
      )}

      {type === "emailField" && (
        <Input
          type="email"
          placeholder={placeholder}
          value={(value as string) || ""}
          onChange={handleChange}
        />
      )}

      {type === "passwordField" && (
        <Input.Password
          placeholder={placeholder}
          value={(value as string) || ""}
          onChange={handleChange}
        />
      )}

      {type === "dateField" && (
        <DatePicker
          value={value as Dayjs}
          onChange={(date) => onChange?.(date)}
          className="w-full"
          defaultValue={dayjs()}
          format="YYYY/MM/DD"
        />
      )}

      {type === "phoneField" && (
        <Input
          placeholder={placeholder}
          value={(value as string) || ""}
          onChange={handleChange}
        />
      )}

      {type === "autocompleteField" && (
        <Select
          value={(value as string) || undefined}
          onChange={(val) => onChange?.(val || "")}
          placeholder={placeholder || "Type to search..."}
          className="w-full"
          allowClear
          showSearch
          filterOption={(input, option) =>
            (option?.label as string)
              ?.toLowerCase()
              .includes(input.toLowerCase())
          }
        >
          {options?.map((option) => (
            <Select.Option key={option.value} value={option.value}>
              {option.label}
            </Select.Option>
          ))}
        </Select>
      )}

      {type === "checkboxGroupField" && (
        <Checkbox.Group
          value={(value as any) || []}
          onChange={handleCheckboxGroupChange}
        >
          <Space direction="vertical">
            {options?.map((option) => (
              <Checkbox key={option.value} value={option.value}>
                {option.label}
              </Checkbox>
            ))}
          </Space>
        </Checkbox.Group>
      )}

      {type === "switchField" && (
        <Checkbox
          checked={(value as boolean) || false}
          onChange={handleCheckboxChange}
        >
          {label || "Switch"}
        </Checkbox>
      )}

      {type === "timeField" && (
        <TimePicker
          value={value as Dayjs}
          onChange={(date) => onChange?.(date)}
          className="w-full"
          defaultValue={dayjs()}
        />
      )}

      {type === "ratingField" && (
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Icon
              key={star}
              icon="mdi:star"
              className={`text-2xl cursor-pointer transition-colors ${
                star <= ((value as any) || 0)
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-300"
              }`}
              onClick={() => handleRatingChange(star)}
            />
          ))}
        </div>
      )}

      {type === "checkboxField" && (
        <Checkbox
          checked={(value as boolean) || false}
          onChange={handleCheckboxChange}
        >
          {label || "Checkbox"}
        </Checkbox>
      )}

      {type === "radioField" && (
        <Radio.Group value={value as string} onChange={handleRadioChange}>
          <Space direction="vertical">
            {options?.map((option) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      )}

      {type === "selectField" && (
        <Select
          value={(value as string) || undefined}
          onChange={(val) => onChange?.(val || "")}
          placeholder="Select an option"
          className="w-full"
          allowClear
        >
          {options?.map((option) => (
            <Select.Option key={option.value} value={option.value}>
              {option.label}
            </Select.Option>
          ))}
        </Select>
      )}

      {type === "fileField" && (
        <Upload
          beforeUpload={() => false}
          onChange={(info) => {
            if (info.file) {
              onChange?.(info.file.name);
            }
          }}
          showUploadList={false}
        >
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition-colors cursor-pointer">
            <Icon
              icon="mdi:upload"
              className="text-2xl mb-2 mx-auto text-gray-500"
            />
            <Text type="secondary">Click to upload file</Text>
          </div>
        </Upload>
      )}

      {type === "checkboxGrid" && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 rounded-lg bg-white">
            <thead>
              <tr>
                <th className="border border-gray-300 p-3 bg-gray-50 font-semibold text-left"></th>
                {gridColumns.map((column) => (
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
              {gridRows.map((row) => (
                <tr key={row.value}>
                  <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-left">
                    {row.label}
                  </td>
                  {gridColumns.map((column) => (
                    <td
                      key={column.value}
                      className="border border-gray-300 p-3 text-center"
                    >
                      <Checkbox
                        checked={
                          ((value as Record<string, string[]>) || {})[
                            row.value
                          ]?.includes(column.value) || false
                        }
                        onChange={(e) =>
                          handleGridCheckboxChange(
                            row.value,
                            column.value,
                            e.target.checked
                          )
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {type === "multipleChoiceGrid" && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 rounded-lg bg-white">
            <thead>
              <tr>
                <th className="border border-gray-300 p-3 bg-gray-50 font-semibold text-left"></th>
                {gridColumns.map((column) => (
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
              {gridRows.map((row) => (
                <tr key={row.value}>
                  <td className="border border-gray-300 p-3 bg-gray-50 font-medium text-left">
                    {row.label}
                  </td>
                  {gridColumns.map((column) => (
                    <td
                      key={column.value}
                      className="border border-gray-300 p-3 text-center"
                    >
                      <Radio
                        name={`grid-${row.value}`}
                        value={column.value}
                        checked={
                          ((value as Record<string, string>) || {})[
                            row.value
                          ] === column.value
                        }
                        onChange={() =>
                          handleGridRadioChange(row.value, column.value)
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
