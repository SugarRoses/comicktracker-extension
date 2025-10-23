import {
  Source,
  SearchRequest,
  MangaTile,
  createMangaTile,
  createIconText,
} from "paperback-extensions-common";

export const ComickTracker = new Source({
  name: "ComickTracker",
  description: "Search Comick.dev titles in Paperback.",
  author: "Sarah",
  version: "1.0.0",
  icon: "https://comick.io/favicon.ico",
  contentType: "manga",
  language: "en",

  async getSearchResults(
    query: SearchRequest
  ): Promise<MangaTile[]> {
    const res = await fetch(`https://comick.io/search?q=${encodeURIComponent(query.title ?? '')}`);
    const html = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const items = [...doc.querySelectorAll(".group")];

    return items.map(item => {
      const title = item.querySelector(".title")?.textContent?.trim() ?? '';
      const img = item.querySelector("img")?.src ?? '';
      const link = item.querySelector("a")?.getAttribute("href") ?? '';
      return createMangaTile({
        id: link,
        title: createIconText({ text: title }),
        image: img,
        subtitleText: createIconText({ text: "Comick.dev" }),
      });
    });
  },
});
