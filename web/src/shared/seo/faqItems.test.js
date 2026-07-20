import { createElement, Fragment } from "react";
import { describe, expect, it } from "vitest";
import { defineFaqItemsFromSections, toPlainText } from "./faqItems";

const AnswerSection = () => null;
const CustomList = () => null;

describe("FAQ item helpers", () => {
  it("extracts readable text from paragraphs, inline markup, and custom lists", () => {
    const content = createElement(
      Fragment,
      null,
      createElement(
        "p",
        null,
        "Read the ",
        createElement("a", { href: "/guide" }, "guide"),
        " first.",
      ),
      createElement(CustomList, {
        items: [
          createElement(
            Fragment,
            null,
            createElement("b", null, "Fast:"),
            " one click.",
          ),
          createElement(
            Fragment,
            null,
            createElement("b", null, "Useful:"),
            " clear output.",
          ),
        ],
      }),
    );

    expect(toPlainText(content)).toBe(
      "Read the guide first. Fast: one click. Useful: clear output.",
    );
  });

  it("derives question and plain answer data from rendered answer sections", () => {
    const sections = createElement(
      Fragment,
      null,
      createElement(
        AnswerSection,
        { title: "How does it work?" },
        createElement("p", null, "It uses the same JSX copy."),
      ),
    );

    expect(defineFaqItemsFromSections(sections)[0]).toMatchObject({
      question: "How does it work?",
      answer: "It uses the same JSX copy.",
    });
  });
});
