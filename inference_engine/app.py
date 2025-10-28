from flask import Flask, request, jsonify
from flask_cors import CORS
from engine import forward_chaining, load_rules

app = Flask(__name__)
CORS(app)

@app.route("/api/diagnose", methods=["POST"])
def diagnose():
    data = request.get_json()
    user_evidence = data.get("user_evidence", {})

    rules = load_rules("rules.json")
    result, trace = forward_chaining(rules, user_evidence)

    return jsonify({
        "result": result,
        "trace": trace
    })

if __name__ == "__main__":
    app.run(debug=True)
