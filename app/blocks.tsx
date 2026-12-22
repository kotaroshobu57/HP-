import { siteUrl, basePath } from "./url";
import { ArrowRight, Mail } from "lucide-react";
import { company as c, services, titles, consultation } from "./data";
import { Demo, Reveal } from "./ui";
export function seo(path = "") {
  const service = services.find((s) => s[0] === path);
  const title =
    (titles[path] || "横浜市の鈑金塗装・車検・カスタム・車両販売") +
    " | AXIS MOTOR WORKS" +
    (path ? " 横浜市" : "");
  const description =
    service?.[3] ||
    "神奈川県横浜市の自動車整備工場 AXIS MOTOR WORKS の" +
      (titles[path] || "サービス紹介") +
      "。鈑金塗装や整備の施工例、料金の目安、ご相談方法をご案内します。架空企業のデモサイトです。";
  return {
    title,
    description,
    alternates: { canonical: siteUrl("/" + path) },
    openGraph: {
      title,
      description,
      url: siteUrl("/" + path),
      images: [siteUrl("/og.jpg")],
      locale: "ja_JP",
      type: "website",
    },
  };
}
export function Heading({ en, ja }: { en: string; ja: string }) {
  return (
    <div className="heading">
      <div className="eyebrow">{en}</div>
      <h2>{ja}</h2>
    </div>
  );
}
export function Staff() {
  return (
    <section className="wrap section split">
      <img src={siteUrl("/s5.webp")} alt="代表の高橋と整備士の佐藤" />
      <div>
        <Heading en="Our Team" ja="スタッフ紹介" />
        {c.staff.map(([r, n, t]) => (
          <div key={n}>
            <h3>
              {n}　<small>{r}</small>
            </h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Contact({
  form = false,
  path = "",
}: {
  form?: boolean;
  path?: string;
}) {
  return (
    <section className="contact section">
      <div className="wrap">
        <Heading en="Contact" ja="まずは、気になる箇所から。" />
        <div>
          横浜市都筑区　／　受付 {c.hours}　／　{c.closed}定休
        </div>
        <p>
          電話・LINE・フォームはすべてデモです。実際の発信や送信は行いません。
        </p>
        <div className="channels">
          <Demo type="電話" />
          <Demo type="LINE" />
          <a
            className="btn"
            href={siteUrl(
              form
                ? "#form"
                : path && consultation(path) !== "/contact"
                  ? consultation(path)
                  : "/contact#form",
            )}
          >
            <Mail />
            メールで相談
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Intro({ path }: { path: string }) {
  const s = services.findIndex((a) => a[0] === path);
  return (
    <>
      <div
        className="intro"
        style={{
          backgroundImage:
            "linear-gradient(90deg,#071527ee,#07152766),url(" +
            basePath +
            "/" +
            (path === "custom" || path.startsWith("works")
              ? "wheel"
              : path === "sales"
                ? "hero"
                : "mechanic") +
            ".webp)",
        }}
      >
        <div className="wrap">
          <div className="eyebrow">
            {s < 0 ? path.split("/")[0] : services[s][2]}
          </div>
          <h1>{titles[path] || "ページが見つかりません"}</h1>
        </div>
      </div>
      <nav className="wrap crumbs" aria-label="パンくず">
        <a href={siteUrl("/")}>トップ</a> /{" "}
        {path.includes("/") && (
          <>
            <a href={siteUrl("/works")}>施工事例</a> /{" "}
          </>
        )}
        {titles[path] || 404}
      </nav>
    </>
  );
}
export { Reveal };
