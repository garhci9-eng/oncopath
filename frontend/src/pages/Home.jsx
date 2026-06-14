import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { api } from "../api.js";
import { Disclaimer } from "../components/Layout.jsx";

function CancerCard({ c }) {
  const { f } = useApp();
  return (
    <Link to={`/cancer/${c.code}`} className="card">
      <div className="cat">{f(c, "category")}</div>
      <h3>{f(c, "name")}</h3>
      <p className="overview">{f(c, "overview").slice(0, 96)}…</p>
      <div className="foot">
        <span className="count">{c.protocol_count} protocols</span>
        <span className="arrow" aria-hidden>→</span>
      </div>
    </Link>
  );
}

export default function Home() {
  const { t } = useApp();
  const [cancers, setCancers] = useState(null);

  useEffect(() => {
    api.cancerTypes().then(setCancers).catch(() => setCancers([]));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">{t("hero_eyebrow")}</div>
          <h1>
            {t("hero_title_a")}
            <em>{t("hero_title_em")}</em>
            {t("hero_title_b")}
          </h1>
          <p className="lede">{t("hero_lede")}</p>
          <Disclaimer />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="num">{t("section_cancers_num")}</span>
            <h2>{t("section_cancers")}</h2>
          </div>
          {cancers === null ? (
            <div className="state">{t("loading")}</div>
          ) : (
            <div className="grid">
              {cancers.map((c) => (
                <CancerCard key={c.code} c={c} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
