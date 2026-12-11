import type { ReactNode } from "react";
import { Section } from "@/components/ui";
import { indianLawyersChooseQaItems } from "@/lib/indian-lawyers-choose-qa";

type IndianLawyersHowToChooseSectionProps = {
  title: string;
  lead: ReactNode;
  afterLead?: ReactNode;
};

export function IndianLawyersHowToChooseSection({
  title,
  lead,
  afterLead,
}: IndianLawyersHowToChooseSectionProps) {
  return (
    <Section tone="warm" id="how-to-choose" className="hub-lawyer-choose-section">
      <div className="contact-intro-grid geelong-how-to-choose-grid hub-lawyer-choose-grid">
        <div className="contact-intro-main hub-lawyer-choose-intro">
          <h2>{title}</h2>
          <div className="hub-lawyer-choose-intro__copy">{lead}</div>
          {afterLead}
        </div>
        <div className="geelong-choose-panel hub-lawyer-choose-panel">
          <p className="hub-lawyer-choose-panel__label">Questions to ask at the first call</p>
          <ul className="hub-lawyer-choose-qa">
            {indianLawyersChooseQaItems.map((point) => (
              <li key={point.title} className="hub-lawyer-choose-qa__item">
                <span className="hub-lawyer-choose-qa__mark" aria-hidden="true">
                  ✓
                </span>
                <div className="hub-lawyer-choose-qa__copy">
                  <p className="hub-lawyer-choose-qa__question">{point.title}</p>
                  <p className="hub-lawyer-choose-qa__answer">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}