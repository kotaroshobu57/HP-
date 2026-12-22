import { siteUrl } from "./url";
import { Hero, Workshop, Questions } from "./ui";
import { Staff, Contact, Heading, Reveal, seo } from "./blocks";
import { concerns, services, steps } from "./data";
import {
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Warehouse,
  Wrench,
} from "lucide-react";
export const metadata = seo();
export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap section split" id="concept">
        <Reveal>
          <div className="eyebrow">Our approach</div>
          <h2>
            交換するか、直すか。
            <br />
            迷うところから、一緒に。
          </h2>
          <p>
            横浜市の自動車整備工場、AXIS MOTOR
            WORKS。鈑金塗装・車検・カスタムから次の一台探しまで、愛車との日々を支えます。
          </p>
          <p>
            同じキズでも、これから何年乗るか、どこまで直したいかで、最適な修理は変わります。まずは、あなたの希望をお聞かせください。
          </p>
          <a className="text-link" href={siteUrl("/company")}>
            会社概要を見る
            <ArrowRight />
          </a>
        </Reveal>
        <Reveal>
          <figure className="portrait">
            <img src={siteUrl("/s0.webp")} alt="フェンダーを磨く職人" />
            <figcaption>AXIS MOTOR WORKS　 /　 YOKOHAMA</figcaption>
          </figure>
        </Reveal>
      </section>
      <section className="dark section" id="services">
        <div className="wrap directory">
          <div>
            <Heading en="Services" ja="サービス紹介" />
            <p>
              気になる症状やご希望から、
              <br />
              作業の内容をご確認いただけます。
            </p>
            <a className="text-link" href={siteUrl("/contact#form")}>
              相談先に迷ったら
              <ArrowRight />
            </a>
          </div>
          <div>
            {services.map(([path, t, en], j) => (
              <a key={path} href={siteUrl("/" + path)} className="service-row">
                <figure>
                  <img
                    loading="lazy"
                    src={siteUrl("/s" + (j + 1) + ".webp")}
                    alt=""
                  />
                </figure>
                <div>
                  <small>
                    0{j + 1}　/　{en}
                  </small>
                  <h3>{t}</h3>
                  <span>{concerns[j]}</span>
                </div>
                <ArrowRight />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section feature">
        <div className="feature-top">
          <Heading en="Selected Works" ja="施工事例" />
          <a className="text-link" href={siteUrl("/works")}>
            事例一覧へ
            <ArrowRight />
          </a>
        </div>
        <Workshop />
      </section>
      <section className="reasons">
        <div className="wrap section">
          <Heading en="Why Axis" ja="選ばれる理由" />
          <div className="four">
            {[Wrench, ClipboardList, Warehouse, ShieldCheck].map((Icon, j) => (
              <Reveal key={j}>
                <Icon size={38} />
                <h3>
                  {
                    [
                      "光の線で歪みを読む",
                      "明朗なお見積もり",
                      "専用ブースとリフト",
                      "修理後のサポート",
                    ][j]
                  }
                </h3>
                <p>
                  {
                    [
                      "鉄板のわずかな歪みを光で読み取り、手作業で曲面を復元します。",
                      "部品代と工賃を分け、交換と補修の費用差を丁寧にご説明します。",
                      "専用塗装ブースとリフトを備え、外装から下まわりまで点検します。",
                      "納車後の違和感も担当者が伺い、作業記録をもとに再点検します。",
                    ][j]
                  }
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section process border-b border-slate-200">
        <div>
          <Heading en="Flow" ja="ご利用の流れ" />
          <p>
            外観からの概算見積もりは無料です。
            <br />
            有料点検の前には費用をお伝えします。
          </p>
          <a className="text-link" href={siteUrl("/contact#form")}>
            見積もりを相談する
            <ArrowRight />
          </a>
        </div>
        <div className="four">
          {steps.map(([t, d], j) => (
            <Reveal key={t}>
              <b>STEP 0{j + 1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Staff />
      <section className="pale section">
        <div className="wrap split">
          <Heading en="FAQ" ja="よくある質問" />
          <div>
            <Questions />
            <a className="text-link" href={siteUrl("/faq")}>
              すべての質問を見る
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
