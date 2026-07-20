import { isValidElement } from "react";

const blockElements = new Set([
  "article",
  "br",
  "div",
  "li",
  "ol",
  "p",
  "section",
  "ul",
]);

function extractText(node) {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }

  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }

  if (!isValidElement(node)) {
    return "";
  }

  const { children, items } = node.props;
  const content = Array.isArray(items)
    ? items.map(extractText).join(" ")
    : extractText(children);

  return blockElements.has(node.type) ? `${content} ` : content;
}

export function toPlainText(node) {
  return extractText(node)
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

export function defineFaqItems(items) {
  return Object.freeze(
    items.map((item) => {
      const question = item.question?.trim();
      const answer = (item.answer || toPlainText(item.children)).trim();

      if (!question || !answer) {
        throw new Error("FAQ items must include a question and an answer");
      }

      return Object.freeze({ ...item, question, answer });
    }),
  );
}

export function defineFaqItemsFromSections(content) {
  const sections = isValidElement(content) ? content.props.children : content;

  return defineFaqItems(
    (Array.isArray(sections) ? sections : [sections])
      .filter(isValidElement)
      .map((section) => ({
        question: section.props.title,
        children: section.props.children,
      })),
  );
}
