import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { getLatestMediumArticles } from "@/lib/medium";

function formatPublicationDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function NewsSectionFallback() {
  return (
    <section className="news-section" aria-labelledby="news-title" aria-busy="true">
      <div className="news-heading">
        <div>
          <p className="eyebrow">Ideas & Insights</p>
          <h2 id="news-title">Ideas, insights & what we&apos;re building.</h2>
        </div>
      </div>
      <p className="news-loading" role="status">Loading the latest Medium articles…</p>
    </section>
  );
}

export async function NewsSection() {
  const { articles, status } = await getLatestMediumArticles();

  return (
    <section className="news-section" aria-labelledby="news-title">
      <Reveal>
        <div className="news-heading">
          <div>
            <p className="eyebrow">Ideas & Insights</p>
            <h2 id="news-title">Ideas, insights & what we&apos;re building.</h2>
          </div>
          <a
            className="news-heading-note"
            href="https://spudblocks.medium.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SPUDBLOCKS on Medium <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>

      {articles.length > 0 ? (
        <div className="news-list">
          {articles.map((article, index) => (
            <Reveal key={article.url} delay={index * 0.07}>
              <article className="news-item">
                <div className="news-image">
                  {article.imageUrl ? (
                    <Image
                      src={article.imageUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="news-image-fallback" aria-hidden="true">
                      SPUDBLOCKS / MEDIUM
                    </div>
                  )}
                </div>
                <div className="news-content">
                  <time dateTime={article.publishedAt}>
                    {formatPublicationDate(article.publishedAt)}
                  </time>
                  <h3>{article.title}</h3>
                  {article.description ? <p>{article.description}</p> : null}
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${article.title} on Medium (opens in a new tab)`}
                  >
                    Read on Medium <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="news-fallback" role="status">
          <p>
            {status === "unavailable"
              ? "The latest articles are temporarily unavailable."
              : "No articles are available right now."}
          </p>
          <a
            href="https://spudblocks.medium.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit SPUDBLOCKS on Medium <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
    </section>
  );
}
