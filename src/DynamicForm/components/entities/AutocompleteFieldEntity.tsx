import { AutoComplete } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { autocompleteFieldEntity } from "../../entities/autocomplete-field";
import z, { ZodError } from "zod";

export const AutocompleteFieldEntity = createEntityComponent(
  autocompleteFieldEntity,
  (props) => {
    const id = `${props.entity.id}-autocomplete-field`;

    const gridSpan = props.entity.attributes.gridSpan || 1;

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
        <AutoComplete
          id={id}
          variant={props.entity.attributes.variant ?? "outlined"}
          value={props.entity.value || undefined}
          onChange={(val) => props.setValue(val || "")}
          placeholder={
            props.entity.attributes.placeholder || "Type to search..."
          }
          className="w-full"
          allowClear={props.entity.attributes.allowClear ?? false}
          showSearch
          disabled={props.entity.attributes.disabled ?? false}
          size={props.entity.attributes.size ?? "middle"}
          status={
            props.entity.attributes.status ||
            (props.entity.error ? "error" : undefined)
          }
          filterOption={(input, option) =>
            (option?.label as string)
              ?.toLowerCase()
              .includes(input.toLowerCase())
          }
        >
          {props.entity.attributes.options?.map((option) => (
            <AutoComplete.Option key={option.value} value={option.value}>
              {option.label}
            </AutoComplete.Option>
          ))}
        </AutoComplete>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
