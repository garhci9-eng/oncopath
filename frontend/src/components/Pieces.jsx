import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export function Tag({ children, variant }) {
  return <span className={`tag ${variant || ""}`}>{children}</span>;
}

export function BiomarkerTag({ marker }) {
  const { f } = useApp();
  return (
    <Tag variant="biomarker" title={f(marker, "name")}>
      {marker.code}
    </Tag>
  );
}

export function DrugChip({ drug }) {
  const { f } = useApp();
  return (
    <Link to={`/drug/${drug.code}`} className="drug-chip">
      <span className="dn">{f(drug, "generic")}</span>
      <span className="dr">{drug.target} · {f(drug, "role")}</span>
    </Link>
  );
}

/* The treatment-pathway node: one protocol on the rail */
export function ProtocolNode({ proto }) {
  const { f, t, mode } = useApp();

  return (
    <div className="proto-node" data-line={proto.line}>
      <div className="proto-card">
        <div className="top">
          <Tag variant="line">{f(proto, "line_label")}</Tag>
          {proto.biomarkers.map((b) => (
            <BiomarkerTag key={b.code} marker={b} />
          ))}
        </div>
        <h3>{f(proto, "name")}</h3>
        <div className="intent">{f(proto, "intent")}</div>

        <div className="drugs">
          {proto.drugs.map((d) => (
            <DrugChip key={d.code} drug={d} />
          ))}
        </div>

        {mode === "clin" ? (
          <div className="mode-block clin">
            <div className="row">
              <span className="k">{t("regimen")}</span>
              <span className="v strong">{f(proto, "regimen")}</span>
            </div>
            <div className="row">
              <span className="k">{t("monitoring")}</span>
              <span className="v">{f(proto, "key_monitoring")}</span>
            </div>
            <div className="row">
              <span className="k">{t("evidence")}</span>
              <span className="v">{f(proto, "evidence")}</span>
            </div>
          </div>
        ) : (
          <div className="mode-block pt">
            <div className="row">
              <span className="k">{t("what_is")}</span>
              <span className="v">{f(proto, "patient_what")}</span>
            </div>
            <div className="row">
              <span className="k">{t("how_given")}</span>
              <span className="v">{f(proto, "patient_how")}</span>
            </div>
            <div className="row">
              <span className="k">{t("effects")}</span>
              <span className="v">{f(proto, "patient_effects")}</span>
            </div>
            <div className="row">
              <span className="k">{t("questions")}</span>
              <span className="v">{f(proto, "patient_questions")}</span>
            </div>
          </div>
        )}

        {mode === "clin" && proto.sources?.length > 0 && (
          <div className="sources" aria-label={t("sources")}>
            {proto.sources.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
