// Zero-dependency Node.js 20+ / Electron / Tauri example for DropIn License.
// 1-line change from Lemon Squeezy: swap "https://api.lemonsqueezy.com" below.

const API_BASE =
  process.env.DROPIN_API_BASE || 'https://api.decadynamics.com';
const LICENSE_KEY = process.env.LICENSE_KEY || 'DEMO-ACTIVE-KEY';
const INSTANCE_NAME = process.env.INSTANCE_NAME || 'Example-Workstation';

async function postForm(endpoint, params) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(params).toString(),
  });
  return { status: res.status, data: await res.json() };
}

async function main() {
  console.log(`Testing against ${API_BASE} with key=${LICENSE_KEY}`);

  // 1. Validate existing or unused license key
  const preValidate = await postForm('/v1/licenses/validate', { license_key: LICENSE_KEY });
  console.log('Pre-validate:', preValidate.status, preValidate.data.valid);
  if (preValidate.status !== 200 || preValidate.data.valid !== true) {
    throw new Error(`Expected valid: true, got ${JSON.stringify(preValidate)}`);
  }

  // 2. Activate device seat
  const act = await postForm('/v1/licenses/activate', {
    license_key: LICENSE_KEY,
    instance_name: INSTANCE_NAME,
  });
  console.log('Activate:', act.status, act.data.activated, act.data.instance?.id);
  if (act.status !== 200 || !act.data.instance?.id) {
    throw new Error(`Activation failed: ${JSON.stringify(act)}`);
  }

  // 3. Validate specific instance_id
  const instValidate = await postForm('/v1/licenses/validate', {
    license_key: LICENSE_KEY,
    instance_id: act.data.instance.id,
  });
  console.log('Instance validate:', instValidate.status, instValidate.data.valid);
  if (instValidate.status !== 200 || instValidate.data.valid !== true) {
    throw new Error(`Instance validation failed: ${JSON.stringify(instValidate)}`);
  }

  // 4. Clean up demo seat via deactivate
  const deact = await postForm('/v1/licenses/deactivate', {
    license_key: LICENSE_KEY,
    instance_id: act.data.instance.id,
  });
  console.log('Deactivate:', deact.status, deact.data.deactivated);
  if (deact.status !== 200 || deact.data.deactivated !== true) {
    throw new Error(`Deactivation failed: ${JSON.stringify(deact)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
