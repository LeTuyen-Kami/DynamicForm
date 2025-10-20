import { Input } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { textareaFieldEntity } from "../../entities/textarea-field";
import z, { ZodError } from "zod";

const { TextArea } = Input;

export const TextareaFieldEntity = createEntityComponent(
  textareaFieldEntity,
  (props) => {
    const id = `${props.entity.id}-textarea-field`;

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
        <TextArea
          id={id}
          name={id}
          value={props.entity.value ?? ""}
          onChange={(e) => props.setValue(e.target.value)}
          placeholder={props.entity.attributes.placeholder}
          rows={props.entity.attributes.rows}
          size={props.entity.attributes.size ?? "middle"}
          disabled={props.entity.attributes.disabled ?? false}
          readOnly={props.entity.attributes.readOnly ?? false}
          showCount={props.entity.attributes.showCount ?? false}
          maxLength={props.entity.attributes.maxLength}
          status={
            props.entity.attributes.status ||
            (props.entity.error ? "error" : undefined)
          }
          variant={props.entity.attributes.variant ?? "outlined"}
          tabIndex={tabIndex}
          role={ariaRole}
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
