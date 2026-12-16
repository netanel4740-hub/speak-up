// האוזן השנייה: זיהוי דיבור שרץ בתוך הטלפון, בלי שרת ובלי תשלום (Moonshine).
// משתמשים בה רק כשגוגל לא הבין משפט: היא מקשיבה להקלטה של אותו ניסיון, ומכריעה.
// יורדת פעם אחת (בערך 63 מגה), ונשמרת בטלפון.
const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
const MODEL = 'onnx-community/moonshine-base-ONNX';

let asrP = null;
const prog = {};
let onProg = null;

export function load(cb) {
  if (cb) onProg = cb;
  if (!asrP) {
    asrP = (async () => {
      const T = await import(LIB);
      T.env.allowLocalModels = false;
      return T.pipeline('automatic-speech-recognition', MODEL, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: p => {
          if (p.status !== 'progress' || !p.total) return;
          prog[p.file] = [p.loaded, p.total];
          const v = Object.values(prog);
          const pct = Math.round(v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0) * 100);
          if (onProg) onProg(pct);
        }
      });
    })().catch(err => { asrP = null; throw err; });
  }
  return asrP;
}

// כבר נשמרה בטלפון? (בלי להוריד)
export async function cached() {
  try {
    const c = await caches.open('transformers-cache');
    const keys = await c.keys();
    return keys.some(k => k.url.includes('moonshine-base') && k.url.includes('decoder_model_merged'));
  } catch { return false; }
}

// מקבלת הקלטה, ומחזירה מה היא שמעה: עד שתי גרסאות (בלי ריפוד ועם ריפוד שקט), כי לפעמים אחת מהן נחתכת
export async function hear(blob) {
  const asr = await load();
  const buf = await blob.arrayBuffer();
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC({ sampleRate: 16000 });
  let audio;
  try { audio = (await ctx.decodeAudioData(buf)).getChannelData(0); }
  finally { try { ctx.close(); } catch { /* ריק */ } }
  if (!audio || audio.length < 1600) return [];
  const run = async a => {
    // אורך תשובה לפי אורך ההקלטה. בלי זה היא עוצרת באמצע או חוזרת על עצמה
    const out = await asr(a, { max_new_tokens: Math.min(80, Math.ceil(a.length / 16000 * 6.5) + 4) });
    // אם בכל זאת חזרה על עצמה (Sarah. Sarah. Sarah.), חותכים
    return String((out && out.text) || '').trim().replace(/(\b[\w' ,]+?[.?!]?)(\s+\1)+$/i, '$1');
  };
  const pad = 8000, padded = new Float32Array(audio.length + 2 * pad);
  padded.set(audio, pad);
  const res = [await run(audio), await run(padded)].filter(Boolean);
  return [...new Set(res)].sort((x, y) => y.length - x.length);
}
