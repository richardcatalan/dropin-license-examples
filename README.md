# DropIn License — 1-Line Lemon Squeezy Migration Examples

Drop-in code examples for replacing `https://api.lemonsqueezy.com` with [DropIn License](https://licenses.decadynamics.com/lemon-squeezy-license-api-alternative) before the **March 31, 2027** Lemon Squeezy shutdown.

- **Free Interactive Sandbox:** https://licenses.decadynamics.com/#sandbox
- **Full Stripe Migration Playbook:** https://licenses.decadynamics.com/migrate-from-lemon-squeezy-to-stripe
- **Alternatives Comparison:** https://licenses.decadynamics.com/compare/dropin-vs-lemonsqueezy-alternatives

## The Only Diff Needed

```diff
- const API_BASE = "https://api.lemonsqueezy.com";
+ const API_BASE = "https://api.decadynamics.com";
```

## Included Examples (Zero External SDKs)

| Stack | File | Run Command |
|-------|------|-------------|
| Node.js 20+ / Electron / Tauri | [`node-electron/verify-license.mjs`](./node-electron/verify-license.mjs) | `node node-electron/verify-license.mjs` |
| Python 3 stdlib | [`python/verify_license.py`](./python/verify_license.py) | `python python/verify_license.py` |
| Swift / macOS / iOS | [`swift/LicenseClient.swift`](./swift/LicenseClient.swift) | Call `LicenseClient.validate(...)` |
| Go CLI / Desktop | [`go/main.go`](./go/main.go) | `go run ./go/main.go` |

Every example defaults to the live public sandbox key `DEMO-ACTIVE-KEY` so you can test immediately with no account required.

## Publish as a Standalone Public GitHub Repo (For Developer Discovery & SEO)

Keep your main backend repository **private** and push only this `examples/` folder as a public repo:

```powershell
cd examples
git init
git add .
git commit -m "docs: 1-line Lemon Squeezy License API migration examples"
git branch -M main
git remote add origin https://github.com/richardcatalan/dropin-license-examples.git
git push -u origin main
```

---
*DropIn License by DecaDynamics is an independent service and is not affiliated with, endorsed by, or sponsored by Lemon Squeezy or Stripe.*
