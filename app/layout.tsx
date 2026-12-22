import { siteUrl } from "./url";
import "@fontsource-variable/noto-sans-jp";
import "./style.css";
import { Header, Logo, Demo } from "./ui";
import { company as c, nav, services } from "./data";
export const metadata = {
  formatDetection: { telephone: false },
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <body
        style={
          {
            "--workshop-image": "url(" + siteUrl("/mechanic.webp") + ")",
          } as React.CSSProperties
        }
      >
        <a href="#main" className="skip">
          本文へ
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap grid gap-10 md:grid-cols-2">
            <div>
              <Logo />
              <p>
                {c.name}
                <br />
                {c.address}
                <br />
                営業時間　{c.hours}　定休日　{c.closed}
              </p>
              <Demo type="Instagram" />　<Demo type="Facebook" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["/", "トップ"],
                ...services.map((s) => ["/" + s[0], s[1]]),
                ...nav.slice(1),
                ["/privacy", "プライバシーポリシー"],
              ].map(([p, t]) => (
                <a key={p} href={siteUrl(p)}>
                  {t}
                </a>
              ))}
            </div>
          </div>
          <div className="wrap fine">
            © {c.english}
            　架空企業のデモサイトです。人物・施工例は架空で、写真はAI生成イメージです。
          </div>
        </footer>
      </body>
    </html>
  );
}
