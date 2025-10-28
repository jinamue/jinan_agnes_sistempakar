import json
from collections import defaultdict

def load_rules(path = "inference_engine/rules.json"):
    """Baca file rules.json"""
    with open(path, "r", encoding = "utf-8") as f:
        return json.load(f)
    
def load_disease_names(path = "inference_engine/disease_names.py"):
    """Import nama penyakit"""    
    from inference_engine.disease_names import disease_names
    return disease_names


def cf_he(cf_expert, cf_user):
    return cf_expert * cf_user

def combine_cf(cf_old, cf_new):
    return cf_old + cf_new * (1 - cf_old)


def forward_chaining(rules, user_evidence):
    hypothesis_cf = defaultdict(float)
    trace = []

    for rule in rules:
        symptoms = rule["if"]
        disease = rule["then"]
        cf_expert = float(rule["cf"])

        if all(symptom in user_evidence for symptom in symptoms):
            cf_user = min(user_evidence[s] for s in symptoms)
            cf_he_val = cf_he(cf_expert, cf_user)

            prev_cf = hypothesis_cf[disease]
            new_cf = combine_cf(prev_cf, cf_he_val) if prev_cf else cf_he_val

            hypothesis_cf[disease] = new_cf
            trace.append({
                "rule_id": rule["id"],
                "disease": disease,
                "cf_he": cf_he_val,
                "cf_final": new_cf
            })

    return hypothesis_cf, trace



if __name__ == "__main__":
    rules = load_rules()
    disease_names = load_disease_names()

    # contoh input user
    user_input = {
        "G1": 0.8,
        "G2": 0.6,
        "G3": 0.4,
        "G8": 1.0
    }

    results, trace = forward_chaining(rules, user_input)

    print("\n=== HASIL DIAGNOSA ===")
    for code, cf in results.items():
        print(f"{disease_names.get(code, code)} : {cf*100:.2f}%")

    print("\n=== JEJAK INFERENSI ===")
    for step in trace:
        print(step)