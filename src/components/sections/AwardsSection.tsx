import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

const awards = [
  { title: "CSR Award", organization: "Hotbit", year: "2021", src: "/awards/1.png" },
  { title: "Business Growth Award", organization: "MEXC Global", year: "2022", src: "/awards/2.png" },
  { title: "Business Development", organization: "Tapbit", year: "2022", src: "/awards/3.png" },
  { title: "Business Management", organization: "BigONE", year: "2023", src: "/awards/4.png" },
  { title: "Best Web3.0 Partner", organization: "ETHDenver", year: "2024", src: "/awards/5.png" },
  { title: "Business Development", organization: "AscendEX", year: "2025", src: "/awards/6.png" },
  { title: "System Design Partner", organization: "COPX", year: "2025", src: "/awards/7.png" },
  { title: "Infrastructure Partner", organization: "Undergraduate Hub", year: "2026", src: "/awards/8.png" },
];

export function AwardsSection() {
  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <div className="awards-heading">
        <p className="eyebrow">Awards & Recognition</p>
        <h2 id="awards-title">Recognition in our ecosystem.</h2>
      </div>
      <div className="awards-grid">
        {awards.map((award, index) => (
          <Reveal key={award.organization} delay={index * 0.06}>
            <article className="award-item">
              <div className="award-crest">
                <Image
                  src={award.src}
                  alt={`${award.organization} award crest`}
                  width={250}
                  height={250}
                  sizes="(max-width: 640px) 180px, 220px"
                />
              </div>
              <p>{award.title}</p>
              <span className="award-meta">{award.organization} · {award.year}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
