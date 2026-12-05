import { Reveal } from "@/components/motion/Reveal";

const testimonials = [
  {
    quote: "Spudblocks has been an exceptional technology partner. Their ability to scale complex digital infrastructure and deliver reliable solutions has played a significant role in our ecosystem's growth.",
    name: "Katherine",
    role: "Managing Director",
    organization: "Tapbit",
  },
  {
    quote: "What sets Spudblocks apart is its forward-thinking approach to blockchain innovation. Their strategic understanding of Web3 and commitment to building sustainable technology solutions are truly impressive.",
    name: "Anndy Lian",
    role: "Chairman",
    organization: "INB Blockchain",
  },
  {
    quote: "Spudblocks brought together technical expertise and strategic execution to help strengthen our GameFi ecosystem. Their understanding of emerging technologies and ability to turn ideas into reality make them a valuable partner.",
    name: "Zenne Zheng",
    role: "Founder",
    organization: "JokerManor",
  },
  {
    quote: "Working with Spudblocks has been a great experience. Their technical capabilities, problem-solving mindset, and commitment to delivering quality solutions make them a dependable technology partner.",
    name: "Aurora Zhou",
    role: "BDM",
    organization: "Hotbit Exchange",
  },
  {
    quote: "Spudblocks understands what it takes to build and grow in competitive digital markets. Their innovative approach, strategic thinking, and collaborative mindset make them stand out in the Web3 industry.",
    name: "Rosa Wong",
    role: "Managing Director",
    organization: "PlutusFi",
  },
  {
    quote: "Spudblocks consistently demonstrates a strong understanding of blockchain infrastructure and emerging technologies. Their ability to approach complex challenges with practical solutions has made a meaningful difference to our projects.",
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
        <h2 id="testimonials-title">
          Trusted partnerships. Real impact. Shared growth.
        </h2>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={(index % 3) * 0.06}>
            <article className="testimonial-item">
              <p className="testimonial-index">0{index + 1}</p>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className="testimonial-person">
                <strong>{testimonial.name}</strong>
                <span>
                  {testimonial.role} — {testimonial.organization}
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
