import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { Disclaimer } from "../components/Layout.jsx";

export default function About() {
  const { lang, t } = useApp();

  const body = {
    ko: {
      h: "이 프로젝트에 대하여",
      p1: "OncoPath는 암종을 중심으로 표적항암제와 항암 프로토콜을 정리해 보여주는 공익 목적의 오픈소스 참고 자료입니다. 같은 정보를 의료진 모드와 환자 모드로 나누어, 필요한 깊이로 읽을 수 있게 설계했습니다.",
      h2: "두 가지 모드",
      pclin: "의료진 모드 — 레지멘, 용량, 핵심 모니터링, 근거 임상시험을 함께 표시합니다.",
      ppt: "환자 모드 — 어떤 치료인지, 어떻게 받는지, 흔한 부작용, 주치의에게 물어볼 것을 평이한 언어로 설명합니다.",
      h3: "한계와 책임",
      p2: "여기 담긴 내용은 공개된 진료지침과 규제기관 라벨을 요약한 교육 자료이며, 특정 환자에 대한 의학적 조언이나 처방이 아닙니다. 지침은 계속 갱신되므로, 실제 임상 적용 전에는 반드시 최신 원문과 담당 의료진의 판단을 따르십시오.",
      back: "암종 목록으로",
    },
    en: {
      h: "About this project",
      p1: "OncoPath is an open-source, public-benefit reference that organizes targeted cancer therapies and protocols around the cancer type. The same content is split into a clinician mode and a patient mode, so each reader gets the right depth.",
      h2: "Two modes",
      pclin: "Clinician mode — shows the regimen, dosing, key monitoring, and the supporting trial.",
      ppt: "Patient mode — explains what the treatment is, how it's given, common effects, and questions to ask, in plain language.",
      h3: "Limits and responsibility",
      p2: "The content here summarizes public guidelines and regulatory labels for education. It is not medical advice for any specific patient and not a prescription. Guidelines change, so always rely on the current source and your care team before any clinical use.",
      back: "Back to cancer types",
    },
  }[lang];

  return (
    <section className="detail-head">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <Link to="/" className="back">← {body.back}</Link>
        <h1>{body.h}</h1>
        <p className="overview">{body.p1}</p>

        <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 22, marginTop: 32 }}>{body.h2}</h2>
        <p style={{ color: "var(--muted)" }}>{body.pclin}</p>
        <p style={{ color: "var(--muted)" }}>{body.ppt}</p>

        <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 22, marginTop: 32 }}>{body.h3}</h2>
        <p style={{ color: "var(--muted)" }}>{body.p2}</p>

        <div style={{ marginTop: 24 }}>
          <Disclaimer />
        </div>
      </div>
    </section>
  );
}
