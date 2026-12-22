import { siteUrl } from "../url";
import { notFound } from "next/navigation";
import { company as c, services, works, titles, consultation } from "../data";
import { Intro, Staff, Contact, seo } from "../blocks";
import { Compare, Form, Gallery, Questions } from "../ui";
import { ArrowRight } from "lucide-react";
type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return Object.keys(titles).map((p) => ({ path: p.split("/") }));
}
export async function generateMetadata({ params }: Props) {
  return seo((await params).path.join("/"));
}
function Info({ rows }: { rows: string[][] }) {
  return (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
function Content({ p }: { p: string }) {
  switch (p) {
    case "works":
      return (
        <section className="wrap section">
          <p>
            架空の施工例です。車種・費用は参考情報で、AI生成画像は実車と異なる場合があります。
          </p>
          <Gallery filter />
        </section>
      );
    case "company":
      return (
        <>
          <section className="wrap section split">
            <img src={siteUrl("/s0.webp")} alt="工場内での研磨作業" />
            <Info
              rows={[
                ["社名", c.name],
                ["英語表記", c.english],
                ["代表者", c.staff[0][1]],
                ["所在地", c.address + "（架空）"],
                ["営業時間", c.hours + "（" + c.closed + "定休）"],
                ["事業内容", services.map((s) => s[1]).join("・")],
              ]}
            />
          </section>
          <Staff />
        </>
      );
    case "faq":
      return (
        <section className="narrow section">
          <Questions all />
        </section>
      );
    case "contact":
      return (
        <>
          <Contact form />
          <section className="section narrow">
            <Form />
          </section>
        </>
      );
    case "privacy":
      return (
        <section className="section narrow">
          <h2>情報の取り扱いについて</h2>
          <p>
            このサイトは架空の企業を紹介するデモです。フォームに入力した内容はブラウザ内でのみ確認し、サーバーへの送信やデータベースへの保存は行いません。実際の個人情報は入力しないでください。
          </p>
          <h3>外部サービスとアクセス情報</h3>
          <p>
            電話・LINE・SNSのボタンは説明を表示するだけです。広告やアクセス解析用のCookieは使用しません。配信環境では安全管理のためにアクセスログが記録される場合があります。
          </p>
        </section>
      );
  }
  if (p.startsWith("works/")) {
    const id = Number(p.split("/")[1]) - 1,
      [car, title, k, time, price, comment] = works[id];
    return (
      <section className="wrap section split">
        <div>
          <Compare id={id} />
          <p>左右に動かして比較できます。架空の施工例・AI生成画像です。</p>
        </div>
        <div>
          <a className="eyebrow" href={siteUrl("/" + services[+k][0])}>
            {services[+k][1]}
          </a>
          <h2>{title}</h2>
          <Info
            rows={[
              ["車種", car],
              ["施工期間", time],
              ["参考費用", price + "円（税込）"],
            ]}
          />
          <h3>担当者コメント</h3>
          <p>{comment}</p>
          <a className="btn" href={siteUrl(consultation(p))}>
            この事例を参考に相談する
            <ArrowRight />
          </a>
          <a
            className="text-link"
            href={siteUrl("/works?service=" + services[+k][0])}
          >
            施工事例一覧へ
            <ArrowRight />
          </a>
        </div>
      </section>
    );
  }
  const j = services.findIndex((s) => s[0] === p),
    s = services[j];
  return (
    <section className="wrap section split service-detail">
      <div>
        <img src={siteUrl("/s" + (j + 1) + ".webp")} alt={s[1]} />
        {j !== 3 && (
          <aside>
            <h3>費用と日数の目安</h3>
            {works.map(([car, t, k, time, price], i) =>
              +k === j ? (
                <a href={siteUrl("/works/" + (i + 1))} key={car}>
                  <span>
                    {t}
                    <small>
                      {car}　／　{time}　／　¥{price}
                    </small>
                  </span>
                  <ArrowRight />
                </a>
              ) : null,
            )}
            <small>
              架空の施工例です。費用は税込で、車種や状態により変わります。
            </small>
          </aside>
        )}
      </div>
      <div>
        <h2>横浜市の{s[1]}</h2>
        <p>{s[3]}</p>
        <h3>{s[4]}</h3>
        <p>{s[5]}</p>
        <h3>{s[6]}</h3>
        <p>{s[7]}</p>
        <p className="pale p-5">{s[8]}</p>
        <a className="btn" href={siteUrl(consultation(p))}>
          {s[1]}を相談する
          <ArrowRight />
        </a>
        {j !== 3 && (
          <a className="text-link" href={siteUrl("/works?service=" + p)}>
            関連する事例を見る
            <ArrowRight />
          </a>
        )}
      </div>
    </section>
  );
}
export default async function Page({ params }: Props) {
  const p = (await params).path.join("/");
  if (!Object.hasOwn(titles, p)) notFound();
  return (
    <>
      <Intro path={p} />
      <Content p={p} />
      {p !== "contact" && <Contact path={p} />}
    </>
  );
}
