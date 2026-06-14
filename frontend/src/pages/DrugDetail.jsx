import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { api } from "../api.js";
import { Tag } from "../components/Pieces.jsx";

function Row({ label, value, danger }) {
  if (!value) return null;
  return (
    <div className="def-row">
      <span className="k">{label}</span>
      <span className={`v ${danger ? "danger" : ""}`}>{value}</span>
    </div>
  );
}

export default function DrugDetail() {
  const { code } = useParams();
  const { f, t, mode } = useApp();
  const [drug, setDrug] = useState(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    setDrug(null);
    api.drug(code).then(setDrug).catch(() => setErr(true));
  }, [code]);

  if (err) return <div className="wrap state">{t("not_found")}</div>;
  if (!drug) return <div className="wrap state">{t("loading")}</div>;

  return (
    <section className="detail-head">
      <div className="wrap">
        <Link to="/" className="back">← {t("back_home")}</Link>
        <div className="meta-row">
          <Tag variant="biomarker">{drug.target}</Tag>
          <Tag>{drug.brand}</Tag>
        </div>
        <h1>{f(drug, "generic")}</h1>
        <p className="overview">{f(drug, "class")}</p>

        <div style={{ marginTop: 24, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 8, padding: "8px 20px" }}>
          <Row label={t("target")} value={drug.target} />
          <Row label={t("class")} value={f(drug, "class")} />
          <Row label={t("mechanism")} value={f(drug, "mechanism")} />
          <Row label={t("common_ae")} value={f(drug, "common_ae")} />
          <Row label={t("serious_ae")} value={f(drug, "serious_ae")} danger />
          {mode === "clin" && (
            <Row label={t("drug_monitoring")} value={f(drug, "monitoring")} />
          )}
        </div>

        {drug.used_in?.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div className="section-head">
              <span className="num">USED IN</span>
              <h2>{t("used_in")}</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {drug.used_in.map((u) => (
                <Link
                  key={u.code}
                  to={`/cancer/${u.cancer_type}`}
                  className="drug-chip"
                  style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span className="dn">{f(u, "name")}</span>
                  <span className="dr">→</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
