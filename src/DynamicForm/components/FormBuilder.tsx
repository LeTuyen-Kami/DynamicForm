import {
  BuilderEntities,
  BuilderEntityAttributes,
  InterpreterEntities,
  useBuilderStore,
  useBuilderStoreData,
  useInterpreterStore,
} from "@coltorapps/builder-react";
import type {
  DragEndEvent,
  DragStartEvent,
  UniqueIdentifier,
} from "@dnd-kit/core";
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  rectIntersection,
  useSensor,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Icon } from "@iconify/react";
import { Button, Card, Dropdown, Input, Space, Typography } from "antd";
import React, { useState } from "react";
import { formBuilder } from "../builder";

import { ElementsPanel } from "./ElementsPanel";
import {
  AutocompleteFieldEntity,
  CheckboxFieldEntity,
  CheckboxGridEntity,
  CheckboxGroupFieldEntity,
  DateFieldEntity,
  EmailFieldEntity,
  FileFieldEntity,
  MultipleChoiceGridEntity,
  NumberFieldEntity,
  PasswordFieldEntity,
  PhoneFieldEntity,
  RadioFieldEntity,
  RatingFieldEntity,
  SelectFieldEntity,
  SwitchFieldEntity,
  TextareaFieldEntity,
  TextFieldEntity,
  TimeFieldEntity,
} from "./entities";
import { ColorPickerFieldEntity } from "./entities/ColorPickerEntity";
import { SortableItem } from "./SortableItem";
import attributeComponents from "./AttributeComponents";
// import { MoreOutlined } from "@ant-design/icons";
import { SchemaModal } from "./SchemaModal";

const { Title, Text } = Typography;
const { TextArea } = Input;

// Entity components mapping
const entityComponents = {
  textField: TextFieldEntity,
  emailField: EmailFieldEntity,
  passwordField: PasswordFieldEntity,
  numberField: NumberFieldEntity,
  textareaField: TextareaFieldEntity,
  selectField: SelectFieldEntity,
  dateField: DateFieldEntity,
  checkboxField: CheckboxFieldEntity,
  radioField: RadioFieldEntity,
  fileField: FileFieldEntity,
  phoneField: PhoneFieldEntity,
  autocompleteField: AutocompleteFieldEntity,
  checkboxGroupField: CheckboxGroupFieldEntity,
  switchField: SwitchFieldEntity,
  timeField: TimeFieldEntity,
  ratingField: RatingFieldEntity,
  checkboxGrid: CheckboxGridEntity,
  multipleChoiceGrid: MultipleChoiceGridEntity,
  colorpickerField: ColorPickerFieldEntity,
};

// Attribute components mapping

export const FormBuilder: React.FC = () => {
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [formTitle, setFormTitle] = useState<string>("New Form");
  const [formDescription, setFormDescription] = useState<string>("");
  const [isSchemaModalOpen, setIsSchemaModalOpen] = useState<boolean>(false);
  const [previewSchema, setPreviewSchema] = useState<any>({
    entities: {},
    root: [],
  });
  const [trigger, setTrigger] = useState<number>(0);

  const [savedData, setSavedData] = useState<any>({});

  // Initialize builder store
  const builderStore = useBuilderStore(formBuilder, {
    events: {
      onEntityDeleted(payload) {
        if (payload.entity.id === activeId) {
          setActiveId(null);
        }
      },
    },
  });

  const data = useBuilderStoreData(builderStore, (events) => {
    console.log("events", events);
    return true;
  });

  console.log("data", data);

  const interpreterStore = useInterpreterStore(formBuilder, previewSchema, {
    events: {
      onEntityValueUpdated(payload) {
        void interpreterStore.validateEntityValue(payload.entityId);
      },
    },
  });
  // Get builder store data with event filtering for better performance
  const {
    schema: { root },
  } = useBuilderStoreData(builderStore, (events) =>
    events.some((event) => event.name === "RootUpdated")
  );

  // Get full builder data for other purposes
  const builderData = useBuilderStoreData(builderStore);

  // Mouse sensor for drag and drop
  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 10,
    },
  });

  const fieldTypes = [
    { type: "textField", label: "Text Input", icon: "mdi:text-box" },
    { type: "emailField", label: "Email", icon: "mdi:email" },
    { type: "passwordField", label: "Password", icon: "mdi:lock" },
    { type: "numberField", label: "Number", icon: "mdi:numeric" },
    { type: "textareaField", label: "Text Area", icon: "mdi:text" },
    { type: "selectField", label: "Select", icon: "mdi:menu-down" },
    { type: "dateField", label: "Date", icon: "mdi:calendar" },
    { type: "checkboxField", label: "Checkbox", icon: "mdi:checkbox-marked" },
    { type: "radioField", label: "Radio", icon: "mdi:radiobox-marked" },
    { type: "fileField", label: "File Upload", icon: "mdi:upload" },
    { type: "phoneField", label: "Phone", icon: "mdi:phone" },
    { type: "autocompleteField", label: "Autocomplete", icon: "mdi:magnify" },
    {
      type: "checkboxGroupField",
      label: "Checkbox Group",
      icon: "mdi:checkbox-multiple-marked",
    },
    { type: "switchField", label: "Switch", icon: "mdi:toggle-switch" },
    { type: "timeField", label: "Time", icon: "mdi:clock" },
    { type: "ratingField", label: "Rating", icon: "mdi:star" },
    { type: "checkboxGrid", label: "Checkbox Grid", icon: "mdi:grid" },
    {
      type: "multipleChoiceGrid",
      label: "Multiple Choice Grid",
      icon: "mdi:grid-large",
    },
    {
      type: "colorpickerField",
      label: "Color Picker",
      icon: "mdi:palette",
    },
  ];

  const addField = (entityType: string) => {
    const fieldType = fieldTypes.find((f) => f.type === entityType);

    // Create default attributes based on field type
    const defaultAttributes: any = {
      label: fieldType?.label || "Field",
      required: { enabled: false, errorMessage: "" },
      gridSpan: 12,
      alignment: "left",
    };

    // Add placeholder for text-based fields
    if (
      [
        "textField",
        "textareaField",
        "numberField",
        "emailField",
        "passwordField",
        "phoneField",
        "autocompleteField",
      ].includes(entityType)
    ) {
      defaultAttributes.placeholder = "Enter value";
    }

    // Add placeholder for date field
    if (entityType === "dateField") {
      defaultAttributes.placeholder = "Select date";
    }

    // Add options for select/radio/checkbox group/autocomplete fields
    if (
      [
        "selectField",
        "radioField",
        "checkboxGroupField",
        "autocompleteField",
      ].includes(entityType)
    ) {
      defaultAttributes.options = [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
      ];
    }

    // Add rows for textarea
    if (entityType === "textareaField") {
      defaultAttributes.rows = 3;
    }

    // Add min/max for number fields
    if (entityType === "numberField") {
      defaultAttributes.min = 0;
      defaultAttributes.max = 100;
    }

    // Add grid rows and columns for grid fields
    if (entityType === "checkboxGrid" || entityType === "multipleChoiceGrid") {
      defaultAttributes.gridRows = [
        { label: "Row 1", value: "row1" },
        { label: "Row 2", value: "row2" },
      ];
      defaultAttributes.gridColumns = [
        { label: "Column 1", value: "col1" },
        { label: "Column 2", value: "col2" },
      ];
    }

    // Add entity and get the created entity instance
    const entity = builderStore.addEntity({
      type: entityType as any,
      attributes: defaultAttributes,
    });

    // Auto-select the newly created field to show properties
    if (entity && entity.id) {
      setActiveId(entity.id);
    }
  };

  const selectEntity = (entityId: string) => {
    setActiveId(entityId);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveId(null);

    if (!over || typeof active.id !== "string") return;

    // Find the index where the item should be placed
    const overIndex = root.findIndex((id: string) => id === over.id);

    if (overIndex !== -1) {
      // Use setEntityIndex to move the entity to the new position
      builderStore.setEntityIndex(active.id, overIndex);
    }
  };

  const generateSchema = () => {
    return {
      formTitle,
      formDescription,
      schema: builderStore.getData(),
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all entities before submission
    await interpreterStore.validateEntitiesValues();

    // Check if there are any validation errors
    const errors = interpreterStore.getEntitiesErrors();
    const hasErrors = Object.keys(errors).length > 0;

    if (hasErrors) {
      console.log("Form has validation errors:", errors);
      return; // Stop submission if there are errors
    }

    const data = Object.entries(interpreterStore.getData().entitiesValues)?.map(
      ([key, value]) => ({
        [previewSchema.entities[key].attributes.label]: value,
      })
    );
    console.log(data);
  };

  const handleFormTitleChange = (value: string) => {
    setFormTitle(value);
  };

  const handleFormDescriptionChange = (value: string) => {
    setFormDescription(value);
  };

  const resetForm = () => {
    setSavedData(builderStore.getData());

    setFormTitle("New Form");
    setFormDescription("");
    root.forEach((entityId: string) => {
      builderStore?.deleteEntity(entityId);
    });
    setActiveId(null);
    // Ensure preview mode schema is also cleared so Interpreter resets correctly
    setPreviewSchema({ entities: {}, root: [] } as any);
    // Exit preview mode and force remount of preview interpreter
    setIsPreviewMode(false);
  };

  const exportFormSchema = () => {
    const schema = generateSchema();
    const dataStr = JSON.stringify(schema, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${formTitle.replace(/\s+/g, "_")}_schema.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const openSchemaModal = () => {
    setIsSchemaModalOpen(true);
  };

  const closeSchemaModal = () => {
    setIsSchemaModalOpen(false);
  };

  const importFormSchema = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "application/json";
    fileInput.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result as string);
          console.log("parsed", parsed);

          // Expected structure: { formTitle, formDescription, schema }
          const nextTitle = parsed?.formTitle ?? "Imported Form";
          const nextDescription = parsed?.formDescription ?? "";
          const nextSchema = parsed?.schema ?? parsed; // fallback: raw schema

          resetForm();

          setIsPreviewMode(false);

          // Update local UI state
          setFormTitle(nextTitle);
          setFormDescription(nextDescription);

          if (nextSchema?.schema) {
            console.log("nextSchema", nextSchema);

            builderStore?.setData(nextSchema);
            setTrigger(trigger + 1);
          }

          // Exit preview to avoid stale interpreter until user toggles
        } catch (err) {
          console.error("Failed to import schema", err);
        }
      };
      reader.readAsText(file);
    };
    fileInput.click();
  };

  console.log("render", trigger);

  return (
    <div>
      {/* Form Controls */}
      <div className="mb-4 flex justify-between items-center">
        <Space.Compact>
          <Button
            onClick={() => {
              const newSchema = builderStore.getSchema();
              setIsPreviewMode(!isPreviewMode);
              setPreviewSchema(newSchema);
            }}
            icon={<Icon icon={isPreviewMode ? "mdi:pencil" : "mdi:eye"} />}
          >
            {isPreviewMode ? "Edit Mode" : "Preview Mode"}
          </Button>
          <Dropdown
            menu={{
              items: [
                {
                  key: "open",
                  label: "Open Schema",
                  icon: <Icon icon="mdi:code-json" />,
                  onClick: openSchemaModal,
                },
                {
                  key: "export",
                  label: "Export Schema",
                  icon: <Icon icon="mdi:download" />,
                  onClick: exportFormSchema,
                },

                {
                  key: "import",
                  label: "Import Schema",
                  icon: <Icon icon="mdi:upload" />,
                  onClick: importFormSchema,
                },
                {
                  key: "reset",
                  label: "Reset Form",
                  icon: <Icon icon="mdi:refresh" />,
                  onClick: resetForm,
                  danger: true,
                },
              ],
            }}
            trigger={["click"]}
            placement="bottom"
          >
            <Button icon={<Icon icon="mdi:dots-vertical" />} />
          </Dropdown>
        </Space.Compact>
        <div className="text-sm text-gray-500">
          Fields: {root.length} | Title: {formTitle}
        </div>
      </div>

      {!isPreviewMode ? (
        <div className="grid grid-cols-12 gap-4">
          {/* Add Element Panel */}
          <div className="col-span-3">
            <ElementsPanel fieldTypes={fieldTypes} onAddField={addField} />
          </div>

          {/* Form Preview with Drag & Drop */}
          <div className="col-span-6">
            <Card
              title="Form Preview"
              className="h-fit min-h-[400px]"
              size="small"
            >
              <div className="space-y-4">
                {/* Form Information Section */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <Title level={4} className="text-center mb-4 text-gray-700">
                    Form Information
                  </Title>

                  <div className="space-y-3">
                    <div>
                      <Text strong className="text-gray-600 mb-1 block">
                        Form Title
                      </Text>
                      <Input
                        value={formTitle}
                        onChange={(e) => handleFormTitleChange(e.target.value)}
                        placeholder="Enter form title"
                        className="bg-white"
                      />
                    </div>

                    <div>
                      <Text strong className="text-gray-600 mb-1 block">
                        Form Description (Optional)
                      </Text>
                      <TextArea
                        value={formDescription}
                        onChange={(e) =>
                          handleFormDescriptionChange(e.target.value)
                        }
                        placeholder="Enter a brief description of your form..."
                        rows={3}
                        className="bg-white"
                      />
                    </div>
                  </div>
                </div>

                {root.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 italic">
                    <Text type="secondary">
                      Click "Add Field" above or use the Elements Panel to get
                      started!
                    </Text>
                  </div>
                ) : (
                  <DndContext
                    id="dnd"
                    sensors={[mouseSensor]}
                    collisionDetection={rectIntersection}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext
                      id="sortable"
                      items={Array.from(root)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div
                        className={`grid gap-4`}
                        // style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
                      >
                        <BuilderEntities
                          builderStore={builderStore}
                          components={entityComponents}
                        >
                          {(props) => (
                            <SortableItem
                              key={props.entity.id}
                              id={props.entity.id}
                              isActive={activeId === props.entity.id}
                              onSelect={selectEntity}
                              onDelete={(id) => builderStore.deleteEntity(id)}
                              onCopy={(id) => builderStore.cloneEntity(id)}
                              fieldLabel={props.entity.attributes.label}
                              gridSpan={
                                (props?.entity?.attributes as any)?.gridSpan ||
                                12
                              }
                            >
                              {props.children}
                            </SortableItem>
                          )}
                        </BuilderEntities>
                      </div>
                    </SortableContext>

                    <DragOverlay>
                      {activeId ? (
                        <div className="bg-white border-2 border-blue-500 rounded-lg shadow-2xl p-4 opacity-95 transform rotate-1 scale-105">
                          <div className="flex items-center gap-3">
                            <Icon
                              icon="mdi:drag-horizontal"
                              className="text-blue-500"
                            />
                            <Text strong className="text-blue-600">
                              {(builderData as any).entities?.[
                                activeId as string
                              ]?.attributes?.label || "Field"}
                            </Text>
                          </div>
                        </div>
                      ) : null}
                    </DragOverlay>
                  </DndContext>
                )}

                {/* Add Field Button */}
                <div className="flex justify-center">
                  <Dropdown
                    menu={{
                      items: fieldTypes.map((fieldType) => ({
                        key: fieldType.type,
                        label: (
                          <div className="flex items-center gap-2">
                            <Icon icon={fieldType.icon} />
                            {fieldType.label}
                          </div>
                        ),
                        onClick: () => addField(fieldType.type),
                      })),
                    }}
                    trigger={["click"]}
                    placement="bottom"
                  >
                    <Button
                      type="dashed"
                      size="large"
                      icon={<Icon icon="mdi:plus" />}
                      className="w-full"
                    >
                      Add Field
                    </Button>
                  </Dropdown>
                </div>
              </div>
            </Card>
          </div>

          {/* Properties Panel */}
          {/* <div className="col-span-3">
            {activeId ? (
              <BuilderEntityAttributes
                builderStore={builderStore}
                components={attributeComponents}
                entityId={activeId as string}
              />
            ) : (
              <Card
                title="Properties"
                className="h-fit min-h-[400px]"
                size="small"
              >
                <div className="text-center py-8 text-gray-500 italic">
                  <Text type="secondary">
                    Select a field to edit its properties
                  </Text>
                </div>
              </Card>
            )}
          </div> */}
          <Card
            title="Properties"
            className="h-fit min-h-[400px] col-span-3"
            size="small"
          >
            {activeId ? (
              <BuilderEntityAttributes
                builderStore={builderStore}
                components={attributeComponents}
                entityId={activeId as string}
              />
            ) : (
              <div className="text-center py-8 text-gray-500 italic">
                <Text type="secondary">
                  Select a field to edit its properties
                </Text>
              </div>
            )}
          </Card>
        </div>
      ) : (
        /* Preview Mode */
        <div className=" mx-auto grid grid-cols-12">
          <Card className="min-h-[500px] col-span-6 col-start-4" size="small">
            <Title level={4} className="text-center mb-4 text-gray-700">
              {formTitle}
            </Title>

            {formDescription && (
              <div className="w-full text-center">
                <Text type="secondary" className="text-sm text-center w-full">
                  {formDescription}
                </Text>
              </div>
            )}

            {root.length === 0 ? (
              <div className="text-center py-12 text-gray-500 italic">
                <Icon
                  icon="mdi:form-select"
                  className="text-4xl mb-4 mx-auto"
                />
                <Text type="secondary">
                  No fields to preview. Switch to edit mode to add fields.
                </Text>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div
                  className={`grid gap-4`}
                  style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
                >
                  <InterpreterEntities
                    interpreterStore={interpreterStore}
                    components={entityComponents}
                  />
                </div>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  className="mt-6"
                >
                  Submit Form
                </Button>
              </form>
            )}
          </Card>
        </div>
      )}

      {/* Schema Output */}
      <SchemaModal
        open={isSchemaModalOpen}
        onClose={closeSchemaModal}
        schema={generateSchema()}
        fileBaseName={formTitle}
      />
    </div>
  );
};
