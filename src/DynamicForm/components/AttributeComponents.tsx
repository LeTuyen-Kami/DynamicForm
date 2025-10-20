import {
  AllowClearAttribute,
  BorderedAttribute,
  DisabledAttribute,
  GridColumnsAttribute,
  GridRowsAttribute,
  GridSpanAttribute,
  AlignmentAttribute,
  TabIndexAttribute,
  AriaRoleAttribute,
  LabelAttribute,
  MaxAttribute,
  MaxLengthAttribute,
  MinAttribute,
  OptionsAttribute,
  PlaceholderAttribute,
  PrefixAttribute,
  ReadOnlyAttribute,
  RequiredAttribute,
  RowsAttribute,
  ShowCountAttribute,
  SizeAttribute,
  StatusAttribute,
  SuffixAttribute,
  ColorAttribute,
  BgColorAttribute,
  BorderColorAttribute,
} from "./attributes";
import { Collapse, Divider, Tabs } from "antd";
import { VariantAttribute } from "./attributes/VariantAttribute";
import { OptionTypeAttribute } from "./attributes/OptionTypeAttribute";
import { ButtonStyleAttribute } from "./attributes/ButtonStyleAttribute";
import { DirectionAttribute } from "./attributes/DirectionAttribute";
import { MaxCountAttribute } from "./attributes/MaxCountAttribute";
import { AcceptAttribute } from "./attributes/AcceptAttribute";
// Helper component để tạo nhóm thuộc tính với divider
const AttributeGroup = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <>
    <Divider orientation="left" plain className="text-xs text-gray-500">
      {title}
    </Divider>
    <div className="space-y-3">{children}</div>
  </>
);

const attributeComponents = {
  textField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Validation">
              <MaxLengthAttribute />
              <ShowCountAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
              <PrefixAttribute />
              <SuffixAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  emailField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  passwordField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  numberField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Validation">
              <MinAttribute />
              <MaxAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
              <PrefixAttribute />
              <SuffixAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  textareaField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Validation">
              <MaxLengthAttribute />
              <ShowCountAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
              <RowsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  selectField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Options">
              <OptionsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  dateField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  checkboxField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <ColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  radioField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Options">
              <OptionsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <ColorAttribute />
              <OptionTypeAttribute />
              <ButtonStyleAttribute />
              <DirectionAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  fileField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Validation">
              <MaxCountAttribute />
              <AcceptAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  phoneField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  autocompleteField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <PlaceholderAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Options">
              <OptionsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  checkboxGroupField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Options">
              <OptionsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <ColorAttribute />
              <DirectionAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  switchField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <ColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  timeField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
              <ReadOnlyAttribute />
              <AllowClearAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <VariantAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  ratingField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  checkboxGrid: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Grid Layout">
              <GridRowsAttribute />
              <GridColumnsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  multipleChoiceGrid: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Grid Layout">
              <GridRowsAttribute />
              <GridColumnsAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
              <ColorAttribute />
              <BgColorAttribute />
              <BorderColorAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
  colorpickerField: () => {
    const items = [
      {
        key: "basic",
        label: "Basic",
        children: (
          <div className="space-y-4">
            <LabelAttribute />
            <RequiredAttribute />
            <AttributeGroup title="Size">
              <SizeAttribute />
            </AttributeGroup>
            <AttributeGroup title="Behavior">
              <DisabledAttribute />
            </AttributeGroup>
          </div>
        ),
      },
      {
        key: "layout",
        label: "Layout",
        children: (
          <div className="space-y-4">
            <GridSpanAttribute />
            <AlignmentAttribute />
            <AttributeGroup title="Appearance">
              <StatusAttribute />
            </AttributeGroup>
            <AttributeGroup title="Accessibility">
              <TabIndexAttribute />
              <AriaRoleAttribute />
            </AttributeGroup>
          </div>
        ),
      },
    ];

    return <Tabs items={items} />;
  },
};

export default attributeComponents;
