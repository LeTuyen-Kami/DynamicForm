import { Select } from "antd";
import { createAttributeComponent } from "@coltorapps/builder-react";
import { acceptAttribute } from "../../attributes/accept";

export const AcceptAttribute = createAttributeComponent(
  acceptAttribute,
  (props) => {
    const id = `${props.entity.id}-${props.attribute.name}`;

    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          Accept
        </label>
        <Select
          id={id}
          value={props.attribute.value ?? "*"}
          onChange={(value) => props.setValue(value)}
          className="w-full"
          options={[
            { label: "Image", value: "image/*" },
            { label: "Video", value: "video/*" },
            { label: "Audio", value: "audio/*" },
            { label: "Document", value: "application/pdf" },
            { label: "All", value: "*" },
          ]}
          placeholder="Select accept"
          allowClear
          showSearch
          filterOption={(input, option) =>
            (option?.label as string)
              ?.toLowerCase()
              .indexOf(input.toLowerCase()) >= 0
          }
        />
        {props.attribute.error ? (
          <div className="text-red-500 text-xs">
            {String(props.attribute.error)}
          </div>
        ) : null}
      </div>
    );
  }
);
