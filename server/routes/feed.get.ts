import PrismNews from "./prism-news.json";

function escapeXml(input: string): string {
  return input
    .replaceAll("&",  "&amp;")
    .replaceAll("<",  "&lt;")
    .replaceAll(">",  "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'",  "&apos;");
}

export default defineEventHandler(async event => {
  setHeader(event, "content-type", "text/xml");

  const headers = new Headers({ "User-Agent": "FreesmTeam-Website-Pre-Render" });

  if (process.env.GITHUB_TOKEN) {
    headers.set("Authorization", `Bearer ${process.env.GITHUB_TOKEN}`);
  } else {
    // eslint-disable-next-line no-console
    console.warn("No GitHub token provided");
  }

  const response: Response = await fetch("https://api.github.com/repos/freesmteam/news/contents/feed.md", { headers });

  if (!response.ok) {
    throw new Error(`Failed to fetch feed. How...? Status: ${response.status}`);
  }

  const { content }            = await response.json();
  const decoded: string        = Buffer.from(content, "base64").toString("utf8");
  const news:    Array<string> = decoded.split("---").filter(entry => entry.trim() !== "");
  const ir:      Array<{
    "title"      : string;
    "link"       : string;
    "id"         : string;
    "date"       : string;
    "description": string;
  }> = news.map(entry => {
    const [title, link, date, ...description] = entry.split("\n").filter(line => line !== "");

    return {
      title, link, date,
      "id"         : link,
      "description": description.join("\n "),
    };
  });

  const xml: string = ir
    .map(({ title, link, id, date, description }) => (
      `
        <entry>
          <title>${escapeXml(title)}</title>
          <link href="${escapeXml(link)}" />
          <updated>${escapeXml(date)}</updated>
          <id>${escapeXml(id)}</id>
          <content type="html">
            ${escapeXml(description)}
          </content>
        </entry>
      `
    ))
    .join("");

  return PrismNews.beforeContent + xml + PrismNews.afterContent;
});
