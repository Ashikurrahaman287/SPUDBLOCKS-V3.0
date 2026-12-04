import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";

const awards = [
  { organization: "Tapbit", src: "/awards/Tapbit.png" },
  { organization: "MEXC", src: "/awards/Mexc.png" },
  { organization: "Hotbit", src: "/awards/Hotbit.png" },
  { organization: "BigONE", src: "/awards/Bigone.png" },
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
              <p>{award.organization}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
