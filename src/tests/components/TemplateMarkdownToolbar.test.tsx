import { useEffect } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, expect, it, vi } from "vitest";
import { TemplateMarkdownToolbar } from "../../components/TemplateMarkdownToolbar";
import {
  MarkdownEditorProvider,
  useMarkdownEditorContext,
  type MarkdownEditorCommands,
} from "../../contexts/MarkdownEditorContext";

const CommandRegistrar = ({ commands }: { commands: MarkdownEditorCommands }) => {
  const { setCommands } = useMarkdownEditorContext();
  useEffect(() => {
    setCommands(commands);
  }, [commands, setCommands]);
  return null;
};

describe("TemplateMarkdownToolbar", () => {
  const makeCommands = (): MarkdownEditorCommands => ({
    toggleHeading1: vi.fn(),
    toggleHeading2: vi.fn(),
    toggleHeading3: vi.fn(),
    toggleBold: vi.fn(),
    toggleItalic: vi.fn(),
    toggleUnorderedList: vi.fn(),
    toggleOrderedList: vi.fn(),
    insertLink: vi.fn(),
    insertImage: vi.fn(),
  });

  it("disables all formatting buttons until editor commands are registered", () => {
    render(
      <MarkdownEditorProvider>
        <TemplateMarkdownToolbar />
      </MarkdownEditorProvider>
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(9);
    for (const button of buttons) {
      expect(button).toBeDisabled();
    }
  });

  it("invokes the matching editor command when each formatting button is clicked", () => {
    const commands = makeCommands();
    render(
      <MarkdownEditorProvider>
        <CommandRegistrar commands={commands} />
        <TemplateMarkdownToolbar />
      </MarkdownEditorProvider>
    );

    const cases: Array<[string, keyof MarkdownEditorCommands]> = [
      ["Heading 1", "toggleHeading1"],
      ["Heading 2", "toggleHeading2"],
      ["Heading 3", "toggleHeading3"],
      ["Bold", "toggleBold"],
      ["Italic", "toggleItalic"],
      ["Unordered list", "toggleUnorderedList"],
      ["Ordered list", "toggleOrderedList"],
      ["Insert link", "insertLink"],
      ["Insert image", "insertImage"],
    ];

    for (const [label, command] of cases) {
      fireEvent.click(screen.getByRole("button", { name: label }));
      expect(commands[command]).toHaveBeenCalledTimes(1);
    }
  });
});
