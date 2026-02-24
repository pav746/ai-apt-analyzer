import sys
import json

text = sys.argv[1].lower()

vulnerabilities = []

if "sql injection" in text:
    vulnerabilities.append({
        "type": "SQL Injection",
        "severity": "High"
    })

if "xss" in text:
    vulnerabilities.append({
        "type": "Cross-Site Scripting",
        "severity": "Medium"
    })

if "missing security headers" in text:
    vulnerabilities.append({
        "type": "Missing Security Headers",
        "severity": "Low"
    })

print(json.dumps(vulnerabilities))