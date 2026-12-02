import { notFound } from "next/navigation";

// With two root layouts (this one and the Deep End film) there is no single layout to hang a 404 on,
// so any URL no route matches lands here and renders the site's own not-found page.
export default function CatchAll() {
  notFound();
}
