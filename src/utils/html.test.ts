import { describe, expect, it } from "vitest";

import { getPlainText } from "./html";

describe("getPlainText", () => {
  it("returns plain text unchanged", () => {
    expect(getPlainText("Visa Application")).toBe("Visa Application");
  });

  it("removes nested HTML formatting tags", () => {
    expect(getPlainText("<p>Hello <strong><em>world</em></strong></p>")).toBe(
      "Hello world",
    );
  });

  it("preserves spaces between paragraphs", () => {
    expect(getPlainText("<p>First paragraph</p><p>Second paragraph</p>")).toBe(
      "First paragraph Second paragraph",
    );
  });

  it("preserves spaces between list items", () => {
    expect(getPlainText("<ul><li>Salary</li><li>Position</li></ul>")).toBe(
      "Salary Position",
    );
  });

  it("replaces line breaks with spaces", () => {
    expect(getPlainText("<p>Hello<br>world</p>")).toBe("Hello world");
  });

  it("normalizes whitespace", () => {
    expect(getPlainText("  Hello   world  ")).toBe("Hello world");
  });

  it("decodes HTML entities", () => {
    expect(getPlainText("<p>Salary &amp; benefits</p>")).toBe(
      "Salary & benefits",
    );
  });

  it.each(["", "   ", "<p></p>", "<p>&nbsp;</p>", "<p><br></p>"])(
    "returns an empty string for input %j",
    (input) => {
      expect(getPlainText(input)).toBe("");
    },
  );
});
