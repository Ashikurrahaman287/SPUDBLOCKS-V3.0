import Image from "next/image";
import { Container } from "@/components/ui/Container";

const partners = ["1.png", "2.png", "4.png", "5.png"];

const trustedBy = [
  "1.png", "2.png", "4.png", "5.png", "9.png",
  "10.png", "11.png", "12.png", "13.png", "14.png",
];

export function PartnerLogos() {
  return (
      <section className="partner-strip" aria-label="Partner organizations">
        <Container>
          <div className="partner-strip-inner">
            <p className="partner-label">Partners</p>
            <div className="partner-list">
              {partners.map((fileName) => (
                <div className="partner-logo" key={fileName}>
                  <Image src={`/partner-assets/${fileName}`} alt="" width={220} height={90} sizes="(max-width: 640px) 140px, 190px" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
  );
}

export function TrustedByLogos() {
  return (
      <section className="trusted-marquee" aria-label="Trusted by organizations">
        <Container>
          <div className="trusted-marquee-heading">
            <p className="eyebrow">Trusted By</p>
          </div>
        </Container>
        <div className="trusted-marquee-window">
          <div className="trusted-marquee-track">
            {[0, 1].map((group) => (
              <div className="trusted-marquee-group" aria-hidden={group === 1} key={group}>
                {trustedBy.map((fileName) => (
                  <div className="trusted-logo" key={`${group}-${fileName}`}>
                    <Image src={`/partner-assets/trusted-by/${fileName}`} alt="" width={200} height={100} sizes="(max-width: 640px) 150px, 180px" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
