// Génération des 6 images via Replicate FLUX schnell.
// Clé passée UNIQUEMENT via process.env.REPLICATE_API_TOKEN.
import { writeFile, mkdir, access, readFile } from "node:fs/promises";
import { constants } from "node:fs";

// Charge .env.local (gitignored) si la variable d'env n'est pas déjà définie.
async function loadEnvLocal() {
  if (process.env.REPLICATE_API_TOKEN) return;
  try {
    const txt = await readFile(".env.local", "utf8");
    for (const line of txt.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.+?)\s*$/);
      if (m) process.env[m[1]] = m[2];
    }
  } catch { /* ignore */ }
}
await loadEnvLocal();

const TOKEN = process.env.REPLICATE_API_TOKEN;
if (!TOKEN) {
  console.error("✖ REPLICATE_API_TOKEN absent. export REPLICATE_API_TOKEN=... puis relancer.");
  process.exit(1);
}

const OUT_DIR = "public/images";
const ENDPOINT =
  "https://api.replicate.com/v1/models/black-forest-labs/flux-schnell/predictions";

// Lumière FROIDE et clinique partout, cohérente. Pas de visages.
const COMMON =
  "cool clinical daylight, soft diffused light, modern medical interior photography, " +
  "navy and warm beige palette, candid, natural imperfections, 35mm film grain, " +
  "photorealistic, 4K, no plastic look, no CGI, no text, no watermark, no faces, no close-up faces";

const IMAGES = [
  {
    name: "hero",
    aspect_ratio: "16:9",
    prompt: `Wide-angle interior of a luxurious modern dental periodontics clinic reception, immaculate clean space, warm wood and navy accents, large windows, empty waiting area, architectural shot, ${COMMON}`,
  },
  {
    name: "service-1",
    aspect_ratio: "4:3",
    prompt: `Close-up of sterile dental instruments neatly arranged on a clean tray in a modern clinic, shallow depth of field, hands only with gloves in soft focus background, ${COMMON}`,
  },
  {
    name: "service-2",
    aspect_ratio: "4:3",
    prompt: `Macro photograph of a single dental implant model and 3D dental scan on a clean white surface in a modern lab, technology detail, ${COMMON}`,
  },
  {
    name: "service-3",
    aspect_ratio: "4:3",
    prompt: `Modern dental imaging equipment and digital 3D radiography screen glowing softly in a clean clinic room, wide shot, no people, ${COMMON}`,
  },
  {
    name: "editorial",
    aspect_ratio: "3:2",
    prompt: `Elegant modern dental treatment room interior, ergonomic chair, large window with soft daylight, plants, calm minimalist design with navy and beige tones, wide angle, no people, ${COMMON}`,
  },
  {
    name: "cta",
    aspect_ratio: "16:9",
    prompt: `Bright minimalist dental clinic corridor with soft daylight, clean architectural lines, navy doors and beige walls, wide angle, no people, ${COMMON}`,
  },
];

async function exists(p) {
  try { await access(p, constants.F_OK); return true; } catch { return false; }
}

async function genOne(img, attempt = 0) {
  const dest = `${OUT_DIR}/${img.name}.webp`;
  if (await exists(dest)) { console.log(`↷ ${img.name}.webp déjà présent, sauté.`); return; }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      Prefer: "wait",
    },
    body: JSON.stringify({
      input: {
        prompt: img.prompt,
        aspect_ratio: img.aspect_ratio,
        num_outputs: 1,
        output_format: "webp",
        output_quality: 90,
        go_fast: true,
        num_inference_steps: 4,
      },
    }),
  });

  if (res.status === 429) {
    const ra = Number(res.headers.get("retry-after") || 12);
    console.log(`⏳ 429 sur ${img.name}, attente ${ra + 2}s...`);
    await new Promise((r) => setTimeout(r, (ra + 2) * 1000));
    return genOne(img, attempt + 1);
  }

  const data = await res.json();
  if (!res.ok) {
    console.error(`✖ Échec ${img.name} (HTTP ${res.status}):`, data?.detail || JSON.stringify(data));
    if (res.status === 402) {
      console.error("→ 402 : pas de crédit Replicate, ou crédit sur un autre compte que la clé.");
    }
    process.exit(1);
  }

  const url = Array.isArray(data.output) ? data.output[0] : data.output;
  if (!url) { console.error(`✖ Pas d'URL de sortie pour ${img.name}:`, JSON.stringify(data)); process.exit(1); }

  const bin = await fetch(url);
  const buf = Buffer.from(await bin.arrayBuffer());
  await writeFile(dest, buf);
  console.log(`✔ ${img.name}.webp écrit (${(buf.length / 1024).toFixed(0)} Ko).`);
}

(async () => {
  await mkdir(OUT_DIR, { recursive: true });
  // Test d'abord UNE image.
  console.log("→ Test de la première image...");
  await genOne(IMAGES[0]);
  for (let i = 1; i < IMAGES.length; i++) {
    await new Promise((r) => setTimeout(r, 12000)); // respecte le bridage <5$
    await genOne(IMAGES[i]);
  }
  console.log("✓ Terminé.");
})();
