import { Reveal } from "@/components/motion/Reveal";

const testimonials = [
  {
    quote: "Ashikur has been instrumental in scaling our exchange to serve 220K+ active community members. His strategic leadership and ability to build partnerships have been game-changing for our platform.",
    name: "Katherine",
    role: "Managing Director",
    organization: "Tapbit",
  },
  {
    quote: "Ashikur has an exceptional ability to identify blockchain opportunities and turn them into sustainable business growth. His strategic vision in Web3 is truly remarkable.",
    name: "Anndy Lian",
    role: "Chairman",
    organization: "INB Blockchain",
  },
  {
    quote: "Working with Ashikur has been transformative for our GameFi ecosystem. His deep understanding of both business development and blockchain technology sets him apart in the industry.",
    name: "Zenne Zheng",
    role: "Founder",
    organization: "JokerManor",
  },
  {
    quote: "Ashikur brings a unique combination of technical expertise and business acumen. His contributions to our blockchain projects have been invaluable and consistently exceed expectations.",
    name: "Aurora Zhou",
    role: "BDM",
    organization: "Hotbit Exchange",
  },
  {
    quote: "A true visionary in the Web3 space. Ashikur's strategic partnerships and innovative approach to business development have helped us achieve remarkable growth in competitive markets.",
    name: "Rosa Wong",
    role: "Managing Director",
    organization: "PlutusFi",
  },
  {
    quote: "Ashikur's expertise in blockchain solutions and his proactive approach to problem-solving make him an outstanding leader. His work has significantly impacted our venture's success.",
    name: "Yvonne Wong",
    role: "Managing Director",
    organization: "AscendEX",
  },
];

export function Testimonials() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="testimonials-heading">
        <p className="eyebrow">Testimonials</p>
        <h2 id="testimonials-title">Leadership recognized across Web3 & Enterprise.</h2>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={(index % 3) * 0.06}>
            <article className="testimonial-item">
              <p className="testimonial-index">0{index + 1}</p>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className="testimonial-person">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role} — {testimonial.organization}</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
