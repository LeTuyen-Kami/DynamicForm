import { Select } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { selectFieldEntity } from "../../entities/select-field";
import z, { ZodError } from "zod";

export const SelectFieldEntity = createEntityComponent(
  selectFieldEntity,
  (props) => {
    const id = `${props.entity.id}-select-field`;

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
        <Select
          id={id}
          value={props.entity.value ?? undefined}
          onChange={(value) => props.setValue(value)}
          placeholder="Select an option"
          className="w-full"
          options={props.entity.attributes.options}
          size={props.entity.attributes.size ?? "middle"}
          disabled={props.entity.attributes.disabled ?? false}
          allowClear={props.entity.attributes.allowClear ?? false}
          status={
            props.entity.attributes.status ||
            (props.entity.error ? "error" : undefined)
          }
          variant={props.entity.attributes.variant ?? "outlined"}
        />
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
