# OncoPath · 표적항암 치료 길잡이

A bilingual (Korean / English), public-benefit reference web app that organizes **targeted cancer therapies and treatment protocols by cancer type**, with separate **clinician** and **patient** reading modes.

암종을 중심으로 **표적항암제와 항암 프로토콜을 정리**해 보여주는 영·한 병기, 공익 목적의 오픈소스 웹앱입니다. **의료진 모드**와 **환자 모드**를 분리해 같은 정보를 필요한 깊이로 제공합니다.

---

## ⚠️ Important / 중요 고지

**EN —** This project is an **educational reference** that summarizes publicly available clinical guidelines and regulatory drug labels. It is **not medical advice, not a prescription, and not a clinical decision system.** Guidelines change; always rely on the current source documents and a qualified care team before any clinical use.

**KO —** 이 프로젝트는 공개된 진료지침과 규제기관 약물 라벨을 요약한 **교육용 참고 자료**입니다. **의학적 조언·처방·임상 의사결정 시스템이 아닙니다.** 지침은 갱신되므로, 실제 임상 적용 전에는 반드시 최신 원문과 자격을 갖춘 의료진의 판단을 따르십시오.

---

## Features / 주요 기능

- **Cancer-type-centric structure** — 암종 → 프로토콜(차수별) → 표적항암제 / 바이오마커
- **Treatment pathway rail** — 1차 → 2차 → 후속 차수를 바이오마커 게이트와 함께 시각화
- **Two modes / 모드 분리**
  - *Clinician / 의료진* — regimen, dosing, key monitoring, supporting evidence (레지멘·용량·모니터링·근거)
  - *Patient / 환자* — what it is, how it's given, common effects, questions to ask (평이한 설명)
- **Bilingual** — instant KO ↔ EN switch across the whole app
- **Source attribution** — every protocol lists its reference guidelines/labels

## Tech stack / 기술 스택

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite + React Router |
| Backend | Flask (read-only REST API) |
| Data | A single curated `seed_data.json` (no DB — easy to PR new content) |
| Type | IBM Plex Sans KR / Mono / Serif |

The clinical content lives in **`backend/data/seed_data.json`**. Contributing a new protocol or cancer type is just an edit + pull request — no migrations.

## Getting started / 실행 방법

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py            # serves on http://localhost:5001
```

### Frontend
```bash
cd frontend
npm install
npm run dev             # serves on http://localhost:5173 (proxies /api → :5001)
```

Open http://localhost:5173.

## Project structure / 구조

```
oncopath/
├── backend/
│   ├── app.py                 # Flask REST API
│   ├── requirements.txt
│   └── data/seed_data.json    # ← all clinical reference content
└── frontend/
    └── src/
        ├── context/AppContext.jsx   # language + mode state, UI strings
        ├── api.js
        ├── components/              # Layout, pathway nodes, tags, chips
        └── pages/                   # Home, CancerDetail, DrugDetail, About
```

## Contributing clinical content / 콘텐츠 기여

When adding or editing protocols, please:
1. Cite a recognized guideline (e.g., NCCN, ESMO, ELN) or a regulatory label as the `sources`.
2. Keep dosing at the level of the published label/guideline and never present it as patient-specific instruction.
3. Fill **both** language fields (`*_en` / `*_ko`) and **both** modes (clinician fields + `patient_*` fields).
4. Remember the audience: patient-mode text must be plain-language and must never read as a self-administration guide.

## License / 라이선스

MIT — see [LICENSE](./LICENSE). The code is MIT; the clinical summaries are provided for education without warranty of accuracy or fitness for clinical use.
