import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { LOCALE, SITE } from "@config";
import getSortedEvents from "@utils/getSortedEvents";

export async function GET() {
  const events = await getCollection("speaking", ({ data }) => !data.completed);
  const dateFormat = new Intl.DateTimeFormat(LOCALE.langTag, {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return rss({
    title: `${SITE.title} - Upcoming talks`,
    description: "Newly announced speaking appearances by Aurora Scharff.",
    site: SITE.website,
    items: getSortedEvents(events)
      .reverse()
      .map(({ id, data }) => ({
        title: `${data.organizer}: ${data.name}`,
        link: new URL(`/speaking/#${id}`, SITE.website).href,
        // The scheduled date describes the talk, not when it was announced.
        description: [
          dateFormat.format(data.date),
          data.address,
          data.description,
        ]
          .filter(Boolean)
          .join(" | "),
      })),
  });
}
