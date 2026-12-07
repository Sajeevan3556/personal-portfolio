import { getCollection } from "astro:content";

export async function publishedArticles() {
  const entries = await getCollection(
    "blog",
    ({ data }) => !data.draft && data.date.getTime() <= Date.now(),
  );
  return entries.sort(
    (left, right) => right.data.date.getTime() - left.data.date.getTime(),
  );
}
