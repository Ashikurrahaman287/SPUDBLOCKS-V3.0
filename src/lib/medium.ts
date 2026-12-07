export type MediumArticle = {
  title: string;
  url: string;
  publishedAt: string;
  description: string;
  imageUrl: string | null;
};

export type MediumFeedResult = {
  articles: MediumArticle[];
  status: "available" | "unavailable";
};

const MEDIUM_FEED_URL = "https://spudblocks.medium.com/feed";
const FEED_REVALIDATE_SECONDS = 60 * 60;

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, entity: string) => {
      const codePoint = entity.toLowerCase().startsWith("x")
        ? Number.parseInt(entity.slice(1), 16)
        : Number.parseInt(entity, 10);
      return Number.isFinite(codePoint) && codePoint <= 0x10ffff
        ? String.fromCodePoint(codePoint)
        : "";
    })
    .replace(/&(amp|quot|apos|lt|gt|nbsp);/gi, (entity) => {
      const entities: Record<string, string> = {
        "&amp;": "&",
        "&quot;": '"',
        "&apos;": "'",
        "&lt;": "<",
        "&gt;": ">",
        "&nbsp;": " ",
      };
      return entities[entity.toLowerCase()] ?? entity;
    });
}

function readTag(xml: string, tag: string) {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = xml.match(
    new RegExp(`<${escapedTag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escapedTag}>`, "i"),
  );
  return match ? decodeXml(match[1]) : null;
}

function plainText(value: string) {
  return decodeXml(value)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function mediumUrl(value: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      !(url.hostname === "medium.com" || url.hostname.endsWith(".medium.com"))
    ) {
      return null;
    }

    url.search = "";
    return url.toString();
  } catch {
    return null;
  }
}

function mediumImageUrl(content: string | null) {
  const source = content?.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1];
  if (!source) return null;

  try {
    const url = new URL(source);
    return url.protocol === "https:" &&
      (url.hostname === "medium.com" || url.hostname.endsWith(".medium.com"))
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function parseArticle(item: string): MediumArticle | null {
  const title = readTag(item, "title")?.trim();
  const url = mediumUrl(readTag(item, "link"));
  const publishedAt = readTag(item, "pubDate");

  if (!title || !url || !publishedAt) return null;

  const publishedDate = new Date(publishedAt);
  if (Number.isNaN(publishedDate.getTime())) return null;

  const encodedContent = readTag(item, "content:encoded");
  const descriptionSource = readTag(item, "description") ?? encodedContent ?? "";
  const description = plainText(descriptionSource).slice(0, 220).trim();

  return {
    title,
    url,
    publishedAt: publishedDate.toISOString(),
    description,
    imageUrl: mediumImageUrl(encodedContent),
  };
}

export async function getLatestMediumArticles(): Promise<MediumFeedResult> {
  try {
    const response = await fetch(MEDIUM_FEED_URL, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      next: { revalidate: FEED_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      throw new Error(`Medium RSS returned HTTP ${response.status}`);
    }

    const feed = await response.text();
    const items = feed.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi);
    if (!items?.length) {
      throw new Error("Medium RSS feed contained no articles");
    }

    const uniqueArticles = new Map<string, MediumArticle>();
    for (const item of items) {
      const article = parseArticle(item);
      if (article && !uniqueArticles.has(article.url)) {
        uniqueArticles.set(article.url, article);
      }
    }

    const articles = [...uniqueArticles.values()]
      .sort((first, second) =>
        second.publishedAt.localeCompare(first.publishedAt),
      )
      .slice(0, 3);

    return { articles, status: "available" };
  } catch (error) {
    console.error("Unable to load the SPUDBLOCKS Medium feed:", error);
    return { articles: [], status: "unavailable" };
  }
}
