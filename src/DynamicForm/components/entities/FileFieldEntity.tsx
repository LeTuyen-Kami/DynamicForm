import { Upload, Typography } from "antd";
import { createEntityComponent } from "@coltorapps/builder-react";
import { fileFieldEntity } from "../../entities/file-field";
import { Icon } from "@iconify/react";
import z, { ZodError } from "zod";

const { Text } = Typography;

const { Dragger } = Upload;

export const FileFieldEntity = createEntityComponent(
  fileFieldEntity,
  (props) => {
    const id = `${props.entity.id}-file-field`;

    const gridSpan = props.entity.attributes.gridSpan || 1;
    const alignment = props.entity.attributes.alignment || "left";

    // Calculate grid span class
    const spanClass = `col-span-${gridSpan}`;

    // Alignment classes
    const alignmentClass =
      {
        left: "items-start",
        center: "items-center",
        right: "items-end",
      }[alignment] || "items-start";

    return (
      <div className={`${spanClass} space-y-1 flex flex-col ${alignmentClass}`}>
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-700"
          style={{
            color: props.entity.attributes.color,
          }}
        >
          {props.entity.attributes.label}
          {props.entity.attributes.required?.enabled && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
        <Dragger
          id={id}
          name={id}
          defaultFileList={props.entity.value ?? []}
          beforeUpload={() => false}
          maxCount={props.entity.attributes.maxCount ?? 1}
          onChange={(info) => {
            try {
              props.setValue(info?.fileList ?? []);
            } catch (_) {}
          }}
          // showUploadList={false}
          disabled={props.entity.attributes.disabled ?? false}
          className="w-full"
          accept={props.entity.attributes.accept ?? "*"}
        >
          <div
            className="text-center hover:border-blue-500 transition-colors cursor-pointer w-full"
            style={{
              backgroundColor: props.entity.attributes.bgColor,
              borderColor:
                (props.entity.error instanceof ZodError && "#ef4444") ||
                props.entity.attributes.borderColor ||
                "#d1d5db",
              color: props.entity.attributes.color,
            }}
          >
            <Icon
              icon="mdi:upload"
              className="text-2xl mb-2 mx-auto"
              style={{
                color: props.entity.attributes.color || "#6b7280",
              }}
            />
            <Text
              type="secondary"
              style={{
                color: props.entity.attributes.color,
              }}
            >
              Click to upload file or drag and drop
            </Text>
          </div>
        </Dragger>
        {props.entity.error instanceof ZodError ? (
          <div className="text-red-500 text-xs">
            {z.treeifyError(props.entity.error).errors?.[0]}
          </div>
        ) : null}
      </div>
    );
  }
);
