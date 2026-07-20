import AnswerSection from "./AnswerSection";

export default function FaqAnswerSections({ items }) {
  return items.map(({ question, children }) => (
    <AnswerSection key={question} title={question}>
      {children}
    </AnswerSection>
  ));
}
