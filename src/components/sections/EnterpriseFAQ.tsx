const questions = [
  ["Who owns the intellectual property and source code?", "Under the proposed engagement terms, project-specific intellectual property and source code transfer to the client upon milestone completion, as defined in the signed NDA and MSA."],
  ["How do you handle security and compliance during development?", "Security is considered throughout delivery, from threat modeling and role-based access control architecture to automated OWASP testing before deployment. Specific compliance obligations are agreed per engagement."],
  ["What time zones and communication workflows do you support?", "Spudblocks is based in Dhaka and can arrange US/EU overlap hours. The proposed workflow is async-first, using agreed tools such as Slack, Linear or Jira, and GitHub, with weekly sprint demos where appropriate."],
  ["Can you audit or scale an existing codebase rather than building from scratch?", "Yes. Engagements can cover architecture reviews, security remediation, and performance refactoring for existing SaaS and FinTech systems."],
  ["What happens after deployment?", "Post-launch support can include agreed maintenance, infrastructure monitoring, and iterative feature work. Scope and any service-level commitments are defined in the engagement agreement."],
] as const;

export function EnterpriseFAQ() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="faq-heading">
        <p className="eyebrow">Enterprise FAQ</p>
        <h2 id="faq-title">Clear answers before we build.</h2>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer], index) => (
          <details className="faq-item" key={question}>
            <summary><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
