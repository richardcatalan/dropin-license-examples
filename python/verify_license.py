import json
import os
import urllib.parse
import urllib.request

# 1-line migration from https://api.lemonsqueezy.com
API_BASE = os.environ.get(
    "DROPIN_API_BASE", "https://api.decadynamics.com"
)
LICENSE_KEY = os.environ.get("LICENSE_KEY", "DEMO-ACTIVE-KEY")


def post_form(endpoint: str, payload: dict[str, str]) -> tuple[int, dict]:
    encoded = urllib.parse.urlencode(payload).encode("utf-8")
    req = urllib.request.Request(
        f"{API_BASE}{endpoint}",
        data=encoded,
        headers={
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.status, json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    status, data = post_form("/v1/licenses/validate", {"license_key": LICENSE_KEY})
    print(f"HTTP {status} valid={data.get('valid')} status={data.get('license_key', {}).get('status')}")
