import { site } from "../../data/site";

export function Footer() {
  return (
    <footer className="on-dark border-t border-line-dark">
      <div className="container-page flex flex-col gap-3 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#home" className="inline-flex min-h-11 items-center font-semibold text-white hover:text-signal">Back to top</a>
      </div>
    </footer>
  );
}
