import { siteUrl } from "./url";
import { Intro } from "./blocks";
export default function Missing() {
  return (
    <>
      <Intro path="404" />
      <section className="section wrap">
        <a className="btn" href={siteUrl("/")}>
          トップページへ戻る
        </a>
      </section>
    </>
  );
}
