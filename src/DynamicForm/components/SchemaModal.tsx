import React from "react";
import { Modal, Button, Space, Typography, message, Radio } from "antd";
import { Icon } from "@iconify/react";

type SchemaModalProps = {
  open: boolean;
  onClose: () => void;
  schema: unknown;
  fileBaseName?: string; // used for download filename
};

const { Text } = Typography;

export const SchemaModal: React.FC<SchemaModalProps> = ({
  open,
  onClose,
  schema,
  fileBaseName = "form",
}) => {
  const [formatMode, setFormatMode] = React.useState<"format" | "compact">(
    "format"
  );

  const jsonString = React.useMemo(() => {
    const replacer: any = null;
    const space = formatMode === "format" ? 2 : 0;
    return JSON.stringify(schema, replacer, space);
  }, [schema, formatMode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      message.success("Schema copied to clipboard");
    } catch {
      message.error("Failed to copy schema");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileBaseName.replace(/\s+/g, "_")}_schema.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal
      open={open}
      centered
      onCancel={onClose}
      title={
        <div className="flex items-center gap-2">
          <Icon icon="mdi:code-json" />
          <Text strong>Generated Schema</Text>
        </div>
      }
      width={720}
      footer={
        <Space>
          <Button icon={<Icon icon="mdi:content-copy" />} onClick={handleCopy}>
            Copy
          </Button>
          <Button icon={<Icon icon="mdi:download" />} onClick={handleDownload}>
            Download
          </Button>
          <Button type="primary" onClick={onClose}>
            Close
          </Button>
        </Space>
      }
    >
      <div className="flex items-center justify-end mb-3">
        <Radio.Group
          optionType="button"
          value={formatMode}
          onChange={(e) => setFormatMode(e.target.value)}
        >
          <Radio value="format">Format</Radio>
          <Radio value="compact">Compact</Radio>
        </Radio.Group>
      </div>
      <pre className="bg-gray-50 border border-gray-200 rounded p-4 overflow-x-auto text-xs leading-relaxed max-h-[60vh] overflow-y-auto">
        {jsonString}
      </pre>
    </Modal>
  );
};

export default SchemaModal;
