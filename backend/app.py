"""
OncoPath backend — Flask REST API
Serves bilingual, cancer-type-centric targeted-therapy protocol data.

This API exposes read-only reference content. It is NOT a prescribing system.
"""
import json
import os
from flask import Flask, jsonify, abort
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data", "seed_data.json")


def load_data():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


DATA = load_data()
DRUGS = {d["code"]: d for d in DATA["drugs"]}
BIOMARKERS = {b["code"]: b for b in DATA["biomarkers"]}
CANCERS = {c["code"]: c for c in DATA["cancer_types"]}
PROTOCOLS = {p["code"]: p for p in DATA["protocols"]}


def expand_protocol(p):
    """Attach full biomarker and drug objects to a protocol record."""
    out = dict(p)
    out["biomarkers"] = [BIOMARKERS[b] for b in p.get("biomarkers", []) if b in BIOMARKERS]
    out["drugs"] = [
        {**DRUGS[d["code"]], "role_en": d.get("role_en"), "role_ko": d.get("role_ko")}
        for d in p.get("drugs", []) if d["code"] in DRUGS
    ]
    return out


def create_app():
    app = Flask(__name__)
    CORS(app)

    @app.get("/api/meta")
    def meta():
        return jsonify(DATA["_meta"])

    @app.get("/api/cancer-types")
    def cancer_types():
        result = []
        for c in DATA["cancer_types"]:
            protos = [p for p in DATA["protocols"] if p["cancer_type"] == c["code"]]
            result.append({**c, "protocol_count": len(protos)})
        return jsonify(result)

    @app.get("/api/cancer-types/<code>")
    def cancer_detail(code):
        cancer = CANCERS.get(code)
        if not cancer:
            abort(404, description="Cancer type not found")
        protos = [
            expand_protocol(p) for p in DATA["protocols"] if p["cancer_type"] == code
        ]
        protos.sort(key=lambda x: x.get("line", 99))
        return jsonify({**cancer, "protocols": protos})

    @app.get("/api/protocols/<code>")
    def protocol_detail(code):
        p = PROTOCOLS.get(code)
        if not p:
            abort(404, description="Protocol not found")
        full = expand_protocol(p)
        full["cancer_type_obj"] = CANCERS.get(p["cancer_type"])
        return jsonify(full)

    @app.get("/api/drugs")
    def drugs():
        return jsonify(DATA["drugs"])

    @app.get("/api/drugs/<code>")
    def drug_detail(code):
        d = DRUGS.get(code)
        if not d:
            abort(404, description="Drug not found")
        used_in = [
            {"code": p["code"], "name_en": p["name_en"], "name_ko": p["name_ko"],
             "cancer_type": p["cancer_type"]}
            for p in DATA["protocols"]
            if any(x["code"] == code for x in p.get("drugs", []))
        ]
        return jsonify({**d, "used_in": used_in})

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": str(e.description)}), 404

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True, port=5001)
