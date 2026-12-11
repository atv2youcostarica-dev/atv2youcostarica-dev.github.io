import { basePath } from "@/config/site";

export default function RootPage() {
  const englishPath = `${basePath}/en/`;
  const spanishPath = `${basePath}/es/`;
  const redirectScript = `
    const savedLocale = document.cookie.split("; ").find((cookie) => cookie.startsWith("NEXT_LOCALE="))?.split("=")[1];
    const locale = savedLocale === "es" || (!savedLocale && /^es(?:-|$)/i.test(navigator.language)) ? "es" : "en";
    window.location.replace(${JSON.stringify(basePath)} + "/" + locale + "/");
  `;

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-6 text-charcoal">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <nav aria-label="Choose language" className="flex items-center gap-6 font-sans">
        <a className="link-line" href={englishPath}>English</a>
        <a className="link-line" href={spanishPath}>Español</a>
      </nav>
    </main>
  );
}
