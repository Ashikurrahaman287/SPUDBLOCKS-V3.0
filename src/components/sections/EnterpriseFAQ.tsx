const questions = [
  ["What services does SPUDBLOCKS provide?", "SPUDBLOCKS focuses on AI and automation, software engineering, and cybersecurity. The right scope depends on the goals and requirements of each project."],
  ["What industries does SPUDBLOCKS work with?", "The website identifies potential target sectors, including financial services, retail, healthcare, education, SaaS, and startups. These are not claims of established client experience."],
  ["How does a typical project engagement work?", "The process starts by understanding the challenge, then shaping strategy and architecture, engineering the solution, testing it, and discussing launch and ongoing improvement."],
  ["Can SPUDBLOCKS work with existing products and infrastructure?", "That can be explored during an initial project discussion. The appropriate approach depends on the existing product, technical context, and agreed scope."],
  ["How does SPUDBLOCKS approach security?", "Security-conscious design, responsible data handling, and system reliability are treated as engineering considerations. Specific controls and obligations should be agreed for each engagement."],
  ["Is ongoing technical support available?", "Support requirements can be discussed as part of project scoping. Availability and service commitments should be confirmed for each engagement."],
  ["How can a business discuss a project or partnership?", "Use the contact page to start a conversation about a project, technical need, or potential partnership."],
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
