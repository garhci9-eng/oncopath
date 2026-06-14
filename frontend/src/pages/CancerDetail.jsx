import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { api } from "../api.js";
import { Tag, ProtocolNode } from "../components/Pieces.jsx";
import { Disclaimer } from "../components/Layout.jsx";

export default function CancerDetail() {
  const { code } = useParams();
  const { f, t } = useApp();
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    setData(null);
    api.cancerDetail(code).then(setData).catch(() => setErr(true));
  }, [code]);

  if (err) return <div className="wrap state">{t("not_found")}</div>;
  if (!data) return <div className="wrap state">{t("loading")}</div>;

  return (
    <>
      <section className="detail-head">
        <div className="wrap">
          <Link to="/" className="back">← {t("back_home")}</Link>
          <div className="meta-row">
            <Tag>{f(data, "category")}</Tag>
          </div>
          <h1>{f(data, "name")}</h1>
          <p className="overview">{f(data, "overview")}</p>
          <div className="biomarker-note">{f(data, "biomarker_note")}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="num">PATH</span>
            <h2>{t("pathway_title")}</h2>
          </div>
          <div className="pathway">
            {data.protocols.map((p) => (
              <ProtocolNode key={p.code} proto={p} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Disclaimer />
          </div>
        </div>
      </section>
    </>
  );
}
