import { gallery, pageMetadata } from "@/lib/content";
import { GalleryView } from "@/views/GalleryView";

export const metadata = pageMetadata(gallery.seo, "/gallery");

export default function GalleryPage() {
  return <GalleryView />;
}
