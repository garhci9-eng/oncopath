import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export function Disclaimer() {
  const { t } = useApp();
  return (
    <div className="disclaimer" role="note">
      <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 9v4M12 17h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.7 3.86a2 2 0 0 0-3.4 0Z" />
      </svg>
      <div>
        <strong>{t("disclaimer_strong")}</strong> {t("disclaimer_body")}
      </div>
    </div>
  );
}

function Toggle({ options, value, onChange, kind }) {
  return (
    <div className={`toggle ${kind || ""}`} role="group">
      {options.map((o) => (
        <button
          key={o.value}
          className={value === o.value ? "active" : ""}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Layout({ children }) {
  const { lang, setLang, mode, setMode, t } = useApp();

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link to="/" className="brand" aria-label="OncoPath home">
            <span className="mark">OncoPath<span className="dot">.</span></span>
            <span className="sub">{t("sub")}</span>
          </Link>
          <div className="header-controls">
            <Toggle
              kind="mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: "clin", label: t("mode_clin") },
                { value: "pt", label: t("mode_pt") },
              ]}
            />
            <Toggle
              value={lang}
              onChange={setLang}
              options={[
                { value: "ko", label: t("lang_ko") },
                { value: "en", label: t("lang_en") },
              ]}
            />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="col">
            <div className="brand" style={{ marginBottom: 10 }}>
              <span className="mark" style={{ fontSize: 18 }}>OncoPath<span className="dot">.</span></span>
            </div>
            <p style={{ margin: 0 }}>{t("footer_purpose")}</p>
          </div>
          <div className="col">
            <p style={{ margin: 0 }}>{t("footer_data")}</p>
            <p style={{ marginTop: 8 }}>
              <Link to="/about">{t("nav_about")}</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
