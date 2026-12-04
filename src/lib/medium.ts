export type MediumArticle = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string;
};

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripHtml(value: string) {
  return decodeXml(value)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getMediumArticles(limit = 6): Promise<MediumArticle[]> {
  const feeds = [
    "https://spudblocks.medium.com/feed",
    "https://medium.com/feed/spudblocks",
  ];

  for (const feedUrl of feeds) {
    try {
      const response = await fetch(feedUrl, {
        headers: { Accept: "application/rss+xml, application/xml, text/xml" },
        next: { revalidate: 3600 },
      });

      if (!response.ok) continue;
      const xml = await response.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

      const articles = items.slice(0, limit).map((item) => {
        const title = item.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
        const link = item.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1] ?? "";
        const pubDate = item.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] ?? "";
        const content =
          item.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1]
          ?? item.match(/<content:encoded[^>]*>([\s\S]*?)<\/content:encoded>/i)?.[1]
          ?? "";

        const imageMatch = content.match(/<img[^>]+src=["']([^"']+)/i);

        return {
          title: stripHtml(title),
          link: decodeXml(link).trim(),
          description: stripHtml(content).slice(0, 220),
          pubDate,
          image: imageMatch ? decodeXml(imageMatch[1]) : "",
        };
      }).filter((article) => article.title && article.link);

      if (articles.length) {
        return articles.sort((a, b) =>
          new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
        );
      }
    } catch {
      // Try the next official/public feed URL.
    }
  }

  return [];
}
