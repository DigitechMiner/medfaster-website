import { notFound } from "next/navigation";

// Any deeper address that matches no page shows the site's own 404 page
export default function UnknownPage() {
  notFound();
}
