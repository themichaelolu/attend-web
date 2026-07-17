import { getFeed } from "@/use-cases/feed/get-feed.use-case";
import { DiscoverContainer } from "@/views/discover/DiscoverContainer";

export default async function DiscoverPage() {
  const initialItems = await getFeed("all");

  return <DiscoverContainer initialItems={initialItems} />;
}
