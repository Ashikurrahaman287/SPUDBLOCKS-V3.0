import { Reveal } from "@/components/motion/Reveal";

const stacks = [
  {
    title: "AI & Automation",
    items: ["OpenAI / LLM Orchestration", "LangChain", "Python", "PyTorch", "Vector Databases", "Automated Pipelines"],
  },
  {
    title: "Software Engineering",
    items: ["Next.js", "React", "TypeScript", "Node.js", "Go", "PostgreSQL", "Supabase"],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Google Cloud", "Vercel", "Docker", "Linux", "Edge CDN"],
  },
  {
    title: "Security & Auditing",
    items: ["OWASP ZAP", "Burp Suite", "OAuth2 / JWT", "Zero-Trust IAM", "End-to-End Encryption"],
  },
];

export function TechStack() {
  return (
    <section className="tech-stack-section" id="built-with" aria-labelledby="tech-stack-title">
      <div className="section-heading">
        <p className="eyebrow">Built With</p>
        <h2 id="tech-stack-title">Tools chosen for the job.</h2>
        <p>Our engineering toolkit spans applied AI, software delivery, cloud infrastructure, and security.</p>
      </div>
      <div className="tech-stack-grid">
        {stacks.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.06}>
            <section className="tech-stack-group" aria-label={category.title}>
              <p className="tech-stack-index">0{index + 1}</p>
              <h3>{category.title}</h3>
              <ul>
                {category.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
