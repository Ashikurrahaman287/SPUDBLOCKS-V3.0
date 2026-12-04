import type { MediumArticle } from "@/lib/medium";

export function NewsSection({ articles }: { articles: MediumArticle[] }) {
  const publication = "https://spudblocks.medium.com/";

  return (
    <section className="news-section" aria-labelledby="news-title">
      <div className="news-heading">
        <div>
          <p className="eyebrow">News</p>
          <h2 id="news-title">Latest from Spudblocks.</h2>
        </div>
        <a href={publication} target="_blank" rel="noopener noreferrer" aria-label="Explore all articles on Medium — opens in a new tab">
          Explore All Articles <span aria-hidden="true">↗</span>
        </a>
      </div>

      {articles.length ? (
        <div className="news-list">
          {articles.slice(0, 6).map((article) => (
            <article className="news-item" key={article.link}>
              {article.image ? (
                <div className="news-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={article.image} alt="" loading="lazy" />
                </div>
              ) : (
                <div className="news-image news-image-fallback" aria-hidden="true">
                  <span>SPUDBLOCKS</span>
                </div>
              )}
              <div className="news-content">
                <time>{article.pubDate ? new Date(article.pubDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "Publication date unavailable"}</time>
                <h3>{article.title}</h3>
                {article.description ? <p>{article.description}</p> : null}
                <a href={article.link} target="_blank" rel="noopener noreferrer" aria-label={`Read ${article.title} — opens in a new tab`}>
                  Read article <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="news-fallback">
          <p>Latest articles are temporarily unavailable.</p>
          <a href={publication} target="_blank" rel="noopener noreferrer">Visit the Spudblocks Medium publication <span aria-hidden="true">↗</span></a>
        </div>
      )}
    </section>
  );
}
