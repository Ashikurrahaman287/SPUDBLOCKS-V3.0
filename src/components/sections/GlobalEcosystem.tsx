import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

const locations = [
  { name: "Canada", x: 205, y: 102 },
  { name: "USA", x: 228, y: 151 },
  { name: "Italy", x: 535, y: 137 },
  { name: "Bangladesh", x: 751, y: 181 },
  { name: "Singapore", x: 789, y: 237 },
];

export function GlobalEcosystem() {
  return (
    <section className="global-ecosystem-section" aria-labelledby="global-ecosystem-title">
      <Container className="global-ecosystem-inner">
        <Reveal>
          <div className="global-ecosystem-copy">
            <p className="eyebrow">Global outlook</p>
            <h2 id="global-ecosystem-title">Building for an interconnected world.</h2>
            <p>
              We bring an international mindset to technology—connecting
              products, people, and infrastructure through thoughtful
              engineering.
            </p>
          </div>
        </Reveal>

        <div className="global-ecosystem-visual">
          <svg
            viewBox="0 0 1000 500"
            fill="none"
            role="img"
            aria-labelledby="global-map-title"
          >
            <title id="global-map-title">
              World map highlighting Canada, USA, Italy, Bangladesh, and Singapore
            </title>
            <g className="global-map-land" aria-hidden="true">
              <path d="M75 132 93 99 124 76 157 58 193 67 220 83 255 92 268 110 248 128 240 151 221 162 207 183 185 190 174 214 153 222 137 204 120 188 99 178 89 153Z" />
              <path d="m285 55 24-14 30 9 10 18-21 20-28-5-17-13Z" />
              <path d="m237 226 27-9 30 16 24 28-8 35-13 37-18 37-15-17-10-37-9-33-14-31-9-27Z" />
              <path d="m459 137 13-27 24-13 23 5 15 11 22-4 18 12-8 15-18 4-13 12-21-5-15 12-18-8-15 5Z" />
              <path d="m477 171 30-13 30 8 24 20-4 32-14 32-15 36-19 31-15-23-8-34-12-30-10-29Z" />
              <path d="m554 101 39-25 52 2 38 12 41-8 43 14 42-5 41 22 28 28-15 18-32 1-24 19-33-7-22 20-31-10-21-17-27 6-25-16-29-2-24-16-25 8-21-16-15-22Z" />
              <path d="m683 199 23 2 17 20-8 24-18 5-11-18-13-15Z" />
              <path d="m729 218 24 5 20 17-17 10-25-8-12-14Z" />
              <path d="m777 300 30-13 38 8 31 21-10 27-31 13-34-7-27-19Z" />
            </g>
            <g className="global-map-pins" aria-hidden="true">
              {locations.map((location) => (
                <g
                  className="global-map-pin"
                  key={location.name}
                  transform={`translate(${location.x} ${location.y})`}
                >
                  <circle className="global-map-pin-halo" r="20" />
                  <path d="M0 13S-10 2-10-4a10 10 0 1 1 20 0c0 6-10 17-10 17Z" />
                  <circle className="global-map-pin-center" cy="-4" r="3" />
                </g>
              ))}
            </g>
          </svg>
          <div className="global-map-legend">
            <p>Highlighted countries</p>
            <ul aria-label="Countries highlighted on map">
              {locations.map((location) => (
                <li key={location.name}>{location.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
