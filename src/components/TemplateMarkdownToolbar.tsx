import type { ReactNode } from "react";
import { Button } from "antd";
import {
  BoldOutlined,
  ItalicOutlined,
  LinkOutlined,
  OrderedListOutlined,
  PictureOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { useMarkdownEditorContext, type MarkdownEditorCommands } from "../contexts/MarkdownEditorContext";

interface ToolbarItem {
  key: keyof MarkdownEditorCommands;
  title: string;
  label?: string;
  icon?: ReactNode;
}

const TOOLBAR_ITEMS: readonly ToolbarItem[] = [
  { key: "toggleHeading1", title: "Heading 1", label: "H1" },
  { key: "toggleHeading2", title: "Heading 2", label: "H2" },
  { key: "toggleHeading3", title: "Heading 3", label: "H3" },
  { key: "toggleBold", title: "Bold", icon: <BoldOutlined /> },
  { key: "toggleItalic", title: "Italic", icon: <ItalicOutlined /> },
  { key: "toggleUnorderedList", title: "Unordered list", icon: <UnorderedListOutlined /> },
  { key: "toggleOrderedList", title: "Ordered list", icon: <OrderedListOutlined /> },
  { key: "insertLink", title: "Insert link", icon: <LinkOutlined /> },
  { key: "insertImage", title: "Insert image", icon: <PictureOutlined /> },
];

export const TemplateMarkdownToolbar = () => {
  const { commands: markdownEditorCommands } = useMarkdownEditorContext();

  return (
    <div className="markdown-toolbar" role="toolbar" aria-label="Formatting">
      {TOOLBAR_ITEMS.map(({ key, title, label, icon }) => (
        <Button
          key={key}
          type="text"
          size="small"
          className="markdown-toolbar-button"
          icon={icon}
          disabled={!markdownEditorCommands}
          onClick={() => markdownEditorCommands?.[key]?.()}
          title={title}
          aria-label={title}
        >
          {label}
        </Button>
      ))}
    </div>
  );
};


