"""Independent schema checks for the shared, unpublished M2A binding corpus.

Schema validity is intentionally distinct from the Rust semantic status oracle.
Registry semantic parity and full APDS 1.1 readiness remain later freeze gates.
"""

import json
import unittest
from pathlib import Path

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1] / "standards/agentpm"


class BindingCandidateSchemaTests(unittest.TestCase):
    def test_shared_schema_cases(self):
        validators = {}
        for version in ["1.0.0", "1.1.0"]:
            schema = json.loads((ROOT / version / "manifest.schema.json").read_text())
            Draft202012Validator.check_schema(schema)
            validators[version] = Draft202012Validator(schema)
        corpus = json.loads((ROOT / "1.1.0/conformance/bindings.json").read_text())
        for case in corpus["cases"]:
            with self.subTest(case=case["id"]):
                manifest = case["manifest"]
                version = manifest["standard"]["version"]
                validator = validators.get(version, validators["1.1.0"])
                errors = list(validator.iter_errors(manifest))
                self.assertEqual(not errors, case["schema_valid"], str(errors))


if __name__ == "__main__":
    unittest.main()
