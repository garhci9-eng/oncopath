import { createContext, useContext, useState, useCallback } from "react";

const AppCtx = createContext(null);

// UI chrome strings (content strings come bilingual from the API)
export const STRINGS = {
  ko: {
    sub: "표적항암 치료 길잡이",
    nav_about: "소개",
    hero_eyebrow: "암종별 표적치료 · 프로토콜 참고자료",
    hero_title_a: "치료의 ",
    hero_title_em: "경로",
    hero_title_b: "를, 한눈에",
    hero_lede:
      "암종을 고르면 바이오마커에 따라 어떤 표적항암제와 프로토콜이 어느 차수에서 쓰이는지 정리해 보여줍니다. 의료진 모드와 환자 모드를 전환해 같은 정보를 다른 깊이로 확인하세요.",
    disclaimer_strong: "참고용 자료입니다.",
    disclaimer_body:
      "이 사이트는 공개된 진료지침·라벨을 요약한 교육 목적 자료이며, 의학적 조언이나 처방이 아닙니다. 실제 치료 결정은 반드시 담당 의료진과 상의하세요.",
    section_cancers_num: "01",
    section_cancers: "암종 선택",
    pathway_title: "치료 경로 (차수별)",
    mode_clin: "의료진",
    mode_pt: "환자",
    lang_ko: "한국어",
    lang_en: "EN",
    back_home: "암종 목록",
    back_cancer: "암종으로",
    biomarker_required: "필요 바이오마커",
    regimen: "레지멘",
    monitoring: "주요 모니터링",
    evidence: "근거",
    what_is: "어떤 치료인가요",
    how_given: "어떻게 받나요",
    effects: "흔한 부작용",
    questions: "주치의에게 물어볼 것",
    sources: "출처",
    used_in: "사용 프로토콜",
    target: "표적",
    mechanism: "작용 기전",
    class: "약물 분류",
    common_ae: "흔한 이상반응",
    serious_ae: "중대한 이상반응",
    drug_monitoring: "모니터링",
    loading: "불러오는 중…",
    not_found: "찾을 수 없습니다.",
    footer_purpose:
      "공익 목적의 오픈소스 프로젝트입니다. 표적항암제와 항암 프로토콜 정보에 대한 접근성을 높이기 위해 만들어졌습니다.",
    footer_data: "데이터는 공개 진료지침·규제기관 라벨 기반 · 처방 근거 아님",
  },
  en: {
    sub: "Targeted cancer therapy guide",
    nav_about: "About",
    hero_eyebrow: "Cancer-type targeted therapy · protocol reference",
    hero_title_a: "See the ",
    hero_title_em: "pathway",
    hero_title_b: " of treatment",
    hero_lede:
      "Pick a cancer type and see which targeted drugs and protocols apply at each line of therapy, gated by biomarker. Switch between clinician and patient modes to read the same information at the right depth.",
    disclaimer_strong: "Reference only.",
    disclaimer_body:
      "This site summarizes publicly available guidelines and labels for education. It is not medical advice or a prescription. Always discuss real treatment decisions with your care team.",
    section_cancers_num: "01",
    section_cancers: "Choose a cancer type",
    pathway_title: "Treatment pathway (by line)",
    mode_clin: "Clinician",
    mode_pt: "Patient",
    lang_ko: "한국어",
    lang_en: "EN",
    back_home: "Cancer types",
    back_cancer: "Back to cancer type",
    biomarker_required: "Required biomarker",
    regimen: "Regimen",
    monitoring: "Key monitoring",
    evidence: "Evidence",
    what_is: "What it is",
    how_given: "How it's given",
    effects: "Common effects",
    questions: "Questions to ask",
    sources: "Sources",
    used_in: "Used in protocols",
    target: "Target",
    mechanism: "Mechanism",
    class: "Drug class",
    common_ae: "Common adverse events",
    serious_ae: "Serious adverse events",
    drug_monitoring: "Monitoring",
    loading: "Loading…",
    not_found: "Not found.",
    footer_purpose:
      "An open-source, public-benefit project built to widen access to information about targeted cancer therapies and protocols.",
    footer_data: "Data based on public guidelines and regulatory labels · not a prescribing source",
  },
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState("ko");
  const [mode, setMode] = useState("clin"); // 'clin' | 'pt'

  // pick the right bilingual field from an API object, e.g. f(obj, 'name') -> obj.name_ko / name_en
  const f = useCallback(
    (obj, key) => (obj ? obj[`${key}_${lang}`] ?? obj[`${key}_en`] ?? "" : ""),
    [lang]
  );
  const t = useCallback((key) => STRINGS[lang][key] ?? key, [lang]);

  return (
    <AppCtx.Provider value={{ lang, setLang, mode, setMode, f, t }}>
      {children}
    </AppCtx.Provider>
  );
}

export const useApp = () => useContext(AppCtx);
