import { HomePageClient } from "@/components/HomePageClient";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

export default function HomePage() {
  return <HomePageClient content={DEFAULT_SITE_CONTENT} liveApi={false} />;
}
