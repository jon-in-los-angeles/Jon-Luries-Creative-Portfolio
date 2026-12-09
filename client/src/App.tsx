import Portfolio from "@/pages/portfolio";
import NotFound from "@/pages/not-found";

// The site is one page. Any other path gets the not-found page, which the
// server sends with a 404 status.
export default function App({ path }: { path: string }) {
  return path === "/" ? <Portfolio /> : <NotFound />;
}
