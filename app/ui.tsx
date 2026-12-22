"use client";
import { siteUrl } from "./url";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Phone,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Mail,
  ChevronsLeftRight,
  Plus,
} from "lucide-react";
import { company as c, nav, services, works, faq, consultation } from "./data";

export function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="reveal"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={reduced ? {} : { opacity: 0.68, y: 24 }}
    >
      {children}
    </motion.div>
  );
}
export function Logo() {
  return (
    <a
      className="logo"
      href={siteUrl("/")}
      aria-label="AXIS MOTOR WORKS トップ"
    >
      <svg viewBox="0 0 62 44" width="56" aria-hidden>
        <path fill="#ff6419" d="M0 42 35 2h11l14 40H26l8-9h11l-6-18-24 27Z" />
      </svg>
      <span>
        AXIS<small>MOTOR WORKS</small>
      </span>
    </a>
  );
}
export function Demo({ type }: { type: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const line = type === "LINE",
    tel = type === "電話";
  return (
    <>
      <button
        className={line ? "line" : tel ? "tel" : "social"}
        onClick={() => dialog.current?.showModal()}
      >
        {line ? (
          <>
            <svg width="24" viewBox="0 0 32 32" aria-hidden>
              <path
                fill="currentColor"
                d="M16 2C-1 2-5 23 13 25q2 0 1 4c0 3 17-7 17-15C31 7 24 2 16 2"
              />
              <text x="5" y="17" fill="#102035" fontSize="9" fontWeight="900">
                LINE
              </text>
            </svg>
            LINE相談
          </>
        ) : tel ? (
          <>
            <Phone size={19} fill="currentColor" />
            <span>
              {c.phone}
              <small>受付 {c.hours}（デモ）</small>
            </span>
          </>
        ) : (
          type + " ↗"
        )}
      </button>
      <dialog ref={dialog} aria-label={type + " デモ"}>
        <h3>{type}（デモ）</h3>
        <p>
          架空の企業のため、
          {tel
            ? "発信"
            : line
              ? "LINEでの友だち追加・送信"
              : "外部アカウントへの移動"}
          は行いません。
        </p>
        {(tel || line) && (
          <a
            className="text-link"
            href={siteUrl("/contact#form")}
            onClick={() => dialog.current?.close()}
          >
            フォームを試す <ArrowRight />
          </a>
        )}
        <button className="btn" onClick={() => dialog.current?.close()}>
          閉じる
        </button>
      </dialog>
    </>
  );
}
export function Header() {
  const path = usePathname().replace(/\/$/, "").slice(1);
  const target = path === "contact" ? "#form" : consultation(path);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, set] = useState(false),
    [solid, scroll] = useState(false),
    [drop, toggle] = useState(false);
  useEffect(() => {
    const onScroll = () => scroll(window.scrollY > 30),
      close = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          set(false);
          toggle(false);
        }
      };
    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const first = document.querySelector<HTMLElement>("header nav button");
    first?.focus();
    const outside = (e: PointerEvent) => {
      if (!(e.target as Element).closest("header")) set(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) menuButton.current?.focus();
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            set(false);
        }}
        className={solid || open ? "solid" : ""}
      >
        <Logo />
        <span className="location">
          <MapPin size={15} />
          横浜市 都筑区
        </span>
        <nav
          className={open ? "open" : ""}
          onClick={(e) => {
            if ((e.target as Element).closest("a")) {
              set(false);
              toggle(false);
            }
          }}
        >
          <div
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
            }}
          >
            <button aria-expanded={drop} onClick={() => toggle(!drop)}>
              サービス <ChevronDown size={15} />
            </button>
            {drop && (
              <div className="drop">
                {services.map(([p, t]) => (
                  <a key={p} href={siteUrl("/" + p)}>
                    {t}
                  </a>
                ))}
              </div>
            )}
          </div>
          {nav.slice(1).map(([p, t]) => (
            <a key={p} href={siteUrl(p === "/contact" ? target : p)}>
              {t}
            </a>
          ))}
        </nav>
        <div className="channels">
          <Demo type="電話" />
          <Demo type="LINE" />
        </div>
        <button
          className="menu"
          ref={menuButton}
          aria-label="メニュー"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <div className="fixedbar">
        <Demo type="電話" />
        <Demo type="LINE" />
        <a href={siteUrl(target)}>
          <Mail size={17} />
          お問い合わせ
        </a>
      </div>
    </>
  );
}
export function Hero() {
  const [i, set] = useState(0);
  return (
    <section className="hero">
      <img
        className="back"
        key={i}
        src={siteUrl(["/hero.webp", "/mechanic.webp", "/wheel.webp"][i])}
        alt={
          [
            "工場に佇むスポーツカー",
            "エンジンを点検する整備士",
            "ホイールとブレーキ",
          ][i]
        }
        fetchPriority="high"
      />
      <div className="copy">
        <div className="eyebrow">PRECISION. QUALITY. TRUST.</div>
        <h1>
          愛車に、確かな
          <br />
          技術と安心を。
        </h1>
        <p>
          小さなキズから、大きな修理まで。
          <br />
          あなたのカーライフを、確かな技術で支えます。
        </p>
        <div className="quick">
          {services.map(([p, t]) => (
            <a key={p} href={siteUrl("/" + p)}>
              {t}
            </a>
          ))}
        </div>
        <div className="actions">
          <a className="btn" href={siteUrl("/contact")}>
            <Mail size={20} />
            修理・見積もり相談
            <ArrowRight />
          </a>
          <a className="btn outline-btn" href={siteUrl("/works")}>
            施工事例を見る
            <ArrowRight />
          </a>
        </div>
      </div>
      <div className="herofoot">
        <a href="#concept">SCROLL</a>
        <div className="controls">
          <span aria-live="polite">0{i + 1}</span>
          <div>
            <i style={{ left: (i * 100) / 3 + "%" }} />
          </div>
          <span>03</span>
          {[-1, 1].map((n) => (
            <button
              key={n}
              aria-label={n === 1 ? "次の写真" : "前の写真"}
              onClick={() => set((i + n + 3) % 3)}
            >
              {n === 1 ? <ArrowRight /> : <ArrowLeft />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Gallery({ filter = false }: { filter?: boolean }) {
  const [cat, set] = useState(0);
  useEffect(() => {
    if (!filter) return;
    const read = () =>
      set(
        services
          .slice(0, 3)
          .findIndex(
            (x) => x[0] === new URLSearchParams(location.search).get("service"),
          ) + 1,
      );
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [filter]);
  function choose(j: number) {
    set(j);
    history.replaceState(
      history.state,
      "",
      siteUrl(j ? "/works?service=" + services[j - 1][0] : "/works"),
    );
  }
  return (
    <>
      {filter && (
        <div className="filters">
          {["すべて", ...services.slice(0, 3).map((s) => s[1])].map((t, j) => (
            <button key={t} aria-pressed={cat === j} onClick={() => choose(j)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {works.map(([car, title, k, time, price], j) =>
          cat && cat !== Number(k) + 1 ? null : (
            <a className="work" key={car} href={siteUrl("/works/" + (j + 1))}>
              <figure>
                <img
                  loading="lazy"
                  src={siteUrl("/after" + j + ".webp")}
                  alt={car + " 施工後"}
                />
              </figure>
              <small>
                {services[+k][1]}　 /　{car}
              </small>
              <h3>
                {title}
                <ArrowRight />
              </h3>
              <p>
                {time}　 ¥{price}（参考）
              </p>
            </a>
          ),
        )}
      </div>
    </>
  );
}
export function Compare({ id }: { id: number }) {
  const [v, set] = useState(50);
  return (
    <div className="compare">
      <img src={siteUrl("/after" + id + ".webp")} alt="施工後" />
      <img
        style={{ clipPath: "inset(0 " + (100 - v) + "% 0 0)" }}
        src={siteUrl("/before" + id + ".webp")}
        alt="施工前"
      />
      <b>Before</b>
      <b>After</b>
      <span style={{ left: v + "%" }}>
        <ChevronsLeftRight />
      </span>
      <input
        aria-label="施工前の表示割合"
        type="range"
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </div>
  );
}
export function Questions({ all = false }: { all?: boolean }) {
  return (
    <div>
      {faq.slice(0, all ? faq.length : 4).map(([q, a]) => (
        <details key={q}>
          <summary>
            <span>{q}</span>
            <Plus />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Form() {
  const [done, set] = useState(false);
  const [service, choose] = useState("");
  const [example, reference] = useState<string[]>();
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const item = works.find((_, i) => String(i + 1) === q.get("case"));
    reference(item);
    choose(
      (item
        ? services[+item[2]]
        : services.find((s) => s[0] === q.get("service")))?.[1] || "",
    );
  }, []);
  return (
    <div id="form">
      <h2>メールでのご相談</h2>
      <p>
        入力の体験用です。実際の個人情報は入力しないでください。すべて必須です。
      </p>
      {done ? (
        <div
          role="status"
          tabIndex={-1}
          ref={(node) => {
            node?.focus();
          }}
        >
          <h3>入力内容を確認しました</h3>
          <p>デモのため送信・保存はしていません。</p>
          <button className="btn" onClick={() => set(false)}>
            もう一度試す
          </button>
        </div>
      ) : (
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            set(true);
            document.querySelector("#form")?.scrollIntoView();
          }}
        >
          {example && (
            <div className="reference">
              <div>
                参考事例　{example[0]} ／ {example[1]}
              </div>
              <button type="button" onClick={() => reference(undefined)}>
                解除
              </button>
            </div>
          )}
          <label>
            お名前
            <input required pattern=".*\S.*" maxLength={60} />
          </label>
          <label>
            メールアドレス
            <input required type="email" pattern=".+@.+\..+" />
          </label>
          <label>
            ご相談の種類
            <select
              required
              value={service}
              onChange={(e) => {
                choose(e.target.value);
                if (example && services[+example[2]][1] !== e.target.value)
                  reference(undefined);
              }}
            >
              <option value="">選択してください</option>
              {services.map((s) => (
                <option key={s[0]}>{s[1]}</option>
              ))}
              <option>その他</option>
            </select>
          </label>
          <label>
            ご相談内容
            <textarea
              required
              maxLength={2000}
              rows={5}
              placeholder="車種・年式、気になる症状、ご希望の時期など、わかる範囲でお書きください。"
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "ご相談内容を入力してください",
                )
              }
            />
          </label>
          <label>
            <input type="checkbox" required />{" "}
            <a href={siteUrl("/privacy")} target="_blank" className="underline">
              プライバシーポリシー
            </a>
            に同意する
          </label>
          <button className="btn">
            送信する（デモ）
            <ArrowRight />
          </button>
        </form>
      )}
    </div>
  );
}

export function Workshop() {
  const [id, select] = useState(1);
  const [car, title, k, time, price, comment] = works[id];
  return (
    <div className="showcase">
      <div>
        <Compare key={id} id={id} />
        <p className="caption">
          左右に動かして比較　／　AI生成による架空の施工例
        </p>
      </div>
      <div>
        <div className="case-nav">
          <span>CASE　0{id + 1}　/　06</span>
          {[-1, 1].map((step) => (
            <button
              key={step}
              aria-label={step === 1 ? "次の事例" : "前の事例"}
              onClick={() => select((id + step + works.length) % works.length)}
            >
              {step === 1 ? <ArrowRight /> : <ArrowLeft />}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <small>
            {services[+k][1]}　／　{car}
          </small>
          <h3>{title}</h3>
          <p>{comment}</p>
          <div className="spec">
            <div>
              施工期間<strong>{time}</strong>
            </div>
            <div>
              参考費用（税込）<strong>¥{price}</strong>
            </div>
          </div>
        </div>
        <a className="text-link" href={siteUrl("/works/" + (id + 1))}>
          この事例を詳しく見る
          <ArrowRight />
        </a>
      </div>
    </div>
  );
}
