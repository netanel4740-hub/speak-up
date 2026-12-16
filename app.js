// Speak Up · אנגלית מדוברת
// אפליקציה אישית: שיעור יומי קצר, הקראה בקול, בדיקת דיבור במיקרופון, חזרות חכמות ומעקב התקדמות.
// הכל נשמר בדפדפן (localStorage). אין שרת ואין צורך בחשבון.
(function () {
  'use strict';
  const APP_V = ((document.currentScript && /[?&]v=(\d+)/.exec(document.currentScript.src)) || [])[1] || '';
  const KEY = 'speakup:v1';
  const COURSE = window.COURSE || [];
  const GRAMMAR = window.GRAMMAR || [];
  const app = document.getElementById('app');

  // ---------- תוכנית הלימוד ----------
  const CARDS = {};
  const LESSONS = [];
  const SAYN = window.SAYN || {}; // איך מבטאים, בעברית מנוקדת
  COURSE.forEach((u, ui) => {
    const un = ui + 1;
    u.lessons.forEach((list, li) => {
      const ids = list.map((p, pi) => {
        const id = `${un}-${li + 1}-${pi + 1}`;
        CARDS[id] = { id, en: p[0], he: p[1], say: SAYN[p[0]] || p[2], unit: un, lesson: li + 1 };
        return id;
      });
      LESSONS.push({ id: `u${un}-l${li + 1}`, unit: un, k: li + 1, kind: 'learn', cards: ids });
      // היום השלישי בשבוע: 10 מילים חשובות, כל אחת עם משפט לדוגמה
      if (li === 1 && u.words) {
        const wids = u.words.map((w, wi) => {
          const id = `${un}-v-${wi + 1}`;
          CARDS[id] = { id, en: w[0], he: w[1], say: SAYN[w[0]] || w[2], ex: w[3], exHe: w[4], unit: un, lesson: 'v', word: true };
          return id;
        });
        LESSONS.push({ id: `u${un}-v`, unit: un, k: 0, kind: 'words', cards: wids });
      }
    });
    LESSONS.push({ id: `u${un}-d`, unit: un, k: 5, kind: 'dialog' });
    LESSONS.push({ id: `u${un}-w`, unit: un, k: 6, kind: 'week' });
  });
    const unitCards = un => Object.values(CARDS).filter(c => c.unit === un).map(c => c.id);
  const lessonTitle = L => L.kind === 'month' ? 'מבחן סוף חודש' : L.kind === 'dialog' ? `שיחה: ${COURSE[L.unit - 1].dialog.title}`
    : L.kind === 'week' ? 'חזרה שבועית' : L.kind === 'words' ? 'מילים חשובות' : `שיעור ${L.k}`;
  const lessonSub = L => L.kind === 'month' ? '20 שאלות על כל החודש, כולל דיבור' : L.kind === 'dialog' ? 'משחק תפקידים בקול'
    : L.kind === 'week' ? '12 ביטויים מכל השבוע, הכל בקול'
      : L.kind === 'words' ? L.cards.slice(0, 4).map(id => CARDS[id].en).join(' · ')
      : L.cards.slice(0, 2).map(id => CARDS[id].he.replace(/[.!?]$/, '')).join(' · ');
  // חלוקה לחודשים, לפי השבוע שבו כל חודש מתחיל
  const MONTHS = { 1: 'חודש 1 · היסודות', 5: 'חודש 2 · הבית, האוכל והקניות', 9: 'חודש 3 · יוצאים החוצה', 13: 'חודש 4 · חברים, טלפון וטיולים', 17: 'חודש 5 · לדבר על הכל', 22: 'חודש 6 · מדברים שוטף', 27: 'חודש 7 · שלב 2: סיפורים, דעות ועבודה', 31: 'חודש 8 · שלב 2: חוויות, חלומות ושפה טבעית' };
  const MONTH_STARTS = Object.keys(MONTHS).map(Number);
  const monthUnits = m => { const a = MONTH_STARTS[m], b = MONTH_STARTS[m + 1] || COURSE.length + 1; return Array.from({ length: b - a }, (_, i) => a + i); };
  // מבחן סוף חודש: אחרי החזרה השבועית של השבוע האחרון בכל חודש
  MONTH_STARTS.forEach((_, m) => {
    const units = monthUnits(m);
    const last = units[units.length - 1];
    const at = LESSONS.findIndex(L => L.id === `u${last}-w`);
    LESSONS.splice(at + 1, 0, { id: `u${last}-m`, unit: last, k: 8, kind: 'month', month: m });
  });
  const perUnit = un => LESSONS.filter(L => L.unit === un).length;

  // ---------- שמירה ----------
  const today = () => ymd(new Date());
  function ymd(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
  function addDays(s, n) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); }
  const DEFAULTS = { name: 'נתנאל', goal: 15, rate: 'normal', voice: '', say: true, theme: 'sunny', remind: '' };

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) { s.settings = { ...DEFAULTS, ...s.settings }; return s; }
    } catch { /* ריק */ }
    return { v: 1, cards: {}, done: {}, days: {}, settings: { ...DEFAULTS }, started: today() };
  }
  let S = load();

  // ---------- המשפטים שלי ----------
  // משפטים שהמשתמש כתב בעצמו. נכנסים לחזרות כמו כל ביטוי (unit 0 = לא שייך לשבוע).
  const SOUNDS = window.SOUNDS || [];
  function addMineCard(m) { CARDS[m.id] = { id: m.id, en: m.en, he: m.he, say: '', unit: 0, lesson: 'my', mine: true }; }
  function syncMine() {
    Object.keys(CARDS).filter(id => CARDS[id].mine).forEach(id => delete CARDS[id]);
    (S.mine || []).forEach(addMineCard);
  }
  syncMine();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('הדפדפן לא הצליח לשמור. כדאי לשמור גיבוי בהגדרות.'); }
  }

  // ---------- חזרות חכמות (שיטת הקופסאות) ----------
  // קופסה 1: חוזר מחר. 2: בעוד 3 ימים. 3: שבוע. 4: שבועיים וחצי. 5: חודש.
  const IV = [0, 1, 3, 7, 16, 35];
  // how: 'hint' = נזכרת רק עם רמז (נשאר באותה קופסה, וחוזר מחר)
  //      'passive' = זיהית בשמיעה או בסידור מילים. זה מעלה רק עד קופסה 3: "יודע" (4-5) רק כשאמרת לבד מעברית
  function grade(id, ok, how = '') {
    const c = S.cards[id] || (S.cards[id] = { box: 0, right: 0, wrong: 0 });
    if (ok && how === 'hint') { c.box = Math.max(1, c.box || 0); c.due = addDays(today(), 1); c.last = today(); save(); return; }
    if (ok) { c.right++; const b = c.box || 0; c.box = how === 'passive' && b >= 3 ? b : Math.min(5, b + 1); }
    else { c.wrong++; c.box = 1; }
    c.due = addDays(today(), IV[c.box]);
    c.last = today();
    save();
  }
  // ---------- המשפטים שטעיתי בהם ----------
  // כל משפט שטעית בו (או אמרת רק עם רמז) נשמר. אחרי שתגיד אותו נכון לבד פעמיים, בפעמים שונות, הוא יוצא מהרשימה
  const MISS_SRC = { lesson: 'בשיעור', review: 'בחזרה', drive: 'בנסיעה', miss: 'בתרגול הטעויות' };
  function missAdd(id, src) {
    if (!CARDS[id]) return;
    const M = S.miss || (S.miss = {});
    const m = M[id] || (M[id] = { n: 0, fix: 0 });
    m.n++; m.fix = 0; m.at = today(); m.src = src;
  }
  // מחזיר true אם המשפט תוקן לגמרי ויצא מהרשימה
  function missFix(id) {
    const m = S.miss && S.miss[id];
    if (!m || m.fixAt === today()) return false; // נכון פעמיים באותו יום עוד לא אומר שזה נשאר
    m.fix = (m.fix || 0) + 1; m.fixAt = today();
    if (m.fix < 2) return false;
    delete S.miss[id]; S.missFixed = (S.missFixed || 0) + 1;
    return true;
  }
  const missIds = () => Object.keys(S.miss || {}).filter(id => CARDS[id])
    .sort((a, b) => (S.miss[b].at || '').localeCompare(S.miss[a].at || '') || S.miss[b].n - S.miss[a].n);
  const cardState = id => {
    const c = S.cards[id];
    if (!c || !c.box) return 'new';
    if (c.wrong >= 2 && c.box < 3) return 'hard';
    return c.box >= 4 ? 'known' : 'learning';
  };
  // "יודע להגיד" = בפעם האחרונה אמרת את הביטוי לבד מעברית, בלי רמז. "מבין" = למדת, אבל עוד לא אמרת לבד
  const sayState = id => { const c = S.cards[id]; if (!c || !c.box) return 'new'; return c.say === 'ok' ? 'say' : 'get'; };
  const dueCards = () => Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box && S.cards[id].due <= today());

  // ---------- התקדמות ----------
  const lessonIndex = () => { const i = LESSONS.findIndex(L => !S.done[L.id]); return i < 0 ? LESSONS.length : i; };
  const nextLesson = () => LESSONS[lessonIndex()] || null;
  const isOpen = L => LESSONS.indexOf(L) <= lessonIndex();
  const unitDone = un => LESSONS.filter(L => L.unit === un && S.done[L.id]).length;
  function logDay(sec, correct) {
    const d = S.days[today()] || (S.days[today()] = { sec: 0, xp: 0, sessions: 0 });
    d.sec += Math.min(sec, 45 * 60);
    d.xp += correct;
    d.sessions++;
    try { const rn = route().name; if (DAILY[rn] && rn === dailyKey() && !dailyDone()) markDaily(); } catch { /* ריק */ }
    save();
  }
  function streak() {
    let n = 0;
    let d = today();
    // יום נחשב אם עשית בו משהו באפליקציה, או הקשבת לפחות 3 דקות בנסיעה
    const act = x => x && (x.sessions || (x.listen || 0) >= 180);
    if (!act(S.days[d])) d = addDays(d, -1);
    while (act(S.days[d])) { n++; d = addDays(d, -1); }
    return n;
  }
  // ---------- מצב אינטנסיבי: תאריך יעד ותוכנית יומית ----------
  const doneCount = () => LESSONS.filter(L => S.done[L.id]).length;
  const doneTodayCount = () => LESSONS.filter(L => S.done[L.id] === today()).length;
  const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
  const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });
  // כמה שיעורים ביום צריך כדי לסיים עד התאריך. מה שכבר עשית היום נספר להיום.
  const rateFor = target => (LESSONS.length - doneCount() + doneTodayCount()) / Math.max(1, dayDiff(today(), target) + 1);
  const lessonsWord = n => n === 1 ? 'שיעור אחד' : `${n} שיעורים`;
  const fmtMonth = d => new Date(d + 'T12:00:00').toLocaleDateString('he-IL', { month: 'long', year: 'numeric' });
  const spanWord = d => d < 14 ? (d === 1 ? 'יום אחד' : `${d} ימים`) : d < 60 ? `${Math.round(d / 7)} שבועות` : `${Math.round(d / 30.4)} חודשים`;
  // תחזית: לפי הקצב האמיתי שלך בשבועיים האחרונים (או מאז שהתחלת, אם זה פחות), מתי תסיים את הקורס.
  // היום נספר רק אם כבר עשית בו שיעור, כדי שבוקר בלי שיעור עוד לא יוריד את הקצב
  function forecastInfo() {
    const left = LESSONS.length - doneCount();
    if (!left) return null;
    const dates = Object.values(S.done).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
    const last = doneTodayCount() ? today() : addDays(today(), -1);
    const N = dates.length ? Math.min(14, dayDiff(dates[0], last) + 1) : 0;
    if (N < 3) return { early: true };
    const n = dates.filter(d => d >= addDays(last, -(N - 1)) && d <= last).length;
    if (!n) return { stalled: true };
    const pace = n / N;
    const end = addDays(today(), Math.ceil(left / pace) - (doneTodayCount() ? 1 : 0));
    const P = S.settings.plan;
    return { N, n, pace, perWeek: Math.round(pace * 7), end, left,
      diff: P ? dayDiff(P.target, end) : null, need: P ? Math.ceil(rateFor(P.target) * 7) : null };
  }
  function forecastHtml() {
    const F = forecastInfo();
    if (!F) return '';
    if (F.early) return `<section class="card fc"><h3>התחזית שלך</h3><p>עוד מוקדם לתחזית. כמה ימים אחרי השיעור הראשון אראה לך מתי תסיים את הקורס בקצב שלך.</p></section>`;
    if (F.stalled) return `<section class="card fc"><h3>התחזית שלך</h3><p>בשבועיים האחרונים לא עשית שיעורים, אז אין לפי מה לחשב. שיעור אחד היום, והתחזית חוזרת.</p></section>`;
    const P = S.settings.plan;
    const span = F.N >= 14 ? 'בשבועיים האחרונים' : `ב-${F.N} הימים האחרונים`;
    const verdict = F.diff == null ? ''
      : F.diff <= 0 ? `<p class="fc__v good"><b>${F.diff === 0 ? 'בדיוק ביעד שלך.' : `${spanWord(-F.diff)} לפני היעד שלך.`}</b> ככה ממשיכים.</p>`
        : `<p class="fc__v late"><b>${spanWord(F.diff)} אחרי היעד שלך.</b> כדי להגיע בזמן צריך בערך ${F.need} שיעורים בשבוע, ואתה עושה ${F.perWeek}.</p>`;
    const weak = memInfo().weak ? '<p class="fc__note">הזיכרון שלך חלש עכשיו, אז התוכנית מאטה לשיעור אחד ביום עד שהוא יתחזק. זה דוחה קצת את הסיום, אבל שומר על מה שלמדת.</p>' : '';
    return `<section class="card fc"><h3>התחזית שלך</h3>
        <p class="fc__big">בקצב שלך תסיים בערך ב${fmtMonth(F.end)}</p>
        <p>${span} עשית ${lessonsWord(F.n)}, כלומר בערך ${F.perWeek === 1 ? 'שיעור אחד' : `${F.perWeek} שיעורים`} בשבוע. נשארו ${lessonsWord(F.left)}.</p>
        ${P ? `<div class="fc__rows"><div><span>היעד שלך</span><b>${fmtDate(P.target)}</b></div><div><span>בקצב שלך</span><b>${fmtDate(F.end)}</b></div></div>` : ''}
        ${verdict}${weak}
      </section>`;
  }
  function planInfo() {
    const P = S.settings.plan;
    if (!P) return null;
    const total = LESSONS.length, dc = doneCount();
    const left = total - dc;
    const daysLeft = dayDiff(today(), P.target) + 1;
    const rate = left ? rateFor(P.target) : 0;
    const perWeek = Math.round(rate * 7);
    // איפה היית אמור להיות עד אתמול, ועד סוף היום, לפי קצב קבוע מיום שקבעת את התוכנית
    const span = Math.max(1, dayDiff(P.start, P.target) + 1);
    const passed = Math.min(span, Math.max(0, dayDiff(P.start, today())));
    const expAt = d => P.from + Math.round((total - P.from) * Math.min(span, d) / span);
    const behind = expAt(passed) - dc; // חיובי = מאחור, גם אחרי מה שעשית היום
    const ahead = dc - expAt(passed + 1); // חיובי = עשית יותר מהמכסה של היום
    // המכסה של היום: מה שצריך כדי להיות בקצב בסוף היום (לפחות 1, ולא יותר משיעור מעל הקצב הרגיל)
    const M = memInfo();
    let perDay = left ? Math.min(Math.max(1, expAt(passed + 1) - (dc - doneTodayCount())), Math.ceil(rate) + 1) : 0;
    if (left && M.weak) perDay = 1;
    const status = left && M.brake ? ['קודם חזרה, אחר כך שיעור חדש', `${M.why} כדאי לרענן לפני שממשיכים, ורק אחר כך שיעור אחד.`]
      : left && M.weak ? ['היום: חזרה ושיעור אחד', 'עשית חזרה, יפה. הזיכרון עוד מתחזק, אז היום מספיק שיעור אחד. כשהזיכרון יחזור, חוזרים לקצב הרגיל.']
      : !left ? ['סיימת את כל הקורס!', 'כל הכבוד. עכשיו ממשיכים עם חזרות, שיחות וסדרות באנגלית.']
      : daysLeft < 1 ? ['תאריך היעד עבר', `נשארו ${lessonsWord(left)}. כדאי לקבוע תאריך חדש.`]
        : behind > 0 ? [`מאחור ב${behind === 1 ? 'שיעור אחד' : `-${behind} שיעורים`}`, 'אפשר להשלים היום או בימים הקרובים. גם שיעור נוסף אחד עוזר.']
          : ahead >= 2 ? [`לפני הלוח ב-${ahead} שיעורים`, 'מעולה! ככה תגיע ליעד ואפילו לפניו.']
            : ['בקצב!', 'ככה מגיעים ליעד. להמשיך בדיוק ככה.'];
    return { target: P.target, total, dc, left, daysLeft, perDay, perWeek, rate, behind, status, expected: expAt(passed + 1), mem: M };
  }

  // ---------- סרגל הדרך: מאיפה התחלת, איפה אתה, ולאן מגיעים ----------
  // הרמות לפי השבוע שבו כל אחת מתחילה. האחוז = כמה מהשיעורים בדרך ליעד כבר מאחוריך.
  const LEVEL_STOPS = [
    [1, 'מתחיל', 'מתחיל: מילים ומשפטים ראשונים'],
    [5, 'בסיסי', 'בסיסי: מסתדר במצבים פשוטים'],
    [13, 'מסתדר', 'מסתדר ביום-יום: קניות, טלפון, טיולים'],
    [22, 'שוטף', 'מדבר שוטף על נושאים מוכרים'],
    [27, 'בינוני', 'בינוני: סיפורים, דעות ועבודה']
  ];
  const unitPos = un => { const i = LESSONS.findIndex(L => L.unit === un); return i < 0 ? 100 : i / LESSONS.length * 100; };
  // כמה מהקורס אתה באמת יודע עכשיו: כל ביטוי ומילה נספרים לפי הקופסה שלהם בחזרות,
  // וביטוי שעבר הרבה זמן מאז שהיה צריך לחזור עליו נחלש בהדרגה (כנראה נשכח)
  const BOX_W = [0, 0.35, 0.55, 0.75, 0.9, 1];
  // כמה הביטוי עוד טרי: 1 = בזמן. כל יום שעובר אחרי מועד החזרה מחליש אותו, ומהר יותר בביטוי חדש
  function cardFresh(c) {
    const I = IV[c.box] || 1;
    const od = c.due ? Math.max(0, dayDiff(c.due, today())) : 0;
    return I / (I + od);
  }
  function cardStrength(c) {
    if (!c || !c.box) return 0;
    return BOX_W[c.box] * cardFresh(c);
  }
  // הזיכרון שלך: כמה ממה שלמדת אתה עוד זוכר, כמה חזרות מחכות, וכמה אתה יודע להגיד לבד.
  // כשהזיכרון נחלש, התוכנית מבקשת קודם חזרה ומורידה את המכסה של היום לשיעור אחד
  const MEM_KEEP = 70, MEM_DUE = 25;
  function memInfo() {
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0);
    const keep = learned.length ? Math.round(learned.reduce((t, id) => t + cardFresh(S.cards[id]), 0) / learned.length * 100) : 100;
    const due = dueCards().length;
    const sayPct = learned.length ? Math.round(learned.filter(id => sayState(id) === 'say').length / learned.length * 100) : 0;
    const revToday = !!(S.days[today()] || {}).rev;
    const weak = doneCount() >= 4 && due > 0 && (keep < MEM_KEEP || due >= MEM_DUE);
    const why = [keep < MEM_KEEP ? `אתה זוכר בערך ${keep}% ממה שלמדת.` : '', due >= MEM_DUE ? `מחכות לך ${due} חזרות.` : ''].filter(Boolean).join(' ');
    return { learned: learned.length, keep, due, sayPct, revToday, weak, brake: weak && !revToday, why };
  }
  function knowPct() {
    const ids = Object.keys(CARDS).filter(id => CARDS[id].unit > 0);
    if (!ids.length) return 0;
    const sum = ids.reduce((t, id) => t + cardStrength(S.cards[id]), 0);
    return Math.round(sum / ids.length * 100);
  }
  function sayHtml() {
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0);
    if (!learned.length) return '';
    const n = learned.filter(id => sayState(id) === 'say').length;
    const pct = Math.round(n / learned.length * 100);
    return `<a class="ruler__say" href="#/words" data-words-get>
        <div class="ruler__say-row"><b>יודע להגיד: ${pct}%</b><span>${n} מתוך ${learned.length} ביטויים שלמדת</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <small>${n === learned.length ? 'כל מה שלמדת, אתה יודע להגיד בעצמך. מצוין!' : `עוד ${learned.length - n} שאתה רק מבין. לחץ כדי לתרגל אותם.`}</small></a>`;
  }
  function rulerHtml() {
    const total = LESSONS.length, dc = doneCount();
    const now = Math.round(dc / total * 100);
    const know = Math.min(now || 100, knowPct());
    const stops = LEVEL_STOPS.map(([un, short, long]) => ({ un, short, long, pos: unitPos(un), at: LESSONS.findIndex(L => L.unit === un) }));
    const cur = [...stops].reverse().find(x => dc >= x.at) || stops[0];
    const nxt = stops.find(x => x.at > dc);
    const startU = S.placed && S.placed.unit > 1 ? S.placed.unit : 1;
    const start = Math.round(unitPos(startU));
    const PI = planInfo();
    const exp = PI && PI.left ? Math.min(100, Math.round(PI.expected / total * 100)) : null;
    const edge = x => x < 6 ? 'edge-s' : x > 94 ? 'edge-e' : '';
    const labels = [...stops.map(x => [x.pos, x.short, x === cur]), [100, 'היעד', !nxt && dc >= total]];
    // פער: עברת הרבה יותר ממה שאתה זוכר
    const M = memInfo();
    const keep = M.keep, due = M.due;
    const gap = !dc || !M.learned ? '' : keep < MEM_KEEP
      ? `<div class="ruler__gap"><p><b>חלק ממה שלמדת מתחיל להישכח.</b> אתה זוכר בערך ${keep}% ממה שלמדת. ביטויים שלא חוזרים עליהם בזמן מתחילים להישכח, וחזרה קצרה מעלה את האחוז.</p>
          ${due ? `<button class="btn small" data-go="review">${icon('repeat')} חזרה של היום (${due})</button>` : `<button class="btn small" data-quick>${icon('repeat')} חזרה של 2 דקות</button>`}</div>`
      : `<p class="ruler__gap ok"><b>אתה זוכר טוב את מה שלמדת</b> (בערך ${keep}%). ככה ממשיכים.</p>`;
    return `<section class="card ruler" aria-label="הדרך שלך: אתה יודע ${know} אחוז, עברת ${now} אחוז">
        <div class="ruler__head"><div><h3>הדרך שלך</h3><small>מהיום הראשון ועד היעד</small></div>
          <div class="ruler__pcts"><div class="ruler__stat"><b class="ruler__pct">${know}%</b><small>אתה יודע</small></div><div class="ruler__stat pass"><b>${now}%</b><small>עברת</small></div></div></div>
        <div class="ruler__track">
          <i class="ruler__fill pass" style="width:${now}%"></i>
          ${know ? `<i class="ruler__fill" style="width:${know}%"></i>` : ''}
          ${stops.slice(1).map(x => `<span class="ruler__tick ${dc >= x.at ? 'on' : ''}" style="inset-inline-start:${x.pos}%"></span>`).join('')}
          ${start > 0 ? `<span class="ruler__start" style="inset-inline-start:${start}%" title="כאן התחלת"></span>` : ''}
          ${exp != null ? `<span class="ruler__plan" style="inset-inline-start:${exp}%" title="לפי התוכנית"></span>` : ''}
          <span class="ruler__me" style="inset-inline-start:${now}%"></span>
        </div>
        <div class="ruler__labels">${labels.map(([pos, t, on], i) => `<span class="${i % 2 ? 'low' : ''} ${on ? 'cur' : ''} ${edge(pos)}" style="inset-inline-start:${pos}%">${t}</span>`).join('')}</div>
        <p class="ruler__now">${dc >= total ? '<b>עברת את כל הקורס!</b> מכאן ממשיכים עם שיחות, סדרות וחזרות, עד שגם "אתה יודע" יגיע ל-100%.'
          : `<b>עכשיו: ${esc(cur.long)}.</b> ${nxt ? `עוד ${lessonsWord(nxt.at - dc)} לרמה הבאה: ${esc(nxt.long)}.` : `עוד ${lessonsWord(total - dc)} ליעד.`}`}</p>
        ${gap}
        ${sayHtml()}
        <p class="ruler__goal"><b>היעד:</b> לדבר על כל נושא של יום-יום, לספר, להסביר ולהגיד דעה, בביטחון.</p>
        <div class="ruler__legend">
          <span><i class="lg-know"></i><span class="lg-t"><b>אתה יודע (${know}%):</b> כמה מהביטויים והמילים בקורס אתה זוכר עכשיו, לפי החזרות. יורד כששוכחים.</span></span>
          <span><i class="lg-pass"></i><span class="lg-t"><b>עברת (${now}%):</b> כמה שיעורים סיימת.</span></span>
          ${start > 0 ? `<span><i class="lg-start"></i>כאן התחלת (${start}%)</span>` : ''}${exp != null ? `<span><i class="lg-plan"></i>לפי התוכנית היית אמור להיות ב-${exp}%</span>` : ''}
        </div>
      </section>`;
  }

  // דקות ביום: תרגול באפליקציה ועוד האזנה בנסיעה
  const dayMin = d => { const x = S.days[d] || {}; return Math.round(((x.sec || 0) + (x.listen || 0)) / 60); };
  const minutesToday = () => dayMin(today());
  const learnedCount = () => Object.values(S.cards).filter(c => c.box > 0).length;
  const knownCount = () => Object.values(S.cards).filter(c => c.box >= 4).length;

  // ---------- כלים ----------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // טקסט עברי עם קטעים באנגלית: כל קטע אנגלי מבודד, כדי שהסדר לא יתבלגן
  // קטע אנגלי כולל גם סוגריים, לוכסנים ומספרים שבתוכו, כדי שלא יתפרק לחתיכות
  const mix = s => String(s).split(/([A-Za-z][A-Za-z0-9'\-()]*(?:(?:[ ,]+|\s*\/\s*)[A-Za-z0-9(][A-Za-z0-9'\-()]*)*[?!.]?)/)
    .map((p, i) => {
      if (!(i % 2)) return esc(p);
      // סוגר שנפתח בטקסט העברי נשאר מחוץ לקטע האנגלי
      const m = (p.match(/\)/g) || []).length > (p.match(/\(/g) || []).length && p.match(/^(.*)(\)[?!.]?)$/);
      return m ? `<bdi class="en">${esc(m[1])}</bdi>${esc(m[2])}` : `<bdi class="en">${esc(p)}</bdi>`;
    }).join('');
  const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- מילות קישור: למה ככה? ----------
  function gramIn(en) {
    const s = ' ' + String(en).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    const out = [], skip = new Set();
    for (const g of GRAMMAR) {
      if (skip.has(g.w)) continue;
      if (g.m.some(p => s.includes(' ' + p + ' '))) { out.push(g); (g.skip || []).forEach(x => skip.add(x)); }
      if (out.length >= 3) break;
    }
    return out;
  }
  // כל דוגמה בשורה משלה: אנגלית למעלה, תרגום מתחת
  const gramEx = ex => ex.split(/(?<=[.!?])\s+(?=[A-Za-z])/).map(part => {
    const [en, he] = part.split(' = ');
    return `<div class="gram__pair"><span class="en" dir="ltr">${esc(en)}</span>${he ? `<span>${esc(he)}</span>` : ''}</div>`;
  }).join('');
  const gramHtml = g => `<b>${mix(g.t)}</b><p>${mix(g.b)}</p><div class="gram__ex">${gramEx(g.ex)}</div>`;
  const GRAM_HINT = '<small>לחץ על מילה כדי לראות למה היא שם ומתי משתמשים בה.</small>';
  // open: לפתוח לבד הסבר של מילה שעוד לא ראית
  function gramBlock(en, open = true) {
    const gs = gramIn(en);
    if (!gs.length) return '';
    S.gram = S.gram || {};
    const sel = open ? gs.findIndex(g => !S.gram[g.w]) : -1;
    if (sel >= 0) { S.gram[gs[sel].w] = 1; save(); }
    return `<section class="gram" data-gram>
      <p class="gram__h">${icon('book')} למה ככה? המילים הקטנות במשפט</p>
      <div class="gram__chips">${gs.map((g, i) => `<button class="gram__chip ${i === sel ? 'on' : ''}" data-gk="${GRAMMAR.indexOf(g)}" aria-expanded="${i === sel}">${esc(g.w)}</button>`).join('')}</div>
      <div class="gram__body" data-gram-body aria-live="polite">${sel >= 0 ? gramHtml(gs[sel]) : GRAM_HINT}</div>
    </section>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-gk]');
    if (!b) return;
    const box = b.closest('[data-gram]');
    const g = GRAMMAR[+b.dataset.gk];
    const was = b.classList.contains('on');
    box.querySelectorAll('[data-gk]').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-expanded', 'false'); });
    if (was) { box.querySelector('[data-gram-body]').innerHTML = GRAM_HINT; return; }
    b.classList.add('on'); b.setAttribute('aria-expanded', 'true');
    box.querySelector('[data-gram-body]').innerHTML = gramHtml(g);
    S.gram = S.gram || {}; S.gram[g.w] = 1; save();
  });
  let toastTimer;
  function toast(msg) {
    document.querySelector('.toast')?.remove();
    const t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 3500);
  }

  const ICONS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    path: '<circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8.2 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.8"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M9 7h6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    slow: '<path d="M4 16c0-4 3.5-7 8-7s8 3 8 7z"/><path d="M20 16h1.5M6 16l-1 3M18 16l1 3M12 9V7.5M9 12.5h6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
    pen: '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5L18 7M9 7V4.5h6V7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 1.5.5 2.5 1.5 3 0-3 .5-5.5 1-8z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    chat: '<path d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.3-3.5A7.9 7.9 0 0 1 4 12z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    back: '<path d="M9 6l6 6-6 6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5M5 16h14M5 16v2.5M19 16v2.5M4 11h16"/><circle cx="8" cy="13.5" r=".6"/><circle cx="16" cy="13.5" r=".6"/>',
    next: '<path d="M6 5l9 7-9 7zM18 5v14"/>',
    prev: '<path d="M18 5l-9 7 9 7zM6 5v14"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>'
  };
  const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  // ---------- קול: קבצי שמע מוכנים ----------
  // לכל משפט ומילה בקורס יש קובץ שמע מוכן, בקול טבעי אחד (ובשיחות, הדמות השנייה בקול של גבר).
  // קובץ שמע מתנגן כמו מוזיקה, ולכן לא נחתך בבלוטוס. אין קובץ (משפט שכתבת בעצמך)? מקריאים כמו קודם.
  const CLIP = { w: new Set(), m: new Set(), ready: false };
  fetch('audio/index.json').then(r => r.ok ? r.json() : null).then(j => {
    if (!j) return;
    CLIP.w = new Set(j.w); CLIP.m = new Set(j.m); CLIP.ready = true;
  }).catch(() => { /* בלי קבצים: מקריאים כמו קודם */ });
  const clipKey = t => { const s = String(t).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); return s ? s + (/\?\s*$/.test(t) ? '?' : '') : ''; };
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
  const clipName = k => fnv(k).toString(36) + fnv([...k].reverse().join('')).toString(36);
  const clipsOn = () => S.settings.clips !== false;
  function clipUrl(text, partner) {
    if (!CLIP.ready || !clipsOn()) return null;
    const k = clipKey(text);
    if (!k) return null;
    const n = clipName(k);
    if (partner && CLIP.m.has(n)) return `audio/${n}-m.mp3`;
    if (CLIP.w.has(n)) return `audio/${n}.mp3`;
    return null;
  }
  const clipEl = typeof Audio === 'function' ? new Audio() : null;
  if (clipEl) clipEl.preload = 'auto';
  let clipDone = null;
  const clipBusy = () => !!clipEl && !!clipDone;
  function clipStop() {
    if (!clipEl) return;
    try { clipEl.pause(); } catch { /* ריק */ }
    const d = clipDone; clipDone = null;
    if (d) d(true);
  }
  // מנגן קובץ. מחזיר true אם נוגן (או נעצר), false אם לא הצליח, ואז מקריאים במקום
  function clipPlay(url, rate = 1) {
    return new Promise(res => {
      clipStop();
      let fin = false;
      const end = ok => { if (fin) return; fin = true; clearTimeout(hard); clipEl.onended = clipEl.onerror = null; if (clipDone === end) clipDone = null; res(ok); };
      clipDone = end;
      clipEl.onended = () => end(true);
      clipEl.onerror = () => end(false);
      const hard = setTimeout(() => end(true), 30000);
      clipEl.src = url;
      try { clipEl.preservesPitch = true; clipEl.playbackRate = rate; } catch { /* ריק */ }
      const pr = clipEl.play();
      if (pr && pr.catch) pr.catch(() => end(false));
    });
  }
  const clipRate = opt => opt.rate ? Math.min(1.3, opt.rate * 0.95) : opt.slow ? 0.7 : S.settings.rate === 'slow' ? 0.85 : 1;

  // ---------- קול: הקראה ----------
  const TTS = 'speechSynthesis' in window;
  const ANDROID = /Android/i.test(navigator.userAgent);
  let voices = [];
  let heVoice = null;
  function loadVoices() {
    if (!TTS) return;
    const all = speechSynthesis.getVoices();
    voices = all.filter(v => /^en[-_]/i.test(v.lang));
    // באנדרואיד מעדיפים קול שמותקן בטלפון: קול מהאינטרנט נתקע כשהקליטה חלשה, ומתחיל את המשפט מחדש
    const he = all.filter(v => /^(he|iw)([-_]|$)/i.test(v.lang));
    heVoice = (ANDROID && he.find(v => v.localService)) || he[0] || null;
  }
  if (TTS) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (['settings', 'drive'].includes(route().name) && !DR.on) render(); }; }
  const PREFER = [/Google US English/i, /Aria.*Natural|Jenny.*Natural|Ava.*Natural|Andrew.*Natural/i, /Samantha/i, /Microsoft (Aria|Jenny|Zira)/i, /en[-_]US/i];
  function mainVoice() {
    if (S.settings.voice) { const v = voices.find(x => x.name === S.settings.voice); if (v) return v; }
    const pool = ANDROID && voices.some(v => v.localService) ? voices.filter(v => v.localService) : voices;
    for (const re of PREFER) { const v = pool.find(x => re.test(x.name) || re.test(x.lang)); if (v) return v; }
    return pool[0] || voices[0] || null;
  }
  function partnerVoice() {
    const main = mainVoice();
    const others = voices.filter(v => v !== main && /en[-_](US|GB)/i.test(v.lang));
    return others.find(v => /Natural|Google/i.test(v.name)) || others[0] || main;
  }
  // אחרי עצירה של הקראה, אנדרואיד צריך רגע קטן. בלי זה הוא משמיע חצי משפט, ואז מתחיל אותו מחדש
  // איך מקריאים. נקבע בבדיקת ההקראה, לפי מה שנשמע נקי בטלפון של המשתמש
  const TTS_MODES = {
    A: { label: 'הדרך הרגילה', voice: 1, rate: 1, gap: 0 },
    B: { label: 'בלי לבחור קול', voice: 0, rate: 0, gap: 0 },
    C: { label: 'במהירות רגילה', voice: 1, rate: 0, gap: 0 },
    D: { label: 'עם הפסקה קטנה לפני כל משפט', voice: 1, rate: 1, gap: 900 }
  };
  const ttsMode = () => TTS_MODES[S.settings.ttsMode] || TTS_MODES.A;
  let PLOG = (() => { try { return JSON.parse(localStorage.getItem('speakup:ttslog')) || []; } catch { return []; } })();
  let plT = 0;
  function plog(x) {
    const d = new Date();
    PLOG.push(`${d.toTimeString().slice(0, 8)}.${String(d.getMilliseconds()).padStart(3, '0')} ${x}`);
    if (PLOG.length > 500) PLOG = PLOG.slice(-500);
    clearTimeout(plT);
    plT = setTimeout(() => { try { localStorage.setItem('speakup:ttslog', JSON.stringify(PLOG)); } catch { /* ריק */ } }, 400);
  }
  document.addEventListener('visibilitychange', () => { if (DR.on) plog(document.hidden ? 'המסך: האפליקציה ברקע' : 'המסך: האפליקציה פתוחה'); });
  let lastSay = { t: '', at: 0 };
  let ttsTimer = 0, ttsWait = null;
  // עוצר הקראה, וגם הקראה שמחכה לרגע הקטן. מי שחיכה לה לא נשאר תקוע
  function ttsStop() {
    clipStop();
    if (!TTS) return;
    if (ttsTimer) { clearTimeout(ttsTimer); ttsTimer = 0; const w = ttsWait; ttsWait = null; if (w && w.onend) w.onend(); }
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  }
  function ttsGo(u) {
    window.__utt = u; // שומרים הפניה, כדי שהדפדפן לא יזרוק את ההקראה באמצע
    const busy = speechSynthesis.speaking || speechSynthesis.pending || !!ttsTimer;
    const g = ttsMode().gap;
    ttsStop();
    if (busy || ANDROID || g) { ttsWait = u; ttsTimer = setTimeout(() => { ttsTimer = 0; ttsWait = null; speechSynthesis.speak(u); }, (busy ? 180 : 60) + g); }
    else speechSynthesis.speak(u);
  }
  function speak(text, opt = {}) {
    const url = clipUrl(text, opt.partner);
    if (url) {
      const now = Date.now();
      if (text === lastSay.t && now - lastSay.at < 900 && clipBusy()) return Promise.resolve();
      lastSay = { t: text, at: now };
      if (TTS && (speechSynthesis.speaking || speechSynthesis.pending || ttsTimer)) { const t = ttsTimer; ttsTimer = 0; clearTimeout(t); const w = ttsWait; ttsWait = null; if (w && w.onend) w.onend(); speechSynthesis.cancel(); }
      return clipPlay(url, clipRate(opt)).then(ok => ok ? undefined : ttsSpeak(text, opt));
    }
    return ttsSpeak(text, opt);
  }
  function ttsSpeak(text, opt = {}) {
    return new Promise(resolve => {
      if (!TTS) return resolve();
      // אותו משפט פעמיים ברצף: לא קוטעים את הראשון באמצע
      const now = Date.now();
      if (text === lastSay.t && now - lastSay.at < 900 && (speechSynthesis.speaking || speechSynthesis.pending)) return resolve();
      lastSay = { t: text, at: now };
      const u = new SpeechSynthesisUtterance(text);
      const v = opt.partner ? partnerVoice() : mainVoice();
      const M = ttsMode();
      if (v && M.voice) u.voice = v;
      u.lang = (v && v.lang) || 'en-US';
      u.rate = opt.rate || (opt.slow ? 0.6 : (S.settings.rate === 'slow' ? 0.8 : M.rate ? 0.95 : 1));
      u.onend = u.onerror = () => resolve();
      ttsGo(u);
    });
  }

  // ---------- קול: זיהוי דיבור ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function listen(onInterim, onStart) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('unsupported'));
      if (TTS) ttsStop();
      stopListening();
      rec = new SR();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 10;
      rec.continuous = false;
      let alts = [];
      const seen = new Set(); // כל מה שהזיהוי שמע בדרך. לפעמים הוא שומע נכון, ואז "מתקן" לטעות
      let failed = null;
      rec.onresult = e => {
        const res = Array.from(e.results);
        const best = res.map(r => r[0].transcript).join(' ').trim();
        if (onInterim) onInterim(best);
        const last = res[res.length - 1];
        const head = res.slice(0, -1).map(r => r[0].transcript).join(' ');
        alts = [best, ...Array.from(last).slice(1).map(a => (head + ' ' + a.transcript).trim())];
        alts.forEach(a => seen.add(a));
      };
      rec.onerror = e => { failed = e.error; };
      rec.onstart = () => { if (onStart) onStart(); };
      rec.onend = () => {
        rec = null;
        if (failed && failed !== 'no-speech' && failed !== 'aborted') reject(new Error(failed));
        else resolve([...new Set([...alts, ...seen])].filter(Boolean));
      };
      try { rec.start(); } catch (err) { reject(err); }
    });
  }
  function stopListening() { if (micSess) micSess.abort(); if (rec) { try { rec.abort(); } catch { /* ריק */ } rec = null; } }
  function micError(err) {
    const m = String(err && err.message);
    if (/not-allowed|service-not-allowed/.test(m)) return 'צריך לאשר גישה למיקרופון. לחץ על סמל המנעול ליד הכתובת, ואפשר "מיקרופון".';
    if (/network/.test(m)) return 'זיהוי הדיבור צריך חיבור לאינטרנט. בדוק את החיבור ונסה שוב.';
    if (/audio-capture/.test(m)) return 'לא נמצא מיקרופון. בדוק שהוא מחובר.';
    return 'לא הצלחתי לשמוע. נסה שוב, קרוב יותר לטלפון.';
  }

  // השוואה בין מה שנאמר למה שצריך להגיד
  const CONTR = {
    "i'm": 'i am', "you're": 'you are', "it's": 'it is', "that's": 'that is', "what's": 'what is', "there's": 'there is',
    "i'll": 'i will', "you'll": 'you will', "i'd": 'i would', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "let's": 'let us', "he's": 'he is', "she's": 'she is',
    "we're": 'we are', "they're": 'they are', "o'clock": 'oclock', ok: 'okay',
    // הזיהוי לפעמים מוריד את הגרש
    its: 'it is', whats: 'what is', thats: 'that is', im: 'i am', dont: 'do not', doesnt: 'does not', didnt: 'did not', ill: 'i will', youre: 'you are',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "haven't": 'have not', "couldn't": 'could not', "wasn't": 'was not',
    gonna: 'going to', wanna: 'want to', gotta: 'got to', kinda: 'kind of', lemme: 'let me', gimme: 'give me', dunno: 'do not know',
    "aren't": 'are not', "it'll": 'it will', "we'll": 'we will', "he'll": 'he will', ive: 'i have', havent: 'have not', couldnt: 'could not', cant: 'cannot', wont: 'will not'
  };
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numWords(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
    if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numWords(n % 100) : '');
    return String(n).split('').map(d => ONES[+d]).join(' ');
  }
  const IGNORE = new Set(['netanel', 'herzl', 'sarah', 'mike', 'anna', 'emma']);
  function tokens(s) {
    let t = String(s).toLowerCase().replace(/[’‘`]/g, "'");
    t = t.replace(/(\d+):(\d\d)/g, (m, h, mm) => mm === '00' ? `${h} oclock` : `${h} ${mm}`);
    t = t.replace(/\d+/g, n => ' ' + numWords(+n) + ' ');
    t = t.replace(/\bwi[- ]?fi\b/g, 'wifi').replace(/\bcheck[- ]out\b/g, 'checkout');
    t = t.replace(/[^a-z' ]+/g, ' ');
    return t.split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || w.replace(/'/g, '')).split(' '));
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  // מילים שנשמעות אותו דבר. הזיהוי לא יכול לדעת איזו מהן אמרת, אז כולן נכונות
  const HOMO = {};
  [['their', 'there', 'theyre'], ['to', 'too', 'two'], ['for', 'four', 'fore'], ['here', 'hear'], ['no', 'know'], ['right', 'write'],
    ['by', 'buy', 'bye'], ['then', 'than'], ['our', 'hour'], ['one', 'won'], ['see', 'sea'], ['meet', 'meat'], ['week', 'weak'],
    ['wait', 'weight'], ['wear', 'where'], ['weather', 'whether'], ['son', 'sun'], ['new', 'knew'], ['whole', 'hole'], ['red', 'read'],
    ['eight', 'ate'], ['hi', 'high'], ['i', 'eye'], ['would', 'wood'], ['which', 'witch'], ['through', 'threw'], ['him', 'hymn'],
    ['your', 'youre', 'yore'], ['whose', 'whos'], ['piece', 'peace'], ['sale', 'sail'], ['pair', 'pear'], ['fair', 'fare'],
    ['dear', 'deer'], ['flour', 'flower'], ['knows', 'nose'], ['so', 'sew'], ['road', 'rode'], ['made', 'maid'], ['not', 'knot']].forEach(g => g.forEach(w => { if (!HOMO[w]) HOMO[w] = g[0]; }));
  const homo = w => HOMO[w] || w;
  // צורה "שמיעתית" של מילה: בלי ה׳ בהתחלה (her = er), TH כמו D (them = dem), בלי אותיות כפולות ובלי e בסוף
  const phon = w => w.replace(/^wh/, 'w').replace(/^h(?=.)/, '').replace(/th/g, 'd').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/(.)\1/g, '$1').replace(/(?<=..)e$/, '');
  const EXACT = new Set(['am', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'not', 'a', 'an', 'the']);
  const SHORT_HARD = new Set(['he', 'she', 'her', 'him', 'his', 'hers', 'them', 'they', 'their', 'theirs', 'this', 'that', 'these', 'those', 'then', 'there', 'with', 'the', 'what', 'we', 'when', 'where', 'who', 'how', 'have', 'has', 'had']);
  // "שלד" של מילה לפי הצליל: בלי תנועות, ועיצורים קרובים נחשבים אותו דבר (b/p, v/w/f, d/t, sh/ch). ככה מבטא לא נחשב טעות
  const sound = w => w.replace(/^wh/, 'w').replace(/ph/g, 'f').replace(/tch|ch|sh/g, 'S').replace(/th/g, 't').replace(/ck|q/g, 'k')
    .replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/x/g, 'ks').replace(/b/g, 'p').replace(/d/g, 't').replace(/g/g, 'k')
    .replace(/[vw]/g, 'f').replace(/z/g, 's').replace(/h/g, '').replace(/^[aeiouy]+/, 'a').replace(/(?<=.)[aeiouy]+/g, '').replace(/(.)\1+/g, '$1');
  const soundsLike = (a, b) => {
    if (a.length < 3 || b.length < 3) return false;
    const ka = sound(a), kb = sound(b);
    if (ka.length < 2 || kb.length < 2) return false;
    return ka === kb || (Math.min(ka.length, kb.length) >= 4 && lev(ka, kb) <= 1);
  };
  const same = (a, b) => {
    if (a === b || a + 's' === b || b + 's' === a) return true;
    if (homo(a) === homo(b)) return true;
    // his/is, him/im, her/er, has/as: הזיהוי "בולע" את ה-H גם כשאמרת אותה
    if ((a[0] === 'h' && a.slice(1) === b) || (b[0] === 'h' && b.slice(1) === a)) return true;
    // מילה קצרה וקשה (her, them, this...): מספיק שזה נשמע קרוב מאוד
    if (SHORT_HARD.has(a) || SHORT_HARD.has(b)) {
      const pa = phon(a), pb = phon(b);
      if (pa === pb || (pa[0] === pb[0] && Math.min(pa.length, pb.length) >= 2 && lev(pa, pb) <= 1 && !(EXACT.has(a) && EXACT.has(b)))) return true;
    }
    if (EXACT.has(a) || EXACT.has(b)) return false;
    const pa = phon(a), pb = phon(b);
    if (pa === pb || (a.length >= 4 && lev(a, b) <= 1) || (a.length >= 7 && lev(a, b) <= 2)) return true;
    // מילה רגילה (לא מילת דקדוק): מספיק שהיא נשמעת קרוב
    return !SHORT_HARD.has(a) && !SHORT_HARD.has(b) && soundsLike(a, b);
  };
  const strong = (a, b) => a === b || a + 's' === b || b + 's' === a || homo(a) === homo(b) || (a[0] === 'h' && a.slice(1) === b) || (b[0] === 'h' && b.slice(1) === a);
  // הזיהוי כותב they're כשאמרת their, ו-you're כשאמרת your. בודקים גם את הגרסה הזו
  const ALT_FORMS = [[/\bthey(?:'re| are)\b/gi, 'their'], [/\byou(?:'re| are)\b/gi, 'your'], [/\bwho(?:'s| is)\b/gi, 'whose']];
  const withForms = alts => [...alts, ...alts.flatMap(a => ALT_FORMS.map(([r, w]) => a.replace(r, w)).filter(x => x !== a))];
  // מחזיר אילו מילים במשפט היעד נאמרו (לפי הסדר)
  function matchWords(target, heard) {
    const T = tokens(target), H = tokens(heard);
    const m = T.length, n = H.length;
    const d = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = same(T[i - 1], H[j - 1]) ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    const hit = Array(m).fill(false);
    const ops = []; // מה קרה לכל מילה: ok, del (חסרה), ins (מיותרת)
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (same(T[i - 1], H[j - 1]) && d[i][j] === d[i - 1][j - 1] + 1) { hit[i - 1] = true; ops.push({ op: 'ok', t: T[i - 1] }); i--; j--; }
      else if (d[i - 1][j] >= d[i][j - 1]) { ops.push({ op: 'del', t: T[i - 1] }); i--; }
      else { ops.push({ op: 'ins', h: H[j - 1] }); j--; }
    }
    while (i > 0) { ops.push({ op: 'del', t: T[i - 1] }); i--; }
    while (j > 0) { ops.push({ op: 'ins', h: H[j - 1] }); j--; }
    ops.reverse();
    // מילה חסרה ומילה מיותרת זו ליד זו = אמרת מילה אחרת במקום
    const merged = [];
    for (let k = 0; k < ops.length; k++) {
      const a = ops[k], b = ops[k + 1];
      if (b && ((a.op === 'del' && b.op === 'ins') || (a.op === 'ins' && b.op === 'del'))) {
        merged.push({ op: 'sub', t: a.t || b.t, h: a.h || b.h }); k++;
      } else merged.push(a);
    }
    T.forEach((w, k) => { if (IGNORE.has(w)) hit[k] = true; });
    return { T, H, hit, ops: merged.filter(o => !(o.t && IGNORE.has(o.t))) };
  }
  function scoreSpeech(target, alts) {
    let best = { score: 0, hit: [], ops: [], T: tokens(target), H: [], heard: alts[0] || '' };
    for (const a of withForms(alts)) {
      const r = matchWords(target, a);
      const score = r.T.length ? r.hit.filter(Boolean).length / r.T.length : 0;
      if (score > best.score || !best.H.length) best = { ...r, score, heard: a };
    }
    // צהוב = עבר, אבל הטלפון לא היה בטוח: המילה לא הופיעה בדיוק בניחוש הראשון שלו (רק משהו דומה, או ניחוש אחר)
    const topT = withForms((alts || []).slice(0, 1)).map(a => tokens(a));
    best.near = best.T.map((w, k) => best.hit[k] && !IGNORE.has(w) && !topT.some(H => H.some(h => strong(w, h))));
    best.top = (alts || [])[0] || best.heard;
    return best;
  }

  // תיקון בעברית: מה בדיוק לא היה נכון, ואיך אומרים נכון
  const BE = new Set(['am', 'is', 'are', 'was', 'were']);
  const ART = new Set(['a', 'an', 'the']);
  const FILLER = new Set(['uh', 'um', 'er', 'ah', 'hmm', 'oh']);
  function corrections(target, res) {
    const tips = [];
    const T = res.T, H = (res.H || []).filter(w => !FILLER.has(w));
    if (!H.length) return tips;
    const sorted = a => [...a].sort().join(' ');
    if (T.length > 2 && sorted(T) === sorted(H) && T.join(' ') !== H.join(' ')) {
      return ['כל המילים נכונות, רק הסדר שונה. הקשב לסדר ונסה שוב.'];
    }
    for (const o of res.ops) {
      if (tips.length >= 2) break;
      if (o.op === 'del') {
        if (BE.has(o.t)) tips.push(`חסרה המילה "${o.t}". באנגלית לא מדלגים עליה: I am fine, ולא I fine.`);
        else if (ART.has(o.t)) tips.push(`חסרה המילה "${o.t}". באנגלית שמים a או the לפני שם של דבר.`);
        else if (['do', 'does', 'did'].includes(o.t) && /\?\s*$/.test(target)) tips.push(`חסרה המילה "${o.t}" בהתחלה. בשאלה אומרים: Do you...? Did you...?`);
        else if (o.t === 'to') tips.push('חסרה המילה "to". אומרים want to, need to, going to.');
        else if (o.t === 'not') tips.push('חסרה המילה "not" (או n\'t). בלעדיה המשפט הופך לחיובי.');
        else tips.push(`חסרה המילה "${o.t}".`);
      } else if (o.op === 'sub') {
        if (BE.has(o.t) && BE.has(o.h)) tips.push(`אמרת "${o.h}" במקום "${o.t}". זכור: I am, he/she/it is, you/we/they are.`);
        else if (o.t + 's' === o.h || o.h + 's' === o.t) tips.push(`אמרת "${o.h}" במקום "${o.t}". שים לב ל-s בסוף.`);
        else tips.push(`אמרת "${o.h}" במקום "${o.t}". לחץ על המילה האדומה כדי לשמוע אותה לאט.`);
      } else if (o.op === 'ins' && !FILLER.has(o.h) && H.length > T.length) {
        tips.push(`הוספת "${o.h}" שלא צריך כאן.`);
      }
    }
    return tips;
  }

  // תצוגה: כל מילה במשפט המקורי, צבועה לפי מה שנאמר. מילה אדומה אפשר ללחוץ ולשמוע לאט
  function scoreHtml(target, res) {
    let k = 0;
    return target.split(/\s+/).map(w => {
      const n = tokens(w).length;
      const parts = res.hit.slice(k, k + n);
      k += n;
      const near = n && (res.near || []).slice(k - n, k).some(Boolean);
      if (n && (!parts.every(Boolean) || near)) {
        const clean = w.replace(/[.,!?]/g, '');
        return `<button class="${near && parts.every(Boolean) ? 'near' : 'miss'}" data-word="${esc(clean)}" aria-label="השמע את ${esc(clean)}">${esc(w)}</button>`;
      }
      return `<span class="${n ? 'hit' : ''}">${esc(w)}</span>`;
    }).join('');
  }
  // עובר: רוב המילים נאמרו, ובלי טעות דקדוק חשובה (am/is/are, do, to, not)
  const STRICT = new Set([...BE, 'do', 'does', 'did', 'to', 'not']);
  const passed = (res, mark = 0.75) => {
    const n = (res.T || []).length;
    const m = n >= 3 ? Math.min(mark, (n - 1) / n - 0.001) : mark;
    return res.score >= m && !res.ops.some(o => (o.op === 'del' || o.op === 'sub') && STRICT.has(o.t));
  };
  // התוצאה המלאה אחרי שדיברת: המילים, מה שמעתי, ומה לתקן
  const TH_VOICED = new Set(['the', 'this', 'that', 'these', 'those', 'they', 'them', 'their', 'theirs', 'there', 'then', 'than', 'though', 'with',
    'other', 'mother', 'father', 'brother', 'weather', 'together', 'either', 'neither', 'rather', 'without', 'clothes', 'breathe', 'further', 'whether', 'themselves', 'another']);
  function wordTip(w) {
    if (/^w(or|ere|er)(?=[kdlstn]|$)|[bcdfghjklmnpstvw](ir|ur|er)(?=[^aeiouy]|$)|ear(?=[lnt])/.test(w) && !/^(there|where|here|very|every)$/.test(w)) return ['יש כאן את הצליל ER האמריקאי, כמו ב-work, first, learn. לא אומרים "ווֹרק" עם O. הפה כמעט סגור, קצה הלשון נמשך אחורה בלי לגעת בכלום, ויוצא משהו כמו "וֶרְק", עם R רכה ובלי לגלגל.', false];
    if (/th/.test(w)) return [TH_VOICED.has(w)
      ? 'יש כאן TH עם קול. מוציאים את קצה הלשון קצת בין השיניים, ומפעילים קול. שים יד על הגרון ותרגיש רטט. לא ד׳.'
      : 'יש כאן TH בלי קול. מוציאים את קצה הלשון קצת בין השיניים, ונושפים אוויר. לא ס׳ ולא ט׳.', true];
    if (/^wh?[aeiouy]/.test(w) && !/^who/.test(w)) return ['ה-W בהתחלה נעשית עם שפתיים עגולות, כמו לנשיקה, בלי לגעת בשיניים. כמו "אוּ" קצר, ולא ו׳.', true];
    if (/^h[aeiouy]/.test(w) && !/^hour|^honest/.test(w)) return ['יש כאן H בהתחלה. נושפים אוויר כמו ה׳ ברורה, ולא בולעים אותה. אומרים her ולא er, ואומרים him ולא im.', false];
    return null;
  }
  function mouthTip(res) {
    const miss = res.ops.filter(o => o.op === 'del' || o.op === 'sub').map(o => o.t);
    for (const w of miss) { const t = wordTip(w); if (t) return [w, ...t]; }
    return null;
  }
  function resultHtml(target, res, passMark = 0.75) {
    const tips = res.score >= 0.95 ? [] : corrections(target, res);
    const ok = passed(res, passMark);
    const nw = nearWords(res);
    const mt = ok ? res.ear2 ? null : nw.map(w => { const t = wordTip(w); return t && [w, ...t]; }).find(Boolean) : mouthTip(res);
    return `<div class="score">${scoreHtml(target, res)}</div>
      <p class="score-note">${scoreNote(res, passMark)}</p>
      ${!ok || tips.length || nw.length ? `<div class="fix">
        ${res.ear2 ? `<p><b>גוגל כתב:</b> <bdi class="en">${esc(res.gTop || '(כלום)')}</bdi></p><p><b>האוזן השנייה כתבה:</b> <bdi class="en">${esc(res.top)}</bdi></p>`
          : `<p><b>הטלפון כתב:</b> <bdi class="en">${esc(res.top || res.heard)}</bdi></p>${res.ear2Top && res.ear2Top !== res.top ? `<p><b>גם האוזן השנייה לא שמעה נכון:</b> <bdi class="en">${esc(res.ear2Top)}</bdi></p>` : ''}${res.ear2Top ? '<p>שתי האוזניים לא שמעו את זה נכון, אז כנראה שכדאי לדייק את ההגייה. לחץ על המילה האדומה כדי לשמוע אותה לאט.</p>' : ''}`}
        ${tips.map(t => `<p>${mix(t)}</p>`).join('')}
        ${mt ? `<div class="fix__mouth"><b>איך אומרים <bdi class="en">${esc(mt[0])}</bdi></b><p>${esc(mt[1])}</p>${mt[2] ? '<small>יש תרגול מלא של הצליל הזה במסך "צלילים קשים".</small>' : ''}</div>` : ''}
        ${!ok ? '<p class="fix__how">הקשב לגרסה הנכונה, ותגיד שוב.</p>' : ''}
      </div>` : ''}`;
  }

  // צלילים קצרים
  let actx;
  function beep(ok) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = ok ? [660, 880] : [300, 220];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = f; o.type = 'sine';
        g.gain.setValueAtTime(0.0001, actx.currentTime + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.18, actx.currentTime + i * 0.12 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + i * 0.12 + 0.18);
        o.connect(g).connect(actx.destination);
        o.start(actx.currentTime + i * 0.12); o.stop(actx.currentTime + i * 0.12 + 0.2);
      });
    } catch { /* ריק */ }
  }

  // בלוטוס ברכב: כשאין צליל, הערוץ לרכב "נרדם", ותחילת כל משפט הולכת לאיבוד עד שהוא מתעורר.
  // מוזיקה לא נקטעת כי היא רציפה. לכן בזמן הנגן משמיעים ברצף רחש חלש מאוד, שלא שומעים, והערוץ נשאר ער
  let btSrc = null;
  const btOn = () => S.settings.btKeep !== false;
  function btKeep(on) {
    try {
      if (on && btOn()) {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        if (btSrc) return;
        const len = actx.sampleRate * 2, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.001;
        const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
        src.connect(actx.destination); src.start();
        btSrc = src;
        plog('בלוטוס: ערוץ פתוח');
      } else if (btSrc) {
        try { btSrc.stop(); } catch { /* ריק */ }
        btSrc.disconnect(); btSrc = null;
        plog('בלוטוס: ערוץ סגור');
      }
    } catch { /* בלי זה הנגן עובד כרגיל */ }
  }
  // אם הטלפון השהה את הצליל (שיחה, אפליקציה אחרת), מחזירים אותו כשחוזרים
  document.addEventListener('visibilitychange', () => { if (btSrc && actx && actx.state === 'suspended') actx.resume(); });

  // ---------- ניווט ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [name, arg] = h.split('/');
    return { name: name || 'home', arg };
  }
  window.addEventListener('hashchange', () => { if (route().name !== 'drive') driveStop(); if (route().name !== 'flow') flowStop(); if (route().name !== 'stress') SQ.mode = ''; if (route().name !== 'fast') { FA.quiz = null; FA.open = ''; } if (route().name !== 'trip') { TG.k = ''; TG.st = -1; TG.end = false; } if (route().name !== 'memory') { MG.cards = []; MG.done = false; } if (route().name !== 'slang') SL.list = null; if (route().name !== 'ttstest' && TT.stage === 'play') ttStop(); if (!player) render(); });

  function nav(active) {
    const items = [['home', 'היום', 'home'], ['path', 'מסלול', 'path'], ['drive', 'נסיעה', 'headphones'], ['words', 'מילים', 'book'], ['settings', 'הגדרות', 'settings']];
    return `<nav class="nav" aria-label="ניווט ראשי">${items.map(([r, l, i]) => `<a href="#/${r}" class="${active === r || (active === 'unit' && r === 'path') || (['talk', 'report', 'mine', 'sounds', 'plan', 'say', 'myday', 'mistakes', 'flow', 'stress', 'fast', 'trip', 'memory', 'more', 'slang'].includes(active) && r === 'home') || (active === 'ttstest' && r === 'settings') ? 'on' : ''}" ${active === r ? 'aria-current="page"' : ''}>${icon(i)}<span>${l}</span></a>`).join('')}</nav>`;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = S.settings.theme || 'sunny';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  }

  function render() {
    applyTheme();
    const r = route();
    const views = { myday: viewMyday, home: viewHome, path: viewPath, unit: viewUnit, drive: viewDrive, talk: viewTalk, report: viewReport, mine: viewMine, sounds: viewSounds, say: viewSay, plan: viewPlan, words: viewWords, settings: viewSettings, ttstest: viewTtsTest, mistakes: viewMistakes, flow: viewFlow, stress: viewStress, fast: viewFast, trip: viewTrip, memory: viewMemory, more: viewMore, slang: viewSlang };
    const v = views[r.name] || viewHome;
    app.innerHTML = `<main class="shell">${v(r.arg)}</main>${nav(r.name)}`;
    bind(r.name);
    window.scrollTo(0, 0);
  }

  // ---------- מסך: היום ----------
  function greeting() {
    const h = new Date().getHours();
    return h < 5 ? 'לילה טוב' : h < 12 ? 'בוקר טוב' : h < 17 ? 'צהריים טובים' : h < 21 ? 'ערב טוב' : 'לילה טוב';
  }
  function viewHome() {
    const L = nextLesson();
    const due = dueCards().length;
    const PI = planInfo();
    const doneTodayN = doneTodayCount();
    const doneToday = PI && PI.perDay ? doneTodayN >= PI.perDay : doneTodayN > 0;
    const mins = minutesToday();
    const goal = S.settings.goal;
    const st = streak();
    const unit = L ? COURSE[L.unit - 1] : null;

    let hero;
    if (!S.placed && !Object.keys(S.done).length) {
      hero = `<section class="hero"><span class="eyebrow">לפני שמתחילים</span>
        <h2>מבחן רמה קצר</h2>
        <p>5 דקות, בלי לחץ. שומעים וקוראים משפטים, ולפי מה שאתה כבר יודע האפליקציה קובעת מאיפה להתחיל.</p>
        <button class="btn" data-placement>${icon('play')} מתחילים את המבחן</button>
        <button class="link-btn hero-skip" data-zero>אני מתחיל מאפס, דלג על המבחן</button></section>`;
    } else if (!L) {
      hero = `<section class="hero"><span class="eyebrow">סיימת את כל ${COURSE.length} השבועות</span>
        <h2>עכשיו מדברים חופשי</h2>
        <p>המשך עם חזרה יומית, ותרגל שיחה אמיתית עם המורה הפרטי למטה.</p>
        <button class="btn" data-go="review" ${due ? '' : 'disabled'}>${icon('repeat')} חזרה של היום</button></section>`;
    } else if (PI && PI.mem.brake && PI.left) {
      const rn = Math.min(20, due);
      hero = `<section class="hero"><span class="eyebrow">התוכנית שלך · קודם זיכרון</span>
        <h2>קודם חזרה, אחר כך שיעור חדש</h2>
        <p>${esc(PI.mem.why)} ביטויים שלא חוזרים עליהם הולכים לאיבוד, אז לפני שממשיכים קדימה כדאי לרענן. ${rn} ביטויים, כ-${Math.max(2, Math.round(rn * 0.4))} דקות.</p>
        <button class="btn" data-go="review">${icon('repeat')} חזרה של היום</button>
        <button class="link-btn hero-skip" data-lesson="${L.id}">דלג, ותתחיל את השיעור הבא</button></section>`;
    } else if (doneToday) {
      hero = `<section class="hero"><span class="eyebrow">שבוע ${L.unit} מתוך ${COURSE.length} · ${esc(unit.title)}</span>
        <h2>כל הכבוד, ${esc(S.settings.name)}!</h2>
        <p>${PI && PI.perDay > 1 ? `עשית את כל ${PI.perDay} השיעורים של היום, לפי התוכנית.` : 'השיעור של היום מאחוריך.'} הבא בתור: ${esc(lessonTitle(L))}. בא לך עוד?</p>
        <button class="btn" data-lesson="${L.id}">${icon('play')} עוד שיעור</button></section>`;
    } else {
      hero = `<section class="hero"><span class="eyebrow">שבוע ${L.unit} מתוך ${COURSE.length} · ${esc(unit.title)}</span>
        <h2>${esc(lessonTitle(L))}</h2>
        <p>${L.kind === 'month' ? `20 שאלות על כל מה שלמדת בחודש ${L.month + 1}: שמיעה, תרגום ודיבור. ככה רואים מה כבר חזק, ומה צריך עוד חזרה.` : L.kind === 'dialog' ? 'חימום קצר, ואז שיחה שלמה בקול עם כל מה שלמדת השבוע.' : L.kind === 'week' ? 'חזרה על כל השבוע, רובה בקול. אחרי זה נפתח השבוע הבא.' : L.kind === 'words' ? '10 מילים חשובות של יום-יום, כל אחת עם משפט קצר.' : due ? `חימום של ${Math.min(6, due)} ביטויים מהימים הקודמים, ואז 6 ביטויים חדשים.` : '6 ביטויים חדשים: שומעים, אומרים בקול ומתרגלים.'} בערך רבע שעה.${PI && PI.perDay > 1 ? ` <b>היום: שיעור ${doneTodayN + 1} מתוך ${PI.perDay}.</b>` : ''}</p>
        <button class="btn" data-lesson="${L.id}">${icon('play')} מתחילים</button></section>`;
    }

    // החזרות נכנסות לחימום של השיעור. כפתור נפרד רק כשיש הרבה, או אחרי שסיימת להיום
    const review = (due && (doneToday || due > 6 || !L) && !(PI && PI.mem.brake && PI.left && L)) ? `<button class="item" data-go="review">
        <span class="badge now">${icon('repeat')}</span>
        <span class="item__main"><b>חזרה: ${due} ביטויים מחכים לך</b><small>כ-${Math.max(2, Math.round(due * 0.4))} דקות. ככה הם נשארים בזיכרון.</small></span>
        ${icon('back')}</button>` : '';

    const Y = S.yday !== today() ? ydayInfo() : null;
    const yday = Y ? `<button class="item yday" data-yday>
        <span class="badge now">${icon('mic')}</span>
        <span class="item__main"><b>${Y.title}: ${Y.ids.length} משפטים</b><small>דקה או שתיים. תגיד כל אחד לבד מעברית, לפני שיעור חדש.</small></span>
        ${icon('back')}</button>` : '';
    // דיבור רציף: כל 3 ימים (בערך פעמיים בשבוע), אחרי שיש מספיק מילים לדבר איתן
    const lastFl = (S.flow || []).length ? S.flow[S.flow.length - 1].d : '';
    const flAgo = lastFl ? dayDiff(lastFl, today()) : null;
    const flowItem = learnedCount() >= 10 && (flAgo === null || flAgo >= 3) ? `<a class="item yday" href="#/flow">
        <span class="badge now">${icon('clock')}</span>
        <span class="item__main"><b>דיבור רציף: 3 דקות</b><small>${flAgo === null ? 'פעמיים בשבוע. מדברים דקה בלי לעצור, ואז שוב מהר יותר.' : `פעמיים בשבוע. בפעם האחרונה: לפני ${flAgo} ימים, ${flowWpm(S.flow[S.flow.length - 1].r.slice(-1)[0])} מילים בדקה.`}</small></span>
        ${icon('back')}</a>` : '';
    const FC = forecastInfo();
    const daily = S.placed || doneCount() ? dailyItem(doneToday || !L) : '';
    const planStrip = PI ? `<a class="item" href="#/plan">
        <span class="badge ${PI.behind > 0 || (PI.left && PI.mem.weak) ? 'late' : 'done'}">${icon('flag')}</span>
        <span class="item__main"><b>${esc(PI.status[0])}</b><small>יעד: ${fmtDate(PI.target)} · ${!PI.left ? 'הקורס הושלם' : FC && FC.end ? `בקצב שלך: ${fmtMonth(FC.end)}` : `${PI.perWeek} שיעורים בשבוע`}</small></span>
        ${icon('back')}</a>` : '';
    const quick = learnedCount() ? `<button class="item" data-quick>
        <span class="badge now">${icon('clock')}</span>
        <span class="item__main"><b>חזרה של 2 דקות</b><small>5 ביטויים מכל מה שלמדת, לרגע פנוי.</small></span>
        ${icon('back')}</button>${recentLessons().length ? `<button class="item" data-recent>
        <span class="badge now">${icon('repeat')}</span>
        <span class="item__main"><b>חזרה על השיעורים האחרונים</b><small>8 ביטויים רק מ${recentLessons().length === 1 ? 'השיעור האחרון' : `-${recentLessons().length} השיעורים האחרונים`}, כדי שהחדש ייכנס טוב.</small></span>
        ${icon('back')}</button>` : ''}` : '';

    const learned = Object.keys(S.cards).filter(id => CARDS[id]).sort();
    const dayNum = Math.floor(new Date(today() + 'T12:00:00').getTime() / 864e5);
    const pd = learned.length ? CARDS[learned[(dayNum * 7) % learned.length]] : null;
    const phraseDay = pd ? `<section class="card phrase-day">
        <h3>משפט היום</h3>
        <div class="phrase-day__row"><button class="icon-btn" data-say="${esc(pd.en)}" aria-label="השמע">${icon('speaker')}</button>
          <div><p class="en">${esc(pd.en)}</p><small>${esc(pd.he)}</small></div></div>
        <p>נסה להגיד אותו היום לפחות 3 פעמים, בקול: באוטו, במקלחת, או לעצמך בעבודה. משפט שאומרים ביום-יום נשאר בראש.</p>
      </section>` : '';

    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(today(), -i);
      const m = dayMin(d);
      const h = Math.min(100, Math.round(m / goal * 100));
      const dn = new Date(d + 'T12:00:00').toLocaleDateString('he-IL', { weekday: 'narrow' });
      week.push(`<div class="${i === 0 ? 'today' : ''}"><i class="${m >= goal ? 'hit' : ''}" style="height:${Math.max(6, h)}%" title="${m} דקות"></i>${dn}</div>`);
    }

    return `
      <header class="top"><div><small>${greeting()}</small><h1>${esc(S.settings.name)}</h1></div></header>
      ${hero}
      ${daily || yday || planStrip || review || quick ? `<div class="list" style="margin-bottom:14px">${daily}${yday}${planStrip}${review}${quick}</div>` : ''}
      ${S.placed || doneCount() ? rulerHtml() : ''}
      ${phraseDay}
      <div class="tiles">
        <div class="tile t1">${icon('flame')}<div><b>${st}</b><br><span>${st === 1 ? 'יום ברצף' : 'ימים ברצף'}</span></div></div>
        <div class="tile t2">${icon('clock')}<div><b>${mins}<small style="font-size:18px">/${goal}</small></b><br><span>דקות היום</span></div></div>
        <div class="tile t3">${icon('book')}<div><b>${learnedCount()}</b><br><span>ביטויים שלמדת</span></div></div>
        <div class="tile t4">${icon('star')}<div><b>${knownCount()}</b><br><span>יודע בעל פה</span></div></div>
      </div>
      <section class="card">
        <h3>השבוע שלך</h3>
        <p>עמודה צהובה = עמדת ביעד של ${goal} דקות.</p>
        <div class="week">${week.join('')}</div>
      </section>
      ${!S.settings.remind && S.placed ? remindCard(true) : ''}
      <a class="item all-practice" href="#/more"><span class="badge now">${icon('book')}</span>
        <span class="item__main"><b>כל התרגולים</b><small>משחקים, סלנג, שיחה עם מורה, הגייה ועוד ${'·'} מתי שבא לך</small></span>${icon('back')}</a>`;
  }

  // ---------- מסך: שיחה חופשית עם מורה ----------
  // אין שרת ואין מפתח: האפליקציה מכינה הנחיה מדויקת לרמה שלך, ופותחת את Claude איתה.
  // [שם, התרחיש למורה, המשימה בעברית, המשימה למורה, ביטויים שעוזרים]
  const TALKS = {
    week: ['מה שלמדתי השבוע', null, 'לדבר על נושא השבוע, ולהשתמש בביטויים שלמדת.', null, []],
    small: ['שיחת חולין', 'We just met at a party. Make small talk with me: the weather, where I live, my family, my weekend.', 'להכיר מישהו חדש: לספר מי אתה, ולשאול אותו 3 שאלות עליו.', 'introduce myself, and ask you 3 questions about yourself', ['Nice to meet you.', 'Where are you from?', 'What do you do?', 'How about you?']],
    cafe: ['בבית קפה', 'You are a waiter in a café in London, and I am a customer. Take my order, ask questions, and bring me the check.', 'להזמין קפה ועוגה, לשאול כמה זה עולה, ולבקש חשבון.', 'order a coffee and a cake, ask how much it costs, and ask for the check', ["I'd like a coffee, please.", 'How much is it?', 'Can I have the check, please?', 'For here, please.']],
    doctor: ['אצל הרופא', 'You are a doctor, and I am a patient. Ask what hurts, since when, and give me simple advice.', 'להסביר מה כואב לך ומתי זה התחיל, ולשאול מה לעשות.', 'explain what hurts and since when, and ask what to do', ['My stomach hurts.', 'Since yesterday.', 'What should I do?', 'Do I need medicine?']],
    phone: ['בטלפון', 'You are calling me on the phone to book a meeting. Ask who I am, when I am free, and confirm the time.', 'לקבוע פגישה ליום שלישי בערב, ולוודא את השעה.', 'book a meeting for Tuesday evening and confirm the time', ['Who is this, please?', 'Is Tuesday evening OK?', 'What time is good for you?', 'See you then.']],
    hotel: ['במלון', 'You work at the front desk of a hotel. I am checking in. Later, I call you because there is a problem in my room.', 'לעשות צ׳ק-אין, ואחר כך להתלונן שהמזגן בחדר לא עובד.', 'check in, and then complain that the air conditioner in my room does not work', ['I have a reservation.', "The air conditioner doesn't work.", 'Can you send someone?', 'Can I change rooms?']],
    shop: ['בחנות בגדים', 'You are a salesperson in a clothing store. I want to buy a shirt.', 'למצוא חולצה במידה שלך, למדוד אותה, ולשאול על המחיר.', 'find a shirt in my size, try it on, and ask about the price', ['Do you have this in large?', 'Can I try it on?', "It's too small.", "I'll take it."]],
    travel: ['בחו"ל', 'I am a tourist in your city. I ask for directions, a hotel and a restaurant. You are a friendly local.', 'למצוא את הדרך למלון, ולשאול על מסעדה טובה בקרבת מקום.', 'find the way to my hotel, and ask about a good restaurant nearby', ['Excuse me, how do I get to the hotel?', 'Is it far from here?', 'Can I walk there?', 'Thank you so much.']],
    airport: ['בשדה התעופה', 'You work at the check-in desk at the airport. I am flying to London. Ask for my passport and my bags, and give me a seat.', 'לעשות צ׳ק-אין לטיסה: דרכון, מזוודה, ומקום ליד החלון.', 'check in for my flight and get a window seat', ['Here is my passport.', 'I have one suitcase.', 'Can I have a window seat?', 'What time is boarding?']],
    work: ['לקוח בעבודה', 'You are a customer who speaks only English. You have an electrical problem at home. I am the electrician. Explain the problem and ask about the price and the time.', 'להבין מה הבעיה של הלקוח, להגיד כמה זה יעלה, ומתי תגיע.', 'understand your problem, tell you the price, and agree on a time', ['What seems to be the problem?', 'It will cost about five hundred shekels.', 'I can come tomorrow morning.', 'Is that OK with you?']],
    neighbor: ['שכן חדש', 'You are my new neighbor. You just moved in next door, and we meet on the stairs.', 'להכיר את השכן, להציע לו עזרה, ולהזמין אותו לקפה.', 'get to know you, offer help, and invite you for coffee', ['Welcome to the building!', 'If you need anything, just ask.', 'Would you like to come for coffee?', 'I live on the second floor.']],
    myday: ['על היום שלי', 'Ask me about my day today: what I did, what I ate, how I feel, and what I am going to do tomorrow.', 'לספר מה עשית היום, ומה אתה עושה מחר.', 'tell you about my day today and my plans for tomorrow', ['Today I worked a lot.', 'After that, I went home.', "Tomorrow I'm going to rest.", 'I feel tired, but happy.']],
    free: ['נושא חופשי', 'Ask me what I want to talk about, and then talk about it with me.', null, null, []]
  };
  const TK = { topic: 'week', mins: 10, he: true, paste: '', fixes: [] };
  const levelText = un => un <= 8 ? 'a total beginner. Use very short and simple sentences (5-7 words), and only common words.'
    : un <= 16 ? 'a beginner. Use short, simple sentences and everyday words.'
      : un <= 26 ? 'a pre-intermediate learner. Use natural but clear everyday English.'
        : 'an intermediate learner. Speak naturally, at normal speed, with common idioms and phrasal verbs. Explain any new expression briefly.';
  function talkPrompt() {
    const L = nextLesson() || LESSONS[LESSONS.length - 1];
    const un = L.unit;
    const u = COURSE[un - 1];
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0 && !CARDS[id].word);
    const sample = shuffle(learned).slice(0, 10).map(id => CARDS[id].en);
    const phrases = sample.length ? sample : u.lessons[0].map(p => p[0]);
    const scene = TK.topic === 'week' ? `Let's talk about this week's topic: ${u.en}.` : TALKS[TK.topic][1];
    const weak = missIds().slice(0, 5).map(id => CARDS[id].en);
    const hard = hardSay().slice(0, 5).map(x => x.w);
    return [
      'You are my friendly English conversation teacher. I speak Hebrew, and my English level is ' + levelText(un),
      scene,
      `The conversation should take about ${TK.mins} minutes. Ask one question at a time, and wait for my answer.`,
      ...(TALKS[TK.topic][3] ? [`My mission in this conversation: ${TALKS[TK.topic][3]}. Help me reach it, but let me do the talking. When I reach it, say "Mission complete!" and then finish the conversation.`] : []),
      'Try to use phrases I already know, like: ' + phrases.join(' / '),
      ...(weak.length ? ['I often make mistakes in these sentences. Create natural chances for me to say them: ' + weak.join(' / ')] : []),
      ...(hard.length ? ['The phone has trouble understanding me when I say these words, so use them sometimes and let me repeat them: ' + hard.join(', ')] : []),
      TK.he ? 'When I make a mistake, say my sentence again the correct way, and explain the mistake in one short sentence in Hebrew. Then continue the conversation.'
        : 'When I make a mistake, just say my sentence again the correct way, and continue. No Hebrew.',
      'If I don\'t understand, say it again more simply. If I write in Hebrew, tell me how to say it in English.',
      'At the end of the conversation, write a summary in this exact format, so I can copy it into my practice app:',
      'CORRECTIONS',
      'what I said => the correct sentence | Hebrew translation',
      '(one line for each mistake, up to 8 lines, only real mistakes)',
      'Then give me 3 short tips in Hebrew about what to improve.',
      'Start now with a simple first question.'
    ].join('\n');
  }
  const SURVIVAL = [
    ['Sorry, can you repeat that?', 'סליחה, אתה יכול לחזור על זה?'],
    ['Can you speak more slowly, please?', 'אתה יכול לדבר יותר לאט, בבקשה?'],
    ['What does that mean?', 'מה זה אומר?'],
    ['How do you say ... in English?', 'איך אומרים ... באנגלית?'],
    ['I don\'t understand.', 'אני לא מבין.'],
    ['Let me think.', 'תן לי לחשוב.']
  ];
  function talkMission(un) {
    const T = TALKS[TK.topic];
    if (!T[2]) return '';
    const ph = TK.topic === 'week' ? COURSE[un - 1].lessons[0].slice(0, 4).map(p => p[0]) : T[4];
    return `<section class="card mission">
      <p class="ask">${icon('flag')} המשימה שלך</p>
      <h3>${esc(T[2])}</h3>
      ${ph.length ? `<p class="note">ביטויים שיעזרו לך:</p><div class="list" style="margin-top:10px">${ph.map(p => `<div class="item"><span class="item__main"><span class="en">${esc(p)}</span></span><button class="icon-btn" data-say="${esc(p)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>` : ''}
    </section>`;
  }
  // "מה אמרתי => המשפט הנכון | תרגום" מתוך הסיכום של המורה
  function parseFixes(t) {
    const clean = x => String(x || '').replace(/\*\*/g, '').replace(/^["'“”‘’]+|["'“”‘’]+$/g, '').trim();
    return String(t || '').split(/\r?\n/).map(l => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(l => /=>|→|->/.test(l)).map(l => {
      const [w, ...rest] = l.split(/\s*(?:=>|→|->)\s*/);
      const [r, he] = rest.join(' ').split(/\s*\|\s*/);
      return { w: clean(w), r: clean(r), he: clean(he), on: true };
    }).filter(f => /[a-z]/i.test(f.r) && f.r.toLowerCase() !== f.w.toLowerCase()).slice(0, 12);
  }
  function talkFixCard() {
    return `<section class="card talk-fix">
      <h3>הבאת תיקונים מהשיחה?</h3>
      <p>בסוף השיחה המורה כותב רשימה תחת CORRECTIONS. תעתיק אותה מ-Claude, תדביק כאן, והמשפטים הנכונים ייכנסו ל"המשפטים שלי", לחזרות ולנסיעה.</p>
      <label class="field" style="margin:12px 0 10px"><span class="sr">הדבק כאן</span><textarea data-talk-paste dir="ltr" rows="4" placeholder="I go yesterday => I went yesterday | הלכתי אתמול">${esc(TK.paste)}</textarea></label>
      <button class="btn ghost small" data-talk-parse>${icon('check')} קרא את התיקונים</button>
      ${TK.fixes.length ? `<div class="list fix-list" style="margin-top:14px">${TK.fixes.map((f, i) => `<label class="item fix-item"><input type="checkbox" data-fix="${i}" ${f.on ? 'checked' : ''}><span class="item__main">${f.w ? `<s class="en">${esc(f.w)}</s>` : ''}<span class="en">${esc(f.r)}</span>${f.he ? `<small>${esc(f.he)}</small>` : ''}</span></label>`).join('')}</div>
        <button class="btn block accent" data-talk-save style="margin-top:12px">${icon('check')} שמור לתרגול</button>` : ''}
    </section>`;
  }
  function viewTalk() {
    const L = nextLesson();
    const un = L ? L.unit : COURSE.length;
    const talks = Object.values(S.days).reduce((a, d) => a + (d.talk || 0), 0);
    return `
      <header class="top"><div><small>מורה פרטי ב-Claude · ברמה של שבוע ${un}</small><h1>שיחה חופשית</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card">
        <h3>איך זה עובד</h3>
        <ol class="steps">
          <li>בוחרים נושא ואורך.</li>
          <li>לוחצים "פתח שיחה". ההנחיה מועתקת, ונפתח Claude.</li>
          <li>באפליקציית Claude לוחצים על כפתור הקול, ומדברים באנגלית.</li>
          <li>בסוף, המורה כותב רשימת תיקונים. מעתיקים אותה ומדביקים כאן למטה, והמשפטים הנכונים נכנסים לתרגול.</li>
        </ol>
        <div class="talk-warn"><b>מדבר ברמקול, ו-Claude עונה לעצמו?</b>
          <p>ברמקול, המיקרופון שומע את Claude, והוא חושב שזה אתה. יש שתי דרכים לפתור את זה:</p>
          <p><b>1. אוזניות עם מיקרופון.</b> אוזניות חוטיות או בלוטות'. ככה Claude לא שומע את עצמו, והשיחה עובדת כמו שצריך.</p>
          <p><b>2. בלי אוזניות: מיקרופון של המקלדת.</b> במקום כפתור הקול של Claude, לוחצים על תיבת הכתיבה, ואז על המיקרופון שבמקלדת. אומרים את המשפט באנגלית, והוא נכתב. בודקים ושולחים. כדי לשמוע את התשובה, לוחצים על הרמקול שמתחת להודעה. ככה המיקרופון פתוח רק כשאתה מדבר.</p>
        </div>
        <p>המורה יודע מה הרמה שלך, איזה ביטויים למדת ובאילו משפטים אתה טועה, ומתקן אותך בעברית.</p>
      </section>
      <h2 class="month-h">על מה מדברים?</h2>
      <div class="progs talk-topics" role="radiogroup" aria-label="נושא">${Object.entries(TALKS).map(([k, [t]]) => `<button class="prog ${TK.topic === k ? 'on' : ''}" data-topic="${k}" role="radio" aria-checked="${TK.topic === k}"><b>${t}</b>${k === 'week' && L ? `<small>${esc(COURSE[un - 1].title)}</small>` : (S.talkDone || {})[k] ? `<small class="tdone">${icon('check')} ${(S.talkDone || {})[k] === 1 ? 'עשית פעם אחת' : `עשית ${(S.talkDone || {})[k]} פעמים`}</small>` : ''}</button>`).join('')}</div>
      ${talkMission(un)}
      <section class="card">
        <div class="field"><span>כמה זמן?</span><div class="chips">${[5, 10, 15].map(m => `<button class="chip ${TK.mins === m ? 'on' : ''}" data-mins="${m}">${m} דקות</button>`).join('')}</div></div>
        <label class="switch"><span><b>הסברים בעברית</b><br><small style="color:var(--muted)">כשאתה טועה, המורה מסביר למה בעברית</small></span><input type="checkbox" data-talk-he ${TK.he ? 'checked' : ''} aria-label="הסברים בעברית"></label>
      </section>
      <button class="btn block" data-talk-open>${icon('chat')} פתח שיחה עם המורה</button>
      <div class="row talk-row"><button class="btn ghost small" data-talk-copy>${icon('copy')} רק להעתיק את ההנחיה</button><button class="btn line small" data-talk-done>${icon('check')} סיימתי שיחה</button></div>
      <p class="talk-count">${talks ? `ניהלת עד היום ${talks === 1 ? 'שיחה אחת' : talks + ' שיחות'} עם המורה.` : 'אחרי השיחה לוחצים "סיימתי שיחה", והזמן נכנס ליעד היומי.'}</p>
      ${talkFixCard()}
      <section class="card">
        <h3>משפטים שמצילים שיחה</h3>
        <p>כשנתקעים, אומרים אחד מאלה. זה בסדר גמור, גם דוברי אנגלית אומרים אותם.</p>
        <div class="list" style="margin-top:12px">${SURVIVAL.map(([en, he]) => `<div class="item"><span class="item__main"><span class="en">${esc(en)}</span><small>${esc(he)}</small></span><button class="icon-btn" data-say="${esc(en.replace('...', 'something'))}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
      </section>`;
  }
  // ---------- הטעמה: איזה חלק במילה אומרים חזק ----------
  // אותיות גדולות = החלק החזק. מקף = גבול בין חלקים (הברות). רווח = מילה נפרדת
  const STRESS = {
    woman: 'WO-man', person: 'PER-son', almost: 'AL-most', enough: 'e-NOUGH', exactly: 'ex-ACT-ly', husband: 'HUS-band', daughter: 'DAUGH-ter',
    uncle: 'UN-cle', cousin: 'COU-sin', because: 'be-CAUSE', also: 'AL-so', only: 'ON-ly', until: 'un-TIL', sofa: 'SO-fa', towel: 'TOW-el',
    blanket: 'BLAN-ket', toilet: 'TOI-let', potato: 'po-TA-to', vegetables: 'VEG-eta-bles', butter: 'BUT-ter', sugar: 'SU-gar', salad: 'SAL-ad',
    bottle: 'BOT-tle', pepper: 'PEP-per', market: 'MAR-ket', another: 'a-NOTH-er', other: 'OTH-er', special: 'SPE-cial', empty: 'EMP-ty',
    pocket: 'POCK-et', autumn: 'AU-tumn', between: 'be-TWEEN', follow: 'FOL-low', driver: 'DRI-ver', stomach: 'STOM-ach', medicine: 'MED-i-cine',
    remember: 're-MEM-ber', during: 'DUR-ing', surprise: 'sur-PRISE', answer: 'AN-swer', question: 'QUES-tion', letter: 'LET-ter', slowly: 'SLOW-ly',
    explain: 'ex-PLAIN', anyone: 'AN-y-one', country: 'COUN-try', language: 'LAN-guage', passport: 'PASS-port', suitcase: 'SUIT-case',
    famous: 'FA-mous', river: 'RIV-er', mountain: 'MOUN-tain', flower: 'FLOW-er', animal: 'AN-i-mal', wonderful: 'WON-der-ful', future: 'FU-ture',
    decide: 'de-CIDE', begin: 'be-GIN', promise: 'PROM-ise', possible: 'POS-si-ble', someday: 'SOME-day', afraid: 'a-FRAID', upset: 'up-SET',
    boring: 'BOR-ing', important: 'im-POR-tant', pretty: 'PRET-ty', ugly: 'UG-ly', actually: 'AC-tu-al-ly', against: 'a-GAINST', dirty: 'DIR-ty',
    heavy: 'HEAV-y', police: 'po-LICE', machine: 'ma-CHINE', company: 'COM-pa-ny', meeting: 'MEET-ing', office: 'OF-fice', paper: 'PA-per',
    simple: 'SIM-ple', difficult: 'DIF-fi-cult', reason: 'REA-son', example: 'ex-AM-ple', customer: 'CUS-tom-er', either: 'EI-ther',
    dangerous: 'DAN-ger-ous', comfortable: 'COMF-orta-ble', instead: 'in-STEAD', celebrate: 'CEL-e-brate', couple: 'COU-ple', candle: 'CAN-dle',
    everyone: 'EV-ery-one', anyway: 'AN-y-way', someone: 'SOME-one', nothing: 'NOTH-ing', neighbor: 'NEIGH-bor', lately: 'LATE-ly',
    honestly: 'HON-est-ly', alone: 'a-LONE', hospital: 'HOS-pi-tal', amazing: 'a-MA-zing', suddenly: 'SUD-den-ly', finally: 'FI-nal-ly',
    middle: 'MID-dle', bottom: 'BOT-tom', carry: 'CAR-ry', hurry: 'HUR-ry', nobody: 'NO-bod-y', grandfather: 'GRAND-fa-ther',
    grandmother: 'GRAND-moth-er', childhood: 'CHILD-hood', become: 'be-COME', thankful: 'THANK-ful', happen: 'HAP-pen', realize: 'RE-al-ize',
    memory: 'MEM-o-ry', forget: 'for-GET', luckily: 'LUCK-i-ly', nervous: 'NER-vous', surprised: 'sur-PRISED', opinion: 'o-PIN-ion',
    agree: 'a-GREE', believe: 'be-LIEVE', experience: 'ex-PE-ri-ence', better: 'BET-ter', probably: 'PROB-ab-ly', replace: 're-PLACE',
    install: 'in-STALL', estimate: 'ES-ti-mate', include: 'in-CLUDE', available: 'a-VAIL-a-ble', client: 'CLI-ent', appointment: 'ap-POINT-ment',
    warranty: 'WAR-ran-ty', complain: 'com-PLAIN', refund: 'RE-fund', broken: 'BRO-ken', manager: 'MAN-a-ger', patience: 'PA-tience',
    damage: 'DAM-age', receipt: 're-CEIPT', ever: 'EV-er', never: 'NEV-er', already: 'al-READ-y', memories: 'MEM-o-ries', abroad: 'a-BROAD',
    moment: 'MO-ment', adventure: 'ad-VEN-ture', unless: 'un-LESS', lottery: 'LOT-ter-y', option: 'OP-tion', discount: 'DIS-count',
    expensive: 'ex-PEN-sive', budget: 'BUD-get', online: 'on-LINE', password: 'PASS-word', rather: 'RATH-er', urgent: 'UR-gent', afford: 'af-FORD',
    'figure out': 'FIG-ure OUT', 'look for': 'LOOK for', 'give up': 'give UP', 'pick up': 'pick UP', 'find out': 'find OUT', 'turn on': 'turn ON',
    'turn off': 'turn OFF', 'get along': 'get a-LONG', 'run out': 'run OUT', 'make sense': 'make SENSE', 'dress up': 'dress UP', 'kind of': 'KIND of',
    'hard work': 'HARD work', 'all of a sudden': 'all of a SUD-den', 'used to': 'USED to', 'in case': 'in CASE', 'at last': 'at LAST'
  };
  // מילים שישראלים אומרים לא נכון: בולעים בהן חלק, או שמים את הכוח במקום אחר
  const TRICKY = [
    ['comfortable', 'COMF-orta-ble', 'נוח', 'רק 3 חלקים: קאמפ-טה-בל. לא קום-פור-טה-בל.'],
    ['vegetables', 'VEG-eta-bles', 'ירקות', 'רק 3 חלקים: ווג׳-טה-בלז.'],
    ['chocolate', 'CHOCO-late', 'שוקולד', 'רק 2 חלקים: צ׳וק-לט.'],
    ['Wednesday', 'WEDNES-day', 'יום רביעי', 'ה-d לא נשמעת: וונז-דיי.'],
    ['interesting', 'IN-teres-ting', 'מעניין', 'הכוח בהתחלה: אינ-טרס-טינג.'],
    ['different', 'DIFF-erent', 'שונה', 'רק 2 חלקים: דיף-רנט.'],
    ['every', 'EV-ery', 'כל, כל אחד', 'רק 2 חלקים: אוו-רי.'],
    ['family', 'FAM-ily', 'משפחה', 'בדיבור מהיר: פאמ-לי.'],
    ['restaurant', 'REST-aurant', 'מסעדה', 'הכוח בהתחלה: רסט-רנט.'],
    ['favorite', 'FAV-orite', 'אהוב, מועדף', 'הכוח בהתחלה: פייב-ריט.'],
    ['business', 'BUSI-ness', 'עסק', 'רק 2 חלקים: ביז-נס.'],
    ['camera', 'CAM-era', 'מצלמה', 'בדיבור: קאמ-רה.'],
    ['problem', 'PROB-lem', 'בעיה', 'הכוח בהתחלה, לא בסוף כמו בעברית.'],
    ['computer', 'com-PU-ter', 'מחשב', 'הכוח באמצע: קום-פיו-טר.'],
    ['electricity', 'e-lec-TRIC-i-ty', 'חשמל', 'הכוח על TRIC: אי-לק-טריס-טי.'],
    ['electrician', 'e-lec-TRI-cian', 'חשמלאי', 'הכוח על TRI: אי-לק-טרי-שן.'],
    ['banana', 'ba-NA-na', 'בננה', 'הכוח באמצע: בה-נא-נה.'],
    ['tomato', 'to-MA-to', 'עגבנייה', 'הכוח באמצע: טה-מיי-טו.'],
    ['hotel', 'ho-TEL', 'מלון', 'הכוח בסוף, כמו בעברית.'],
    ['idea', 'i-DE-a', 'רעיון', 'הכוח באמצע: איי-די-אה.'],
    ['photography', 'pho-TOG-ra-phy', 'צילום', 'הכוח על TOG: פה-טוג-רה-פי.'],
    ['museum', 'mu-SE-um', 'מוזיאון', 'הכוח באמצע: מיו-זי-אם.']
  ];
  const TRICKY_MAP = Object.fromEntries(TRICKY.map(t => [t[0].toLowerCase(), t]));
  function stressParts(w) {
    const k = String(w || '').toLowerCase().replace(/[.!?,]/g, '').trim();
    const s = STRESS[k] || (TRICKY_MAP[k] && TRICKY_MAP[k][1]);
    if (!s) return null;
    return s.split(' ').map(x => x.split('-').map(p => ({ t: p.toLowerCase(), on: /[A-Z]/.test(p) && p === p.toUpperCase() })));
  }
  function stressHtml(w) {
    const P = stressParts(w);
    if (!P) return '';
    return P.map(x => x.map(p => p.on ? `<b class="st">${esc(p.t.toUpperCase())}</b>` : esc(p.t)).join('·')).join(' ');
  }
  // שורה קטנה מתחת למילה: איפה הכוח
  const stressLine = w => { const h = stressHtml(w); return h ? `<div class="stress-line">החלק החזק: <bdi dir="ltr">${h}</bdi></div>` : ''; };

  // ---------- מנגינה של משפט ----------
  const FUNC = new Set('a an the to of in on at for from with by and or but so is am are was were be been i you he she it we they my your his her its our their me him us them do does did have has had can could will would should this that these those some any not there here'.split(' '));
  // המילים שנושאות את המשמעות מודגשות, והמילים הקטנות נשארות חלשות
  const contentHtml = s => s.split(' ').map(w => { const k = w.toLowerCase().replace(/[^a-z']/g, '').replace(/'.*$/, ''); return FUNC.has(k) ? `<span class="weak">${esc(w)}</span>` : `<b>${esc(w)}</b>`; }).join(' ');
  const MELODY = [
    ['↗', 'שאלת כן או לא: הקול עולה בסוף', 'שאלה שעונים עליה "כן" או "לא". בסוף המשפט הקול עולה למעלה.', ['Are you ready?', 'Do you like coffee?', 'Is it far from here?']],
    ['↘', 'שאלה עם מילת שאלה: הקול יורד בסוף', 'שאלה שמתחילה ב-What, Where, When, How או Who. הקול יורד בסוף, כמו במשפט רגיל.', ['Where do you live?', 'What time is it?', 'How much is it?']],
    ['↘', 'משפט רגיל: הקול יורד בסוף', 'כשהקול יורד, השומע יודע שסיימת. אם הקול נשאר למעלה, זה נשמע כמו שאלה.', ['I live in Israel.', "I'm an electrician.", 'See you tomorrow.']],
    ['↗↗↘', 'רשימה: עולה, עולה, ויורד בסוף', 'כל פריט ברשימה עולה קצת, והאחרון יורד. ככה השומע יודע שהרשימה נגמרה.', ['I need milk, eggs and bread.', 'I have a son, a daughter and a dog.']],
    ['●', 'המילים החשובות חזקות, הקטנות חלשות', 'באנגלית לא כל המילים שוות. המילים שנושאות את המשמעות חזקות וארוכות. המילים הקטנות, כמו a, the, to ו-of, חלשות ומהירות.', ['I want to buy a new car.', "I'm going to the store.", 'Can I have a cup of tea?']]
  ];
  // איזו מילה חזקה בתשובה? המילה החדשה, או זו שמנוגדת למה ששאלו
  const FOCUS = [
    ['Do you want tea or coffee?', 'אתה רוצה תה או קפה?', 'I want coffee.', 'coffee', 'שאלו אותך לבחור. המילה שבחרת היא החזקה.'],
    ['Is it your car?', 'זה האוטו שלך?', "No, it's my wife's car.", "wife's", 'האוטו כבר ידוע. החדש הוא של מי, אז wife\'s חזקה.'],
    ['Did you go on Monday?', 'הלכת ביום שני?', 'No, I went on Tuesday.', 'tuesday', 'מתקנים את היום, אז היום הנכון הוא החזק.'],
    ['Who fixed the light?', 'מי תיקן את האור?', 'I fixed it.', 'i', 'שאלו "מי", אז מי שעשה את זה הוא החזק.'],
    ['Is the store open today?', 'החנות פתוחה היום?', "No, it's closed today.", 'closed', 'מתקנים את "פתוחה", אז closed חזקה.'],
    ['Is it twenty shekels?', 'זה עשרים שקל?', "No, it's thirty shekels.", 'thirty', 'המספר הנכון הוא החדש, אז הוא החזק.'],
    ['Do you live in Tel Aviv?', 'אתה גר בתל אביב?', 'No, I work in Tel Aviv.', 'work', 'תל אביב נשארת. מה שמשתנה הוא "גר" או "עובד".'],
    ['Do you want the big one?', 'אתה רוצה את הגדול?', 'No, the small one.', 'small', 'מנגידים גדול וקטן, אז small חזקה.'],
    ['Is your son seven?', 'הבן שלך בן שבע?', 'No, my daughter is seven.', 'daughter', 'הגיל נשאר. מה שמתוקן הוא מי, אז daughter חזקה.'],
    ['Is the key on the table?', 'המפתח על השולחן?', "No, it's under the table.", 'under', 'השולחן נשאר. מה שמתוקן הוא המקום: under.'],
    ['Are you a little tired?', 'אתה קצת עייף?', "I'm very tired.", 'very', 'לא "קצת" אלא "מאוד", אז very חזקה.'],
    ['Did you call your brother?', 'התקשרת לאח שלך?', 'No, I called my sister.', 'sister', 'מתקנים את מי, אז sister חזקה.']
  ];
  const fwNorm = w => w.toLowerCase().replace(/[^a-z']/g, '').replace(/'$/, '');
  const SQ = { mode: '', list: [], i: 0, ok: 0, pick: -1, said: -1, t0: 0 };
  function stressPool() {
    const one = w => { const p = stressParts(w); return p && p.length === 1 && p[0].length >= 2; };
    const learned = shuffle(Object.values(CARDS).filter(c => c.word && S.cards[c.id] && S.cards[c.id].box > 0 && one(c.en))).slice(0, 6).map(c => ({ w: c.en, he: c.he }));
    const extra = shuffle(TRICKY.filter(t => one(t[0]) && !learned.some(x => x.w.toLowerCase() === t[0].toLowerCase()))).slice(0, 10 - learned.length).map(t => ({ w: t[0], he: t[2], note: t[3] }));
    return shuffle([...learned, ...extra]);
  }
  function sqStart(mode) {
    SQ.mode = mode; SQ.i = 0; SQ.ok = 0; SQ.pick = -1; SQ.said = -1; SQ.t0 = Date.now();
    SQ.list = mode === 'words' ? stressPool() : shuffle(FOCUS).slice(0, 8);
    render();
  }
  function sqDone() {
    const n = SQ.list.length;
    logDay(Math.min(15 * 60, (Date.now() - SQ.t0) / 1000), SQ.ok);
    S.stressRes = S.stressRes || {};
    S.stressRes[SQ.mode] = { d: today(), ok: SQ.ok, n };
    save();
    SQ.mode = 'done-' + SQ.mode;
    render();
  }
  function viewStress() {
    const head = `<header class="top"><div><small>איפה שמים את הכוח, במילה ובמשפט</small><h1>הטעמה ומנגינה</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const n = SQ.list.length;
    if (SQ.mode === 'words') {
      const q = SQ.list[SQ.i], P = stressParts(q.w)[0], done = SQ.pick >= 0, right = done && P[SQ.pick].on;
      return head + `<section class="card sq">
        <p class="ask">מילה ${SQ.i + 1} מתוך ${n}</p>
        <button class="sq__w en" data-say="${esc(q.w)}">${esc(q.w)} ${icon('speaker')}</button>
        <p class="sq__he">${esc(q.he)}</p>
        <h3>${done ? (right ? 'נכון!' : 'לא בדיוק') : 'איזה חלק אומרים הכי חזק? הקשב ובחר:'}</h3>
        <div class="sq__opts" dir="ltr">${P.map((p, j) => `<button class="word sq__opt ${done && p.on ? 'good' : done && j === SQ.pick ? 'bad' : ''}" data-sq-pick="${j}" ${done ? 'disabled' : ''}>${esc(p.t)}</button>`).join('')}</div>
        ${done ? `<p class="sq__ans" dir="ltr">${stressHtml(q.w)}</p>${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}
          <div class="row" style="margin-top:14px"><button class="btn ghost small" data-say="${esc(q.w)}" data-slow>${icon('slow')} שוב לאט</button><button class="btn small" data-sq-next>${SQ.i + 1 < n ? 'הבא' : 'סיום'}</button></div>` : ''}
      </section>
      <button class="btn line small block" data-sq-quit>יציאה מהתרגיל</button>`;
    }
    if (SQ.mode === 'focus') {
      const q = SQ.list[SQ.i], W = q[2].split(' '), done = SQ.pick >= 0, right = done && fwNorm(W[SQ.pick]) === q[3];
      const shown = W.map(w => fwNorm(w) === q[3] ? `<b class="st">${esc(w.toUpperCase())}</b>` : esc(w)).join(' ');
      return head + `<section class="card sq">
        <p class="ask">משפט ${SQ.i + 1} מתוך ${n} · שאלו אותך:</p>
        <button class="sq__w en" data-say="${esc(q[0])}" data-partner>${esc(q[0])} ${icon('speaker')}</button>
        <p class="sq__he">${esc(q[1])}</p>
        <h3>${done ? (right ? 'נכון!' : 'לא בדיוק') : 'זו התשובה שלך. על איזו מילה שמים את הכוח?'}</h3>
        <div class="sq__opts" dir="ltr">${W.map((w, j) => `<button class="word sq__opt ${done && fwNorm(w) === q[3] ? 'good' : done && j === SQ.pick ? 'bad' : ''}" data-sq-pick="${j}" ${done ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>
        ${done ? `<p class="sq__ans" dir="ltr">${shown}</p><p class="note">${esc(q[4])} עכשיו תגיד את התשובה בקול, והמילה החזקה קצת יותר חזק ויותר לאט.</p>
          ${CAN_REC ? `<button class="rec-btn" data-rec="${esc(q[2])}">${icon('headphones')}<span data-rec-label>הקלט ושמע את עצמך מול הדובר</span></button>` : ''}
          <p class="note">הקול של הטלפון לא תמיד מדגיש את המילה הנכונה. אתה כן.</p>
          <div class="row" style="margin-top:14px"><button class="btn small" data-sq-next>${SQ.i + 1 < n ? 'הבא' : 'סיום'}</button></div>` : ''}
      </section>
      <button class="btn line small block" data-sq-quit>יציאה מהתרגיל</button>`;
    }
    const R = S.stressRes || {};
    const last = k => R[k] ? ` · בפעם האחרונה: ${R[k].ok} מתוך ${R[k].n}` : '';
    const doneMsg = SQ.mode.startsWith('done-') ? `<section class="card sq-done"><h3>${SQ.ok} מתוך ${n} נכון${SQ.ok >= n - 1 ? '. מצוין!' : SQ.ok >= n / 2 ? '. יפה מאוד!' : '. זה בא עם הזמן.'}</h3><p>הטעמה נכונה עושה יותר בשביל ההבנה מכל צליל בודד. כדאי לחזור על התרגיל כמה פעמים בשבוע.</p></section>` : '';
    return head + doneMsg + `
      <section class="card">
        <p>באנגלית, בכל מילה ארוכה יש חלק אחד שאומרים חזק, ארוך וגבוה יותר. אם שמים את הכוח במקום הלא נכון, לא מבינים אותך, גם כשכל הצלילים נכונים. בעברית הכוח הרבה פעמים בסוף המילה, ובאנגלית הרבה פעמים בהתחלה.</p>
      </section>
      <div class="list">
        <button class="item" data-sq-start="words"><span class="badge now">${icon('speaker')}</span><span class="item__main"><b>איזה חלק במילה חזק?</b><small>10 מילים: שומעים ובוחרים${last('words')}</small></span></button>
        <button class="item" data-sq-start="focus"><span class="badge now">${icon('chat')}</span><span class="item__main"><b>איזו מילה במשפט חזקה?</b><small>8 תשובות קצרות לשאלות${last('focus')}</small></span></button>
      </div>
      <h2 class="month-h">המנגינה של המשפט</h2>
      ${MELODY.map(([arrow, title, text, ex]) => `<section class="card melody">
        <h3><span class="arrow" dir="ltr" aria-hidden="true">${arrow}</span> ${esc(title)}</h3>
        <p>${esc(text)}</p>
        <div class="list" style="margin-top:12px">${ex.map(s => `<div class="item"><span class="item__main"><span class="en">${contentHtml(s)}</span></span><button class="icon-btn" data-say="${esc(s)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
        ${CAN_REC ? `<button class="rec-btn" data-rec="${esc(ex[0])}">${icon('headphones')}<span data-rec-label>הקלט את המשפט הראשון, ושמע מול הדובר</span></button>` : ''}
      </section>`).join('')}
      <p class="note">בכל משפט, המילים המודגשות הן החזקות.</p>
      <h2 class="month-h">מילים שישראלים אומרים לא נכון</h2>
      <div class="list">${TRICKY.map(([w, , he, note]) => `<div class="item"><span class="item__main"><span class="en" dir="ltr">${stressHtml(w)}</span><small>${esc(he)} · ${esc(note)}</small></span><button class="icon-btn" data-say="${esc(w)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
      <p class="note">גם בכרטיס של כל מילה חדשה בשיעור, וגם במסך המילים, מסומן עכשיו החלק החזק.</p>`;
  }

  // ---------- מסך: דיבור רציף (שיטת 4-3-2) ----------
  // מדברים על אותו נושא 3 פעמים, וכל פעם יש פחות זמן. ככה המוח מתרגל להוציא את אותן מילים מהר יותר וחלק יותר
  const FLOW_T = {
    me: ['על עצמי', 'ספר מי אתה: איך קוראים לך, בן כמה אתה, איפה אתה גר ובמה אתה עובד.', ['My name is...', "I'm ... years old.", 'I live in...', "I'm an electrician."]],
    family: ['המשפחה שלי', 'ספר על המשפחה שלך: מי בבית, בני כמה, ומה אתם אוהבים לעשות ביחד.', ['I have ... kids.', 'My wife is...', 'My son likes...', 'On weekends we...']],
    work: ['העבודה שלי', 'ספר מה אתה עושה בעבודה, מתי אתה מתחיל, ומה אתה אוהב בה.', ['I work as an electrician.', 'I usually start at...', 'I fix...', 'I like my job because...']],
    day: ['יום רגיל אצלי', 'ספר על יום רגיל: מהבוקר עד הלילה.', ['I wake up at...', 'Then I...', 'After work, I...', 'I go to bed at...']],
    weekend: ['סוף השבוע', 'ספר מה עשית בסוף השבוע האחרון.', ['On Friday, I...', 'On Saturday, we...', 'It was...', 'I was tired, but...']],
    home: ['הבית שלי', 'תאר את הבית שלך: כמה חדרים, מה יש בהם, ואיזה חדר אתה הכי אוהב.', ['I live in a...', 'There is a...', 'We have ... rooms.', 'My favorite room is...']],
    food: ['אוכל', 'ספר מה אתה אוהב לאכול, מה אתה לא אוהב, ומה אכלת היום.', ['I love...', "I don't like...", 'For breakfast, I usually...', 'Today I ate...']],
    trip: ['טיול שעשיתי', 'ספר על טיול או חופשה שהייתה לך: לאן, עם מי, ומה היה הכי טוב.', ['Last year, I went to...', 'We stayed...', 'The best part was...', 'I want to go back.']],
    plans: ['התוכניות שלי', 'ספר מה אתה רוצה לעשות בשנה הקרובה.', ['Next year, I want to...', "I'm going to...", 'I hope...', 'Maybe I will...']],
    english: ['למה אני לומד אנגלית', 'ספר למה אתה לומד אנגלית ואיך אתה מתרגל.', ["I'm learning English because...", 'I want to...', 'Every day, I...', 'It is hard, but...']]
  };
  const flowTimes = () => { const un = curUnit(); return un <= 10 ? [60, 45, 30] : un <= 22 ? [90, 60, 45] : [120, 90, 60]; };
  const FL = { topic: 'me', stage: 'pick', round: 0, res: [], text: '', live: '', t0: 0, end: 0, left: 0, timer: 0, rec: null, err: '', finishing: null };
  const fmtSec = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const wordCount = t => (String(t).match(/[a-z']+/gi) || []).length;
  function flowJoin(a, t) {
    t = String(t || '').trim();
    if (!t) return a; if (!a) return t;
    const la = a.toLowerCase(), lt = t.toLowerCase();
    if (lt.startsWith(la)) return t; // באנדרואיד כל תוצאה כוללת לפעמים את כל מה שנאמר לפניה
    if (la.endsWith(lt)) return a;
    return a + ' ' + t;
  }
  function flowShow() {
    const t = document.querySelector('[data-fl-text]');
    if (t) t.textContent = (FL.text + ' ' + FL.live).trim() || '...';
    const l = document.querySelector('[data-fl-left]');
    if (l) l.textContent = fmtSec(FL.left);
    const b = document.querySelector('[data-fl-bar]');
    if (b) b.style.width = Math.max(0, Math.min(100, (FL.end - Date.now()) / (FL.end - FL.t0) * 100)) + '%';
    const e = document.querySelector('[data-fl-err]');
    if (e) e.textContent = FL.err;
  }
  function flowListen() {
    if (FL.stage !== 'run' || !SR) return;
    const r = new SR(); FL.rec = r;
    r.lang = 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    FL.live = '';
    r.onresult = e => {
      let fin = '', tmp = '';
      for (const x of Array.from(e.results)) { if (x.isFinal) fin = flowJoin(fin, x[0].transcript); else tmp = flowJoin(tmp, x[0].transcript); }
      FL.live = flowJoin(fin, tmp);
      flowShow();
    };
    r.onerror = e => {
      if (/not-allowed|service-not-allowed|audio-capture|network/.test(e.error)) { FL.err = micError(new Error(e.error)); flowShow(); }
    };
    r.onend = () => {
      FL.text = (FL.text + ' ' + FL.live).trim(); FL.live = '';
      if (FL.rec === r) FL.rec = null;
      if (FL.finishing) { FL.finishing(); return; }
      // הזיהוי נסגר אחרי שתיקה. אם נשאר זמן, פותחים אותו שוב
      if (FL.stage === 'run' && !FL.err && Date.now() < FL.end - 500) setTimeout(flowListen, 150);
    };
    try { r.start(); } catch { setTimeout(flowListen, 400); }
  }
  function flowGo() {
    const secs = flowTimes()[FL.round];
    if (TTS) ttsStop();
    stopListening();
    FL.stage = 'run'; FL.text = ''; FL.live = ''; FL.err = ''; FL.finishing = null;
    FL.left = secs; FL.t0 = Date.now(); FL.end = FL.t0 + secs * 1000;
    render();
    flowShow();
    clearInterval(FL.timer);
    FL.timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((FL.end - Date.now()) / 1000));
      FL.left = left; flowShow();
      if (Date.now() >= FL.end) flowEnd();
    }, 250);
    flowListen();
  }
  function flowEnd() {
    if (FL.stage !== 'run') return;
    clearInterval(FL.timer); FL.timer = 0;
    FL.stage = 'saving';
    const secs = Math.max(1, Math.round((Math.min(Date.now(), FL.end) - FL.t0) / 1000));
    let went = false;
    const fin = () => {
      if (went) return; went = true;
      FL.finishing = null;
      if (FL.live) { FL.text = (FL.text + ' ' + FL.live).trim(); FL.live = ''; }
      const text = FL.text.trim(), words = wordCount(text);
      FL.res.push({ sec: secs, words, wpm: Math.round(words / secs * 60), text });
      FL.round++;
      FL.stage = FL.round >= 3 ? 'done' : 'ready';
      if (FL.stage === 'done') flowSave();
      if (route().name === 'flow') render();
    };
    if (FL.rec) { FL.finishing = fin; try { FL.rec.stop(); } catch { /* ריק */ } setTimeout(fin, 1500); } else fin();
  }
  // יציאה מהמסך באמצע סיבוב: הסיבוב לא נספר
  function flowStop() {
    clearInterval(FL.timer); FL.timer = 0;
    FL.finishing = null;
    if (FL.rec) { const r = FL.rec; FL.rec = null; try { r.abort(); } catch { /* ריק */ } }
    if (FL.stage === 'run' || FL.stage === 'saving') FL.stage = 'ready';
  }
  function flowSave() {
    logDay(FL.res.reduce((a, r) => a + r.sec, 0), FL.res.length);
    S.flow = S.flow || [];
    S.flow.push({ d: today(), t: FL.topic, r: FL.res.map(r => [r.sec, r.words]) });
    if (S.flow.length > 60) S.flow = S.flow.slice(-60);
    save();
  }
  const flowWpm = x => Math.round(x[1] / x[0] * 60);
  function flowPrompt() {
    const best = FL.res.reduce((a, r) => r.words > a.words ? r : a, FL.res[0]);
    return [
      `אני לומד אנגלית מדוברת. אני בשבוע ${curUnit()} מתוך ${COURSE.length} בקורס שלי.`,
      `דיברתי באנגלית בלי לעצור על הנושא "${FLOW_T[FL.topic][0]}". זה מה שהטלפון כתב (יכול להיות שהוא לא שמע הכל נכון):`,
      '',
      best.text || '(הטלפון לא קלט)',
      '',
      'תכתוב לי את אותו סיפור באנגלית נכונה וטבעית, ברמה שלי, ב-5 עד 8 משפטים קצרים. אחרי כל משפט, תרגום לעברית.',
      'אחר כך תסביר בעברית פשוטה ובקצרה את 3 הטעויות הכי חשובות שלי.',
      'בסוף תן לי 3 ביטויים שיעזרו לי לדבר על הנושא הזה בפעם הבאה.'
    ].join('\n');
  }
  function viewFlow() {
    const T = FLOW_T[FL.topic], times = flowTimes();
    const head = `<header class="top"><div><small>אותו נושא, 3 פעמים, כל פעם בפחות זמן</small><h1>דיבור רציף</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const helpers = `<div class="chips wrap fl-help">${T[2].map(p => `<button class="chip" data-say="${esc(p.replace(/\.\.\./g, ''))}"><bdi class="en">${esc(p)}</bdi></button>`).join('')}</div>`;
    if (FL.stage === 'run' || FL.stage === 'saving') {
      return head + `<section class="card fl-run">
        <p class="ask">סיבוב ${FL.round + 1} מתוך 3 · ${esc(T[0])}</p>
        <div class="fl-timer" data-fl-left>${fmtSec(FL.left)}</div>
        <div class="fl-bar"><i data-fl-bar></i></div>
        <p class="fl-say">${FL.stage === 'saving' ? 'רגע, סוגר...' : SR ? 'דבר! הטלפון כותב מה שהוא שומע.' : 'דבר בקול עד שהזמן נגמר.'}</p>
        ${SR ? '<p class="fl-text" dir="ltr" data-fl-text>...</p>' : ''}
        <p class="fl-err" data-fl-err></p>
      </section>
      ${helpers}
      <button class="btn line block" data-fl-stop>סיימתי לפני הזמן</button>`;
    }
    const resCard = r => `<p class="fl-num"><b>${r.words}</b> מילים · <b>${r.wpm}</b> מילים בדקה</p>
      ${r.text ? `<p class="fl-text" dir="ltr">${esc(r.text)}</p>` : `<p class="note">${SR ? 'הטלפון לא שמע מילים. בדוק שאישרת מיקרופון, ודבר קרוב יותר לטלפון.' : 'בטלפון הזה אין זיהוי דיבור, אז אין ספירת מילים. התרגול עצמו עובד בדיוק אותו דבר.'}</p>`}`;
    if (FL.stage === 'ready') {
      const prev = FL.res[FL.res.length - 1], pp = FL.res[FL.res.length - 2];
      const TIPS = ['תגיד כל מה שעולה לך. משפטים קצרים ופשוטים זה מצוין. לא עוצרים לתקן.', 'עכשיו אותם דברים בדיוק, עם פחות זמן. נסה לא לעצור ולא לחפש מילים.', 'סיבוב אחרון וקצר. אותו סיפור, הכי חלק שאפשר.'];
      return head + (prev ? `<section class="card fl-res"><h3>סיבוב ${FL.res.length}: כל הכבוד!</h3>${resCard(prev)}${pp && prev.wpm && pp.wpm ? `<p class="fl-up">${prev.wpm >= pp.wpm ? `קצב מהיר יותר ב-${Math.round((prev.wpm / pp.wpm - 1) * 100)}% מהסיבוב הקודם` : 'הקצב קצת ירד. זה בסדר, בסיבוב הבא נסה לא לעצור.'}</p>` : ''}</section>` : '') + `
        <section class="card">
          <p class="ask">הנושא: ${esc(T[0])}</p>
          <h3>${esc(T[1])}</h3>
          <p class="note">ביטויים שיעזרו לך להתחיל:</p>
          ${helpers}
        </section>
        <section class="card fl-next">
          <p class="ask">סיבוב ${FL.round + 1} מתוך 3</p>
          <div class="fl-timer small">${fmtSec(times[FL.round])}</div>
          <p>${TIPS[FL.round]}</p>
        </section>
        <button class="btn block accent" data-fl-go>${icon('mic')} התחל לדבר</button>
        ${FL.round === 0 ? `<button class="btn line small block" data-fl-reset style="margin-top:10px">החלף נושא</button>` : ''}`;
    }
    if (FL.stage === 'done') {
      const R = FL.res, max = Math.max(1, ...R.map(r => r.wpm)), a = R[0].wpm, b = R[R.length - 1].wpm;
      return head + `<section class="card fl-res">
        <h3>סיימת 3 סיבובים!</h3>
        <div class="fl-chart">${R.map((r, i) => `<div><b>${r.wpm}</b><i style="height:${Math.max(6, Math.round(r.wpm / max * 100))}%"></i><small>סיבוב ${i + 1}</small></div>`).join('')}</div>
        <p class="fl-up">${!a && !b ? 'הטלפון לא ספר מילים הפעם, אבל התרגול עצמו נספר.' : b > a ? `מ-${a} ל-${b} מילים בדקה. ככה בונים דיבור שוטף.` : 'הקצב לא עלה הפעם. בפעם הבאה נסה להגיד בדיוק את אותם משפטים, רק בלי לעצור.'}</p>
        <p class="note">מילים בדקה = כמה מילים הטלפון שמע, חלקי הזמן. מתחילים מדברים בדרך כלל 40 עד 70 מילים בדקה, ודוברי אנגלית בערך 120 עד 150. הטלפון לא תמיד קולט הכל, אז המספר הוא הערכה.</p>
      </section>
      ${R.some(r => r.text) ? `<section class="card"><h3>מה אמרת</h3>${resCard(R.reduce((x, r) => r.words > x.words ? r : x, R[0]))}</section>
      <button class="btn block" data-fl-fix>${icon('chat')} תקן לי עם המורה</button>
      <p class="note">הטקסט מועתק, ונפתח Claude. מדביקים שם ושולחים. המורה כותב את הסיפור שלך באנגלית נכונה, ומסביר את הטעויות.</p>` : ''}
      <div class="row" style="margin-top:14px"><button class="btn ghost small" data-fl-same>${icon('repeat')} שוב אותו נושא</button><button class="btn small" data-fl-reset>נושא אחר</button></div>`;
    }
    const H = (S.flow || []).slice(-5).reverse();
    return head + `<section class="card">
        <h3>איך זה עובד</h3>
        <ol class="steps">
          <li>בוחרים נושא שקל לך לדבר עליו.</li>
          <li>מדברים עליו ${fmtSec(times[0])} דקות בלי לעצור. לא צריך להיות מושלם.</li>
          <li>אחר כך אותם דברים שוב ב-${fmtSec(times[1])}, ובסוף ב-${fmtSec(times[2])}. אותו סיפור, פשוט מהר יותר.</li>
        </ol>
        <p>ככה המוח מתרגל להוציא מילים בלי לחפש אותן. מחקרים על התרגיל הזה מצאו שאחריו מדברים מהר יותר ונתקעים פחות.</p>
      </section>
      <h2 class="month-h">על מה מדברים?</h2>
      <div class="progs talk-topics" role="radiogroup" aria-label="נושא">${Object.entries(FLOW_T).map(([k, [t]]) => `<button class="prog ${FL.topic === k ? 'on' : ''}" data-fl-topic="${k}" role="radio" aria-checked="${FL.topic === k}"><b>${t}</b></button>`).join('')}</div>
      <button class="btn block accent" data-fl-begin>${icon('play')} מתחילים</button>
      ${H.length ? `<h2 class="month-h">הקצב שלך</h2><div class="list">${H.map(h => `<div class="item"><span class="item__main"><b>${esc((FLOW_T[h.t] || ['דיבור'])[0])}</b><small>${new Date(h.d + 'T12:00:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' })} · מ-${flowWpm(h.r[0])} ל-${flowWpm(h.r[h.r.length - 1])} מילים בדקה</small></span></div>`).join('')}</div>` : ''}`;
  }

  // ---------- מסך: אנגלית במהירות אמיתית ----------
  // ככה באמת מדברים: מילים מתקצרות ומתחברות. כל דוגמה: [המשפט המלא, איך זה נשמע, תעתיק, תרגום]
  // tts: true = הקול של הטלפון יודע להגיד את הצורה הקצרה. אחרת מקריאים את המשפט המלא, מהר
  const FAST = [
    { k: 'gonna', t: 'going to → gonna', s: 'הולך ל...', tts: true, x: 'כשמדברים מהר, going to הופך ל-gonna ("גאנה"). כמעט כל דובר אנגלית אומר את זה ככה. רק כשאחרי זה בא פועל: I\'m going to Tel Aviv נשאר going to.', ex: [
      ["I'm going to call you.", "I'm gonna call you.", 'איים גאנה קול יו', 'אני אתקשר אליך.'],
      ["We're going to be late.", "We're gonna be late.", 'וויר גאנה בי לייט', 'אנחנו הולכים לאחר.'],
      ["It's going to rain.", "It's gonna rain.", 'איטס גאנה ריין', 'עומד לרדת גשם.']] },
    { k: 'wanna', t: 'want to → wanna', s: 'רוצה ל...', tts: true, x: 'want to הופך ל-wanna ("וואנה"). רק עם I, you, we ו-they. אחרי he או she נשאר wants to.', ex: [
      ['I want to go home.', 'I wanna go home.', 'איי וואנה גו הום', 'אני רוצה ללכת הביתה.'],
      ['Do you want to eat?', 'Do you wanna eat?', 'דו יו וואנה איט?', 'אתה רוצה לאכול?'],
      ["I don't want to work today.", "I don't wanna work today.", 'איי דונט וואנה וורק טודיי', 'אני לא רוצה לעבוד היום.']] },
    { k: 'gotta', t: 'have got to → gotta', s: 'חייב', tts: true, x: 'I have got to הופך ל-I gotta ("גאדה"). זה אומר "אני חייב". ה-have כמעט נעלם.', ex: [
      ['I have got to go.', 'I gotta go.', 'איי גאדה גו', 'אני חייב ללכת.'],
      ["You've got to see this.", 'You gotta see this.', 'יו גאדה סי דיס', 'אתה חייב לראות את זה.'],
      ['We have got to talk.', 'We gotta talk.', 'וי גאדה טוק', 'אנחנו חייבים לדבר.']] },
    { k: 'lemme', t: 'let me → lemme', s: 'תן לי', tts: true, x: 'let me נשמע כמו lemme ("למי"), ו-give me נשמע כמו gimme ("גימי").', ex: [
      ['Let me see.', 'Lemme see.', 'למי סי', 'תן לי לראות.'],
      ['Let me think.', 'Lemme think.', 'למי ת׳ינק', 'תן לי לחשוב.'],
      ['Give me a minute.', 'Gimme a minute.', 'גימי א מיניט', 'תן לי דקה.']] },
    { k: 'dunno', t: "don't know → dunno", s: 'לא יודע, קצת', tts: true, x: 'I don\'t know נשמע הרבה פעמים כמו I dunno ("איי דאנו"). kind of נשמע כמו kinda ("קיינדה"), וזה אומר "די" או "קצת".', ex: [
      ["I don't know.", 'I dunno.', 'איי דאנו', 'אני לא יודע.'],
      ["It's kind of cold.", "It's kinda cold.", 'איטס קיינדה קולד', 'די קר.'],
      ["I'm kind of tired.", "I'm kinda tired.", 'איים קיינדה טייערד', 'אני קצת עייף.']] },
    { k: 'didja', t: 'did you → didja', s: 'שאלה על עבר', x: 'כש-d פוגשת את you, הן מתחברות לצליל ג׳. did you נשמע כמו "דיג׳ו", ו-would you נשמע כמו "וודג׳ו".', ex: [
      ['Did you eat?', 'Didja eat?', 'דיג׳ו איט?', 'אכלת?'],
      ['Did you see that?', 'Didja see that?', 'דיג׳ו סי דאט?', 'ראית את זה?'],
      ['Would you like some coffee?', 'Wouldja like some coffee?', 'וודג׳ו לייק סאם קופי?', 'תרצה קפה?']] },
    { k: 'whaddaya', t: 'what do you → whaddaya', s: 'מה אתה...', x: 'what do you מתקצר ל"וואדאיה". what are you נשמע כמו "וואצ׳ה" (whatcha).', ex: [
      ['What do you want?', 'Whaddaya want?', 'וואדאיה וואנט?', 'מה אתה רוצה?'],
      ['What do you think?', 'Whaddaya think?', 'וואדאיה ת׳ינק?', 'מה אתה חושב?'],
      ['What are you doing?', 'Whatcha doing?', 'וואצ׳ה דואינג?', 'מה אתה עושה?']] },
    { k: 'link', t: 'מילים שמתחברות', s: 'נשמע כמו מילה אחת', x: 'כשמילה נגמרת בעיצור, והמילה הבאה מתחילה בתנועה (a, e, i, o, u), הן נשמעות כמו מילה אחת. turn it off נשמע כמו "טרניטוף".', ex: [
      ['Turn it off.', 'Tur-ni-toff.', 'טרניטוף', 'תכבה את זה.'],
      ['Pick it up.', 'Pi-ki-tup.', 'פיקיטאפ', 'תרים את זה.'],
      ['Come on in.', 'Co-mo-nin.', 'קאמונין', 'תיכנס, בוא פנימה.']] },
    { k: 'him', t: 'ה-h שנעלמת', s: 'him, her, his', x: 'במילים הקטנות him, her ו-his, ה-h נעלמת באמצע משפט. tell him נשמע כמו "טלים".', ex: [
      ['Tell him to call me.', 'Tell-im to call me.', 'טלים טו קול מי', 'תגיד לו להתקשר אליי.'],
      ['Ask her.', 'As-ker.', 'אסקר', 'תשאל אותה.'],
      ['Give him the keys.', 'Giv-im the keys.', 'גיבים דה קיז', 'תן לו את המפתחות.']] },
    { k: 't', t: 'ה-t הרכה של אמריקה', s: 'water, a lot of', x: 'באמריקה, t שבאה בין שתי תנועות נשמעת כמו d רכה. water נשמע כמו "וואדר", ו-a lot of נשמע כמו "א לאדה".', ex: [
      ['A lot of water.', 'A lodda wader.', 'א לאדה וואדר', 'הרבה מים.'],
      ['Get up!', 'Ge-dup!', 'גדאפ!', 'קום!'],
      ['Put it on the table.', 'Pu-di-ton the table.', 'פודיטון דה טייבל', 'תשים את זה על השולחן.']] },
    { k: 'and', t: 'and, or, of שנבלעות', s: 'מילים קטנות', x: 'המילים הקטנות כמעט לא נשמעות: and נשמע כמו "אן", or נשמע כמו "ר", ו-of נשמע כמו "אה".', ex: [
      ['Salt and pepper.', "Salt 'n' pepper.", 'סולטן פפר', 'מלח ופלפל.'],
      ['Coffee or tea?', 'Coffee-r tea?', 'קופיר טי?', 'קפה או תה?'],
      ['A cup of coffee.', 'A cuppa coffee.', 'א קאפה קופי', 'כוס קפה.']] }
  ];
  const FAST_RATE = 1.2;
  const fastSay = (P, e) => P.tts ? e[1] : e[0];
  const FA = { open: '', quiz: null };
  function fastQuizStart() {
    const all = FAST.flatMap(P => P.ex.map(e => ({ P, e })));
    const pick = shuffle(all).slice(0, 10);
    FA.quiz = { list: pick.map(q => ({ ...q, opts: shuffle([q.e[0], ...shuffle(all.filter(x => x.e[0] !== q.e[0])).slice(0, 2).map(x => x.e[0])]) })), i: 0, ok: 0, pick: -1, said: -1, t0: Date.now() };
    render();
  }
  function fastPlay(q, slow) { return slow ? speak(q.e[0], { slow: true }) : speak(fastSay(q.P, q.e), { rate: FAST_RATE }); }
  function viewFast() {
    const head = `<header class="top"><div><small>ככה באמת מדברים, ברחוב ובסרטים</small><h1>אנגלית במהירות אמיתית</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const seen = S.fastSeen || {};
    const Q = FA.quiz;
    if (Q && Q.i < Q.list.length) {
      const q = Q.list[Q.i], done = Q.pick >= 0, right = done && Q.list[Q.i].opts[Q.pick] === q.e[0];
      return head + `<section class="card sq fast-q">
        <p class="ask">משפט ${Q.i + 1} מתוך ${Q.list.length}</p>
        <button class="icon-btn big" data-fq-play aria-label="השמע שוב">${icon('speaker')}</button>
        <h3>${done ? (right ? 'נכון!' : 'לא בדיוק') : 'מה הוא אמר? הקשב ובחר.'}</h3>
        <div class="list fast-opts">${q.opts.map((o, j) => `<button class="item ${done && o === q.e[0] ? 'good' : done && j === Q.pick ? 'bad' : ''}" data-fq-pick="${j}" ${done ? 'disabled' : ''}><span class="item__main"><span class="en">${esc(o)}</span></span></button>`).join('')}</div>
        ${done ? `<div class="fast-ans"><p class="ask">נשמע כמו:</p><p class="en fast-sound">${esc(q.e[1])}</p><small>${esc(q.e[2])} · ${esc(q.e[3])}</small><p class="note"><bdi>${esc(q.P.t)}</bdi></p></div>
          <div class="row" style="margin-top:14px"><button class="btn ghost small" data-fq-slow>${icon('slow')} לאט</button><button class="btn small" data-fq-next>${Q.i + 1 < Q.list.length ? 'הבא' : 'סיום'}</button></div>` : '<button class="btn ghost small" data-fq-slow style="margin-top:12px">' + icon('slow') + ' לא הבנתי, תשמיע לאט</button>'}
      </section>
      <button class="btn line small block" data-fq-quit>יציאה מהתרגיל</button>`;
    }
    if (FA.open) {
      const i = FAST.findIndex(P => P.k === FA.open), P = FAST[i], nx = FAST[i + 1];
      return head + `<section class="card fast-p">
          <p class="ask">${i + 1} מתוך ${FAST.length} · ${esc(P.s)}</p>
          <h3 class="fast-t"><bdi>${esc(P.t)}</bdi></h3>
          <p>${esc(P.x)}</p>
        </section>
        ${P.ex.map(e => `<section class="card fast-ex">
          <p class="en fast-full">${esc(e[0])}</p>
          <small class="fast-he">${esc(e[3])}</small>
          <p class="ask" style="margin-top:12px">נשמע כמו:</p>
          <p class="en fast-sound">${esc(e[1])}</p>
          <small class="fast-he">${esc(e[2])}</small>
          <div class="row fast-btns">
            <button class="btn small" data-say="${esc(fastSay(P, e))}" data-rate="${FAST_RATE}">${icon('play')} מהר</button>
            <button class="btn ghost small" data-say="${esc(e[0])}">${icon('speaker')} רגיל</button>
            <button class="btn ghost small" data-say="${esc(e[0])}" data-slow>${icon('slow')} לאט</button>
          </div>
          ${CAN_REC ? `<button class="rec-btn" data-rec="${esc(fastSay(P, e))}">${icon('headphones')}<span data-rec-label>תגיד מהר, ושמע את עצמך מול הדובר</span></button>` : ''}
        </section>`).join('')}
        <p class="note">אתה לא חייב לדבר ככה. "I'm going to" מלא זה נכון לגמרי. העיקר שתבין כשאחרים מדברים ככה.</p>
        <div class="row" style="margin:14px 0">${nx ? `<button class="btn small" data-fast-open="${nx.k}">הבא: <bdi>${esc(nx.t)}</bdi></button>` : `<button class="btn accent small" data-fq-start>${icon('headphones')} לתרגיל: מה הוא אמר?</button>`}</div>
        <button class="btn line small block" data-fast-close>לכל הנושאים</button>`;
    }
    const R = S.fastRes;
    const qDone = Q && Q.i >= Q.list.length ? `<section class="card sq-done"><h3>${Q.ok} מתוך ${Q.list.length} נכון${Q.ok >= Q.list.length - 1 ? '. מצוין!' : Q.ok >= Q.list.length / 2 ? '. יפה מאוד!' : '. זה בא עם הזמן.'}</h3><p>האוזן מתרגלת למהירות רק עם הרבה שמיעה. כדאי לחזור על התרגיל כמה פעמים בשבוע.</p></section>` : '';
    return head + qDone + `
      <section class="card">
        <p>בשיעורים, המשפטים נאמרים ברור, מילה אחרי מילה. ברחוב ובסרטים מדברים מהר, ומילים מתקצרות ומתחברות: going to הופך ל-gonna, ו-did you נשמע כמו "דיג׳ו". לכן הרבה אנשים מבינים את המורה, אבל לא מבינים סרט.</p>
        <p style="margin-top:10px">כאן לומדים את התבניות האלה אחת-אחת, ואז מתרגלים לשמוע אותן מהר.</p>
      </section>
      <button class="btn block accent" data-fq-start>${icon('headphones')} תרגיל: מה הוא אמר? (10 משפטים)</button>
      ${R ? `<p class="talk-count">בפעם האחרונה: ${R.ok} מתוך ${R.n}</p>` : ''}
      <h2 class="month-h">${FAST.length} תבניות, מהקלה לקשה</h2>
      <div class="list">${FAST.map((P, i) => `<button class="item" data-fast-open="${P.k}"><span class="badge ${seen[P.k] ? 'done' : 'now'}">${seen[P.k] ? icon('check') : i + 1}</span><span class="item__main"><b class="fast-t"><bdi>${esc(P.t)}</bdi></b><small>${esc(P.s)} · ${esc(P.ex[0][1])}</small></span>${icon('back')}</button>`).join('')}</div>`;
  }

  // ---------- משחק: טיולים ----------
  // כל טיול נפתח לפי השבוע בקורס. בכל משחק הפרטים (מחירים, שעות, מספרים) מוגרלים מחדש
  const TRIPS = window.TRIPS || [];
  const TG = { k: '', st: -1, q: 0, V: {}, money: 0, pts: 0, max: 0, tries: 0, hint: 0, done: false, pick: -1, said: -1, miss: [], all: false, res: null, heard: '', start: 0, ok: false, end: false };
  const tripOpen = T => curUnit() >= T.unit || (S.trips && S.trips[T.k]);
  const fill = (s, V, lang) => String(s || '').replace(/\{(\w+)\}/g, (_, k) => V[k] ? (lang === 'he' ? V[k][1] : V[k][0]) : '');
  const capFirst = t => t.charAt(0).toUpperCase() + t.slice(1);
  const tripMoney = (n, cur) => `${cur}${Number.isInteger(n) ? n : n.toFixed(2)}`;
  function tripStation(T, i, all) {
    const ST = T.st[i];
    TG.k = T.k; TG.st = i; TG.q = 0; TG.pts = 0; TG.max = 0; TG.all = all; TG.end = false; TG.t1 = Date.now();
    TG.V = Object.fromEntries(Object.entries(ST.v || {}).map(([k, opts]) => [k, opts[Math.floor(Math.random() * opts.length)]]));
    if (i === 0 || !all) { TG.money = T.money; TG.miss = []; TG.start = Date.now(); TG.stars = []; }
    tripTurn();
  }
  function tripTurn() { TG.showHe = false; TG.tries = 0; TG.hint = 0; TG.done = false; TG.pick = -1; TG.said = -1; TG.res = null; TG.heard = ''; TG.ok = false; TG.opts = null; render(); }
  const tripCur = () => { const T = TRIPS.find(x => x.k === TG.k); return T && TG.st >= 0 && { T, ST: T.st[TG.st], Q: T.st[TG.st].q[TG.q] }; };
  function tripSay(slow) { const c = tripCur(); if (!c) return; const line = fill(c.Q[1], TG.V, 'en'); if (line) speak(line, slow ? { slow: true, partner: true } : { partner: true }); }
  // סיום תור: כמה נקודות הוא שווה
  function tripScore(p) { TG.pts += p; TG.max += 3; TG.done = true; }
  function tripNext() {
    const c = tripCur();
    if (TG.q + 1 < c.ST.q.length) { TG.q++; tripTurn(); return; }
    // סוף התחנה
    const ratio = TG.max ? TG.pts / TG.max : 1, stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
    S.trips = S.trips || {};
    const R = S.trips[TG.k] || (S.trips[TG.k] = { stars: [] });
    R.stars[TG.st] = Math.max(R.stars[TG.st] || 0, stars);
    TG.stars.push(stars);
    logDay(Math.min(10 * 60, (Date.now() - TG.t1) / 1000), TG.pts);
    save();
    TG.end = true; TG.lastStars = stars;
    render();
  }
  async function tripMic(b) {
    const c = tripCur(); if (!c || TG.done) return;
    if (rec) { stopListening(); return; }
    const out = app.querySelector('[data-tg-heard]'), lbl = b.querySelector('span:last-child');
    b.classList.add('on'); lbl.textContent = 'רגע...'; out.textContent = '';
    try {
      const alts = await listen(t => { out.textContent = t; }, () => { lbl.textContent = 'דבר עכשיו'; });
      b.classList.remove('on');
      if (!alts.length) { lbl.textContent = 'לחץ ודבר'; out.textContent = 'לא שמעתי כלום. לחץ ודבר קרוב יותר לטלפון.'; return; }
      const answers = c.Q[4].map(a => capFirst(fill(a, TG.V, 'en')));
      let best = null, bestA = answers[0];
      for (const a of answers) { const r = scoreSpeech(a, alts); if (!best || (passed(r) && !passed(best)) || (passed(r) === passed(best) && r.score > best.score)) { best = r; bestA = a; } }
      TG.tries++;
      TG.heard = best.heard; TG.res = { r: best, a: bestA };
      if (passed(best)) {
        TG.ok = true; beep(true);
        tripScore(TG.hint >= 2 ? 1 : TG.hint === 1 || TG.tries > 1 ? 2 : 3);
      } else {
        beep(false);
        if (TG.tries >= 3) { TG.miss.push([answers[0], fill(c.Q[3], TG.V, 'he')]); tripScore(0); }
      }
      render();
    } catch (err) { b.classList.remove('on'); lbl.textContent = 'לחץ ודבר'; out.textContent = micError(err); }
  }
  function viewTrip() {
    const head = (sub, title) => `<header class="top"><div><small>${sub}</small><h1>${title}</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const R = S.trips || {};
    const starsHtml = n => `<span class="stars" aria-label="${n} כוכבים">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
    const c = TG.k ? tripCur() : null;
    // סוף התחנה, או סוף הטיול
    if (c && TG.end) {
      const T = c.T, last = TG.st + 1 >= T.st.length, isPay = T.st.some(s => s.q.some(q => q[0] === 'p'));
      if (TG.all && !last) return head(esc(T.t), 'התחנה הושלמה') + `<section class="card tg-end"><div class="big-stars">${starsHtml(TG.lastStars)}</div>
          <h3>${esc(c.ST.t)}: ${TG.lastStars === 3 ? 'מושלם!' : TG.lastStars === 2 ? 'יפה מאוד!' : 'עברת!'}</h3>
          ${isPay ? `<p>נשאר לך בארנק: <b>${tripMoney(TG.money, T.cur)}</b></p>` : ''}
          <p>התחנה הבאה: <b>${esc(T.st[TG.st + 1].t)}</b></p></section>
        <button class="btn block accent" data-tg-next-st>${icon('play')} ממשיכים</button>
        <button class="btn line small block" data-tg-quit style="margin-top:10px">עצירה, אמשיך אחר כך</button>`;
      const tot = TG.stars.reduce((a, b) => a + b, 0), maxS = TG.stars.length * 3;
      return head(esc(T.t), TG.all ? 'You made it!' : 'התחנה הושלמה') + `<section class="card tg-end">
          <div class="big-stars">${starsHtml(TG.all ? Math.round(tot / Math.max(1, TG.stars.length)) : TG.lastStars)}</div>
          <h3>${TG.all ? `סיימת את כל הטיול! ${tot} כוכבים מתוך ${maxS}.` : `${esc(c.ST.t)}: ${TG.lastStars === 3 ? 'מושלם!' : TG.lastStars === 2 ? 'יפה מאוד!' : 'עברת!'}`}</h3>
          ${isPay && TG.all ? `<p>נשאר לך בארנק: <b>${tripMoney(TG.money, T.cur)}</b></p>` : ''}
          <p>בפעם הבאה הפרטים יהיו אחרים: מחירים, שעות ומספרים. צריך להקשיב מחדש.</p>
        </section>
        ${TG.miss.length ? `<section class="card"><h3>משפטים שכדאי לתרגל</h3><p>כאן נתקעת. אפשר לשמור אותם ל"המשפטים שלי", והם ייכנסו לחזרות ולנסיעה.</p>
          <div class="list" style="margin-top:12px">${TG.miss.map(([en, he]) => `<div class="item"><span class="item__main"><span class="en tg-en">${esc(en)}</span><small>${esc(he)}</small></span><button class="icon-btn" data-say="${esc(en)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
          <button class="btn block ghost" data-tg-save style="margin-top:12px">${icon('check')} שמור לתרגול</button></section>` : ''}
        <div class="row"><button class="btn ghost small" data-tg-again>${icon('repeat')} שוב</button><button class="btn small" data-tg-quit>לכל הטיולים</button></div>`;
    }
    // באמצע תור
    if (c) {
      const { T, ST, Q } = c, line = fill(Q[1], TG.V, 'en'), lineHe = fill(Q[2], TG.V, 'he');
      const isPay = T.st.some(s => s.q.some(q => q[0] === 'p'));
      const top = `<div class="tg-top"><span>${esc(T.t)} · תחנה ${TG.st + 1} מתוך ${T.st.length}</span>${isPay ? `<b class="tg-wallet">${icon('star')} ${tripMoney(TG.money, T.cur)}</b>` : ''}</div>
        <div class="bar tg-bar"><i style="width:${Math.round(TG.q / ST.q.length * 100)}%"></i></div>`;
      const intro = TG.q === 0 ? `<p class="tg-intro">${esc(ST.he)}</p>` : '';
      const speech = line ? `<section class="card tg-char">
          <p class="ask">${esc(ST.who)}:</p>
          <button class="tg-line en" data-tg-say>${esc(line)} ${icon('speaker')}</button>
          ${TG.showHe || TG.done || TG.pick >= 0 ? `<p class="tg-he">${esc(lineHe)}</p>` : '<button class="link-btn tg-tr" data-tg-he>מה הוא אמר? תרגום</button>'}
          <button class="link-btn" data-tg-slow>${icon('slow')} שוב לאט</button>
        </section>` : `<section class="card tg-char you"><p class="ask">אתה פונה אל: ${esc(ST.who)}</p></section>`;
      let body;
      if (Q[0] === 's') {
        const answers = Q[4].map(a => capFirst(fill(a, TG.V, 'en'))), model = answers[0];
        const words = model.split(' ');
        const hints = [
          '',
          `<p class="tg-hint">מתחיל כך: <bdi class="en">${esc(words.slice(0, Math.min(2, words.length - 1) || 1).join(' '))} ${words.slice(2).map(w => '_'.repeat(Math.min(6, w.replace(/[^a-z']/gi, '').length || 1))).join(' ')}</bdi></p>`,
          `<p class="tg-hint">התשובה: <bdi class="en">${esc(model)}</bdi></p>`
        ];
        body = `<section class="card tg-task">
            <p class="ask">${icon('flag')} התור שלך</p>
            <h3>${esc(fill(Q[3], TG.V, 'he'))}</h3>
            ${TG.hint ? hints.slice(1, TG.hint + 1).join('') : ''}
            ${TG.done ? `<div class="tg-ok ${TG.ok ? 'good' : 'bad'}"><b>${TG.ok ? (TG.tries === 1 && !TG.hint ? 'מצוין!' : 'יפה!') : 'נעבור הלאה. ככה אומרים:'}</b><p class="en tg-en">${esc(TG.ok && TG.res ? TG.res.a : model)}</p>${answers.length > 1 ? `<small>אפשר גם: <bdi class="en">${esc(answers.filter(a => a !== (TG.ok && TG.res ? TG.res.a : model)).slice(0, 2).join(' / '))}</bdi></small>` : ''}</div>`
              : `${SR ? `<button class="mic tg-mic" data-tg-mic><span class="ring">${icon('mic')}</span><span>לחץ ודבר</span></button>` : ''}
                <p class="heard" data-tg-heard aria-live="polite">${esc(TG.heard)}</p>
                ${TG.res && !TG.ok ? `${TG.res.r.score >= 0.5 ? `<div class="score">${scoreHtml(TG.res.a, TG.res.r)}</div>` : ''}<p class="note center">${TG.res.r.score >= 0.5 ? 'כמעט. ' : 'זה לא מה שהוא צריך לשמוע. '}${TG.tries === 1 ? 'נסה שוב. אפשר גם רמז.' : 'עוד ניסיון אחד.'}</p>` : ''}
                <div class="row tg-help">
                  ${TG.hint < 2 ? `<button class="btn ghost small" data-tg-hint>${icon('star')} רמז</button>` : ''}
                  <button class="btn ghost small" data-say="${esc(model)}" ${TG.hint < 2 ? 'hidden' : ''}>${icon('speaker')} שמע את התשובה</button>
                  ${TG.tries >= 2 ? `<button class="btn line small" data-tg-trust>אמרתי נכון, הטלפון לא קלט</button>` : ''}
                </div>
                ${!SR ? '<p class="note">בטלפון הזה אין זיהוי דיבור. תגיד את התשובה בקול, ואז לחץ "אמרתי נכון".</p><button class="btn line small block" data-tg-trust>אמרתי נכון</button>' : ''}`}
          </section>`;
      } else {
        const opts = TG.opts || (TG.opts = shuffle(Object.keys(ST.v[Q[4]]).map(Number)));
        const right = ST.v[Q[4]].indexOf(TG.V[Q[4]]);
        body = `<section class="card tg-task">
            <p class="ask">${icon('headphones')} תקשיב טוב</p>
            <h3>${esc(Q[3])}</h3>
            <div class="list tg-opts">${opts.map(j => `<button class="item ${TG.pick >= 0 && j === right ? 'good' : TG.pick === j ? 'bad' : ''}" data-tg-pick="${j}" ${TG.pick >= 0 ? 'disabled' : ''}><span class="item__main"><b>${esc(ST.v[Q[4]][j][1])}</b></span></button>`).join('')}</div>
            ${TG.pick >= 0 ? `<div class="tg-ok ${TG.pick === right ? 'good' : 'bad'}"><b>${TG.pick === right ? 'נכון!' : `לא בדיוק. הוא אמר: ${esc(TG.V[Q[4]][1])}`}</b>${Q[0] === 'p' ? `<p>שילמת ${esc(TG.V[Q[4]][1])}. בארנק נשאר ${tripMoney(TG.money, T.cur)}.</p>` : ''}</div>` : ''}
          </section>`;
      }
      return `${top}${intro}${speech}${body}
        ${TG.done ? `<button class="btn block accent" data-tg-next>${TG.q + 1 < ST.q.length ? 'הבא' : 'סיום התחנה'}</button>` : ''}
        <button class="btn line small block" data-tg-quit style="margin-top:10px">יציאה</button>`;
    }
    // דף של טיול אחד
    if (TG.k && TG.st < 0) {
      const T = TRIPS.find(x => x.k === TG.k), r = R[T.k] || { stars: [] };
      return head(esc(T.s), esc(T.t)) + `<button class="btn block accent" data-tg-all>${icon('play')} יוצאים לטיול: כל ${T.st.length} התחנות</button>
        <p class="note center">כ-${T.st.length * 2} דקות. אפשר גם לבחור תחנה אחת.</p>
        <div class="list" style="margin-top:14px">${T.st.map((s, i) => `<button class="item" data-tg-st="${i}"><span class="badge ${r.stars[i] ? 'done' : 'now'}">${i + 1}</span><span class="item__main"><b>${esc(s.t)}</b><small>${esc(s.who)}</small></span>${r.stars[i] ? starsHtml(r.stars[i]) : icon('back')}</button>`).join('')}</div>
        <button class="btn line small block" data-tg-list style="margin-top:14px">לכל הטיולים</button>`;
    }
    // רשימת הטיולים
    return head('מדברים באנגלית בתוך סיפור', 'טיולים באנגלית') + `
      <section class="card"><p>בכל טיול עוברים תחנות: שדה תעופה, מונית, מסעדה, חנות. הדמויות מדברות אליך, ואתה עונה בקול. בכל משחק המחירים, השעות והמספרים משתנים, אז צריך באמת להקשיב. טיול חדש נפתח כשמתקדמים בקורס.</p></section>
      <div class="list">${TRIPS.map(T => { const open = tripOpen(T), r = R[T.k] || { stars: [] }, got = r.stars.filter(Boolean).length; return `<button class="item tg-trip ${open ? '' : 'locked'}" data-tg-trip="${T.k}" ${open ? '' : 'disabled'}>
        <span class="badge ${got >= T.st.length ? 'done' : open ? 'now' : ''}">${open ? icon('flag') : icon('lock')}</span>
        <span class="item__main"><b>${esc(T.t)}</b><small>${open ? `${esc(T.s)}${got ? ` · ${got} מתוך ${T.st.length} תחנות` : ''}` : `נפתח בשבוע ${T.unit}`}</small></span>${open ? icon('back') : ''}</button>`; }).join('')}</div>`;
  }

  // ---------- משחק: זיכרון ----------
  // הופכים קלפים ומחפשים זוגות: מילה באנגלית והפירוש שלה. כל קלף באנגלית גם מושמע
  const MG = { level: 'easy', cards: [], open: [], found: new Set(), moves: 0, t0: 0, done: false, lock: false };
  function memPool(n) {
    const short = c => c.en.split(' ').length <= 4 && c.en.length <= 26 && c.he.length <= 26;
    const learned = shuffle(Object.values(CARDS).filter(c => S.cards[c.id] && S.cards[c.id].box > 0 && !c.mine && short(c)));
    let pick = learned.slice(0, n);
    if (pick.length < n) pick = pick.concat(shuffle(unitCards(curUnit()).map(id => CARDS[id]).filter(c => short(c) && !pick.includes(c))).slice(0, n - pick.length));
    if (pick.length < n) pick = pick.concat(shuffle(Object.values(CARDS).filter(c => c.unit === 1 && short(c) && !pick.includes(c))).slice(0, n - pick.length));
    // שני קלפים עם אותו תרגום יבלבלו
    const seen = new Set();
    return pick.filter(c => { const k = c.he; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  function memStart(level) {
    MG.level = level || MG.level;
    const n = MG.level === 'easy' ? 6 : 8;
    const pool = memPool(n);
    MG.cards = shuffle(pool.flatMap(c => [{ id: c.id, side: 'en', t: c.en }, { id: c.id, side: 'he', t: c.he }]));
    MG.open = []; MG.found = new Set(); MG.moves = 0; MG.t0 = Date.now(); MG.done = false; MG.lock = false;
    render();
  }
  function memFlip(i) {
    const c = MG.cards[i];
    if (MG.lock || MG.done || MG.found.has(c.id) || MG.open.includes(i)) return;
    MG.open.push(i);
    if (c.side === 'en') speak(c.t);
    memPaint();
    if (MG.open.length < 2) return;
    MG.moves++;
    const [a, b] = MG.open.map(j => MG.cards[j]);
    if (a.id === b.id) {
      MG.found.add(a.id); MG.open = [];
      beep(true);
      if (MG.found.size * 2 === MG.cards.length) memEnd();
      memPaint();
    } else {
      MG.lock = true;
      setTimeout(() => { MG.open = []; MG.lock = false; memPaint(); }, 1100);
    }
  }
  function memEnd() {
    MG.done = true;
    const sec = Math.round((Date.now() - MG.t0) / 1000);
    MG.sec = sec;
    S.memBest = S.memBest || {};
    const B = S.memBest[MG.level];
    MG.record = !B || MG.moves < B.moves || (MG.moves === B.moves && sec < B.sec);
    if (MG.record) S.memBest[MG.level] = { moves: MG.moves, sec, d: today() };
    logDay(Math.min(10 * 60, sec), MG.found.size);
    save();
    setTimeout(render, 700);
  }
  function memPaint() {
    app.querySelectorAll('[data-mem]').forEach(el => {
      const i = +el.dataset.mem, c = MG.cards[i];
      el.classList.toggle('up', MG.open.includes(i) || MG.found.has(c.id));
      el.classList.toggle('found', MG.found.has(c.id));
    });
    const m = app.querySelector('[data-mem-moves]'); if (m) m.textContent = MG.moves;
  }
  function viewMemory() {
    const head = `<header class="top"><div><small>מוצאים זוגות: אנגלית ועברית</small><h1>משחק הזיכרון</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const B = S.memBest || {};
    const best = k => B[k] ? `השיא שלך: ${B[k].moves} מהלכים` : 'עוד אין שיא';
    if (!MG.cards.length) return head + `<section class="card"><p>הקלפים הפוכים. הופכים שניים בכל פעם, ומחפשים ביטוי באנגלית ואת הפירוש שלו בעברית. כל קלף באנגלית גם מושמע, אז זה מתרגל גם שמיעה. המילים הן ממה שכבר למדת.</p></section>
      <div class="list">
        <button class="item" data-mem-go="easy"><span class="badge now">6</span><span class="item__main"><b>קל: 6 זוגות</b><small>${best('easy')}</small></span>${icon('back')}</button>
        <button class="item" data-mem-go="hard"><span class="badge now">8</span><span class="item__main"><b>רגיל: 8 זוגות</b><small>${best('hard')}</small></span>${icon('back')}</button>
      </div>`;
    if (MG.done) return head + `<section class="card tg-end"><div class="big-stars"><span class="stars">${'<i class="on">★</i>'.repeat(3)}</span></div>
        <h3>${MG.record ? 'שיא חדש!' : 'כל הכבוד!'} ${MG.moves} מהלכים, ${MG.sec} שניות.</h3>
        <p>${MG.record ? 'זה השיא שלך ברמה הזאת.' : `השיא שלך: ${B[MG.level].moves} מהלכים.`}</p></section>
      <h2 class="month-h">הזוגות שמצאת</h2>
      <div class="list">${[...MG.found].map(id => CARDS[id]).filter(Boolean).map(c => `<div class="item"><span class="item__main"><span class="en tg-en">${esc(c.en)}</span><small>${esc(c.he)}</small></span><button class="icon-btn" data-say="${esc(c.en)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
      <div class="row" style="margin-top:14px"><button class="btn small" data-mem-again>${icon('repeat')} עוד משחק</button><button class="btn ghost small" data-mem-menu>בחירת רמה</button></div>`;
    return head + `<div class="mem-top"><span>מהלכים: <b data-mem-moves>${MG.moves}</b></span><span>${best(MG.level)}</span></div>
      <div class="mem-grid ${MG.level}">${MG.cards.map((c, i) => `<button class="mem-card" data-mem="${i}" aria-label="קלף ${i + 1}"><span class="mem-back">?</span><span class="mem-face ${c.side}" ${c.side === 'en' ? 'dir="ltr"' : ''}>${esc(c.t)}</span></button>`).join('')}</div>
      <button class="btn line small block" data-mem-menu style="margin-top:14px">משחק חדש</button>`;
  }

  // ---------- התרגול של היום ----------
  // אחרי השיעורים: תרגול אחד של 5 דקות, כל יום משהו אחר. בתוך שבועיים עוברים על הכל.
  // [שם, מה עושים, אייקון]
  const DAILY = {
    flow: ['דיבור רציף', 'נושא אחד, מדברים בלי לעצור', 'clock'],
    stress: ['הטעמה ומנגינה', 'תרגיל קצר: איפה הכוח במילה', 'speaker'],
    trip: ['טיול באנגלית', 'תחנה אחת בטיול', 'flag'],
    talk: ['שיחה עם המורה', 'שיחה קצרה בקול', 'chat'],
    slang: ['יום סלנג', '5 ביטויים שאמריקאים אומרים כל הזמן', 'chat'],
    mistakes: ['המשפטים שטעיתי בהם', 'מתקנים את המשפטים שנתקעת בהם', 'repeat'],
    myday: ['היום שלי באנגלית', '3 שאלות על היום שלך', 'pen'],
    fast: ['אנגלית במהירות אמיתית', 'נושא אחד, ו"מה הוא אמר?"', 'headphones'],
    say: ['ההגייה שלי', 'המילים שהטלפון לא הבין', 'mic'],
    memory: ['משחק הזיכרון', 'משחק אחד', 'star'],
    sounds: ['צלילים קשים', 'צליל אחד שישראלים מתבלבלים בו', 'mic']
  };
  // לפי היום בשבוע (ראשון = 0). שבוע אחד כך, ושבוע אחד כך
  const DAILY_WEEKS = [
    ['flow', 'stress', 'trip', 'talk', 'slang', 'mistakes', 'myday'],
    ['flow', 'fast', 'trip', 'say', 'slang', 'memory', 'myday']
  ];
  const DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  function dailyKey(d = today()) {
    const dt = new Date(d + 'T12:00:00');
    const wk = Math.floor((Math.floor(dt.getTime() / 864e5) + 4) / 7);
    let k = DAILY_WEEKS[wk % 2][dt.getDay()];
    if (k === 'mistakes' && !missIds().length) k = 'sounds';
    if (k === 'say' && !hardSay().length) k = 'stress';
    return k;
  }
  const dailyDone = (d = today()) => !!(S.dailyDone && S.dailyDone[d]);
  function markDaily() {
    S.dailyDone = S.dailyDone || {};
    S.dailyDone[today()] = dailyKey();
    const old = addDays(today(), -60);
    for (const d of Object.keys(S.dailyDone)) if (d < old) delete S.dailyDone[d];
  }
  function dailyItem(ready) {
    const k = dailyKey(), D = DAILY[k];
    if (dailyDone()) return `<div class="item daily done"><span class="badge done">${icon('check')}</span>
        <span class="item__main"><b>התרגול של היום: ${esc(D[0])}</b><small>סיימת. כל הכבוד! מחר: ${esc(DAILY[dailyKey(addDays(today(), 1))][0])}.</small></span></div>`;
    if (!ready) return `<div class="item daily locked"><span class="badge">${icon('lock')}</span>
        <span class="item__main"><b>אחרי השיעורים: ${esc(D[0])}</b><small>נפתח כשתסיים את השיעורים של היום · 5 דקות</small></span></div>`;
    return `<a class="item daily" href="#/${k}"><span class="badge now">${icon(D[2])}</span>
        <span class="item__main"><b>התרגול של היום: ${esc(D[0])}</b><small>${esc(D[1])} · 5 דקות. לא חובה, ובלי עונש אם מדלגים.</small></span>${icon('back')}</a>`;
  }
  // מערכת השבוע: מה בכל יום, ומה כבר עשית
  function weekPlanHtml() {
    const t = today(), dow = new Date(t + 'T12:00:00').getDay();
    return `<div class="dplan">${[0, 1, 2, 3, 4, 5, 6].map(i => {
      const d = addDays(t, i - dow), k = dailyKey(d), done = dailyDone(d);
      return `<a class="dplan__d ${d === t ? 'now' : ''} ${done ? 'done' : ''}" href="#/${k}"><small>${DAY_NAMES[i]}</small><b>${esc(DAILY[k][0])}</b>${done ? icon('check') : ''}</a>`;
    }).join('')}</div>`;
  }

  // ---------- מסך: כל התרגולים ----------
  function viewMore() {
    const PI = planInfo(), FC = forecastInfo();
    return `<header class="top"><div><small>הכל כאן, מתי שבא לך</small><h1>כל התרגולים</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card"><h3>התרגול של כל יום</h3>
        <p>כל יום, אחרי השיעורים, מחכה לך תרגול אחד של 5 דקות. ככה בתוך שבועיים עוברים על הכל.</p>
        ${weekPlanHtml()}</section>
      <h2 class="month-h">משחקים</h2>
      <div class="more">
        <a href="#/trip"><span class="badge now">${icon('flag')}</span><b>טיולים באנגלית</b><small>${TRIPS.filter(tripOpen).length} מתוך ${TRIPS.length} טיולים פתוחים · מדברים עם הדמויות</small></a>
        <a href="#/memory"><span class="badge now">${icon('star')}</span><b>משחק הזיכרון</b><small>${S.memBest && (S.memBest.easy || S.memBest.hard) ? `השיא שלך: ${(S.memBest.easy || S.memBest.hard).moves} מהלכים` : 'מוצאים זוגות: אנגלית ועברית'}</small></a>
        <a href="#/slang"><span class="badge now">${icon('chat')}</span><b>סלנג</b><small>${Object.keys(S.slangSeen || {}).length ? `למדת ${Object.keys(S.slangSeen).length} מתוך ${SLANG.length} ביטויים` : 'ביטויים שאמריקאים אומרים כל הזמן'}</small></a>
      </div>
      <h2 class="month-h">עוד דרכים לתרגל</h2>
      <div class="more">
        <a href="#/plan" class="more-plan"><span class="badge now">${icon('flag')}</span><b>מצב אינטנסיבי</b><small>${PI && PI.left ? `${esc(PI.status[0])}${FC && FC.end ? ` · בקצב שלך: ${fmtMonth(FC.end)}` : ''}` : FC && FC.end ? `בקצב שלך תסיים ב${fmtMonth(FC.end)}. רוצה מהר יותר?` : 'קובעים תאריך יעד, ומסיימים מהר יותר'}</small></a>
        <a href="#/mistakes"><span class="badge now">${icon('repeat')}</span><b>המשפטים שטעיתי בהם</b><small>${missIds().length ? `${missIds().length === 1 ? 'משפט אחד' : `${missIds().length} משפטים`} לתקן` : 'כל טעות נשמרת כאן לתרגול'}</small></a>
        <a href="#/drive"><span class="badge now">${icon('headphones')}</span><b>האזנה בנסיעה</b><small>פודקאסט, שמע וחזור ושיחות ברמה שלך</small></a>
        <a href="#/talk"><span class="badge now">${icon('chat')}</span><b>שיחה עם מורה</b><small>משימה בקול, והמורה מתקן אותך</small></a>
        <a href="#/flow"><span class="badge now">${icon('clock')}</span><b>דיבור רציף</b><small>${(S.flow || []).length ? `בפעם האחרונה: ${flowWpm(S.flow[S.flow.length - 1].r.slice(-1)[0])} מילים בדקה` : 'מדברים בלי לעצור, ואז שוב מהר יותר'}</small></a>
        <a href="#/stress"><span class="badge now">${icon('speaker')}</span><b>הטעמה ומנגינה</b><small>איזה חלק במילה אומרים חזק</small></a>
        <a href="#/fast"><span class="badge now">${icon('headphones')}</span><b>אנגלית במהירות אמיתית</b><small>gonna, wanna, ואיך מילים מתחברות</small></a>
        <a href="#/mine"><span class="badge now">${icon('pen')}</span><b>המשפטים שלי</b><small>${(S.mine || []).length ? `${S.mine.length} משפטים מהחיים שלך` : 'משפטים שאתה אומר ביום-יום'}</small></a>
        <button data-swap><span class="badge now">${icon('repeat')}</span><b>תחליף מילה</b><small>בונים משפטים חדשים ממשפטים שאתה מכיר</small></button>
        <a href="#/myday"><span class="badge now">${icon('pen')}</span><b>היום שלי באנגלית</b><small>${S.myday && S.myday.date === today() && S.myday.sent ? 'סיפרת היום. כל הכבוד!' : '3 שאלות על היום שלך, והמורה מתקן'}</small></a>
        <a href="#/sounds"><span class="badge now">${icon('mic')}</span><b>צלילים קשים</b><small>צלילים שישראלים מתבלבלים בהם</small></a>
        <a href="#/say"><span class="badge now">${icon('speaker')}</span><b>ההגייה שלי</b><small>${hardSay().length ? `${hardSay().length} מילים לחזק` : firstTry().pct != null ? `הטלפון מבין אותך ב-${firstTry().pct}%` : 'מה הטלפון מבין, ומה לחזק'}</small></a>
        <a href="#/report"><span class="badge now">${icon('star')}</span><b>הסיכום השבועי</b><small>כמה תרגלת ומה כדאי לחזק. אפשר לשלוח בוואטסאפ.</small></a>
      </div>`;
  }

  // ---------- מסך: סלנג ----------
  // 5 ביטויים בכל פעם: שומעים, מנחשים מה זה אומר באמת, ורואים מה זה אומר מילה במילה
  const SLANG = window.SLANG || [];
  const SL = { list: null, i: 0, pick: -1, ok: 0, t0: 0, said: -1, saved: new Set() };
  function slangStart() {
    const seen = S.slangSeen || {};
    const fresh = shuffle(SLANG.filter(x => !seen[x[0]]));
    const old = shuffle(SLANG.filter(x => seen[x[0]])).sort((a, b) => (seen[a[0]] < seen[b[0]] ? -1 : 1));
    SL.list = [...fresh, ...old].slice(0, 5).map(x => {
      const wrong = shuffle(SLANG.filter(y => y !== x)).slice(0, 3).map(y => y[2]);
      return { x, opts: shuffle([x[2], ...wrong]) };
    });
    SL.i = 0; SL.pick = -1; SL.ok = 0; SL.t0 = Date.now(); SL.said = -1; SL.saved = new Set();
    render();
  }
  function viewSlang() {
    const head = `<header class="top"><div><small>מה אמריקאים באמת אומרים</small><h1>סלנג</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>`;
    const seen = S.slangSeen || {};
    if (SL.list && SL.i < SL.list.length) {
      const q = SL.list[SL.i], [en, lit, real, ex, exHe] = q.x;
      return head + `<div class="tg-top"><span>ביטוי ${SL.i + 1} מתוך ${SL.list.length}</span></div>
        <div class="bar tg-bar"><i style="width:${Math.round(SL.i / SL.list.length * 100)}%"></i></div>
        <section class="card sl-card">
          <button class="tg-line en" data-sl-play>${esc(en)} ${icon('speaker')}</button>
          <h3>מה זה אומר באמת?</h3>
          <div class="list tg-opts">${q.opts.map((o, j) => `<button class="item ${SL.pick >= 0 && o === real ? 'good' : SL.pick === j ? 'bad' : ''}" data-sl-pick="${j}" ${SL.pick >= 0 ? 'disabled' : ''}><span class="item__main"><b>${esc(o)}</b></span></button>`).join('')}</div>
          ${SL.pick >= 0 ? `<div class="tg-ok ${q.opts[SL.pick] === real ? 'good' : 'bad'}">
              <b>${q.opts[SL.pick] === real ? 'נכון!' : `לא בדיוק. זה אומר: ${esc(real)}`}</b>
              <p>מילה במילה: "${esc(lit)}". אבל אמריקאים מתכוונים: <b>${esc(real)}</b>.</p>
            </div>
            <div class="item sl-ex"><span class="item__main"><span class="en tg-en">${esc(ex)}</span><small>${esc(exHe)}</small></span><button class="icon-btn" data-say="${esc(ex)}" aria-label="השמע">${icon('speaker')}</button></div>
            <button class="btn ghost small block" data-sl-save ${SL.saved.has(en) || (S.mine || []).some(m => m.en.toLowerCase() === ex.toLowerCase()) ? 'disabled' : ''}>${icon('check')} ${SL.saved.has(en) ? 'נשמר' : 'שמור למשפטים שלי'}</button>` : ''}
        </section>
        ${SL.pick >= 0 ? `<button class="btn block accent" data-sl-next>${SL.i + 1 < SL.list.length ? 'הבא' : 'סיום'}</button>` : ''}
        <button class="btn line small block" data-sl-quit style="margin-top:10px">יציאה</button>`;
    }
    if (SL.list) {
      return head + `<section class="card tg-end"><div class="big-stars"><span class="stars">${[1, 2, 3].map(i => `<i class="${SL.ok >= [2, 4, 5][i - 1] ? 'on' : ''}">★</i>`).join('')}</span></div>
          <h3>ניחשת נכון ${SL.ok} מתוך ${SL.list.length}.</h3>
          <p>נסה להשתמש באחד הביטויים היום, אפילו רק לעצמך.</p></section>
        <div class="list">${SL.list.map(({ x }) => `<div class="item"><span class="item__main"><span class="en tg-en">${esc(x[0])}</span><small>${esc(x[2])}</small></span><button class="icon-btn" data-say="${esc(x[3])}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>
        <div class="row" style="margin-top:14px"><button class="btn small" data-sl-start>${icon('repeat')} עוד 5</button><button class="btn ghost small" data-sl-quit>לכל הביטויים</button></div>`;
    }
    const known = SLANG.filter(x => seen[x[0]]);
    return head + `<section class="card"><p>ביטויים שאמריקאים אומרים כל הזמן, בעבודה, ברחוב ובסדרות. מילה במילה הם נשמעים מוזר, אבל כל אחד אומר משהו אחר לגמרי. בכל פעם: 5 ביטויים, ומנחשים מה הם אומרים באמת.</p>
        <button class="btn block accent" data-sl-start style="margin-top:12px">${icon('play')} 5 ביטויים</button></section>
      ${known.length ? `<h2 class="month-h">ביטויים שלמדת (${known.length} מתוך ${SLANG.length})</h2>
      <div class="list">${known.map(x => `<div class="item"><span class="item__main"><span class="en tg-en">${esc(x[0])}</span><small>${esc(x[2])}</small></span><button class="icon-btn" data-say="${esc(x[3])}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div>` : ''}`;
  }

  // ---------- מסך: בדיקת הקראה ----------
  // משמיעים אותם משפטים ב-4 דרכים, המשתמש אומר איפה נשמע נקי, ורושמים מה הטלפון עשה
  const TT_ORDER = ['A', 'B', 'C', 'D'];
  const TT_PREF = ['A', 'C', 'B', 'D'];
  const TT_LINES = [['אני עובד כל יום.', 'I work every day.'], ['זה קרוב לעיר.', "It's close to the city."], ['השעה כמעט שמונה.', "It's almost eight."]];
  const TT = { stage: 'idle', round: 0, ans: {}, log: [], n: 0, tok: 0, best: null };
  function ttSay(text, he, M, tok) {
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(text);
      if (he) { if (heVoice && M.voice) u.voice = heVoice; u.lang = 'he-IL'; u.rate = M.rate ? 1.05 : 1; }
      else { const v = mainVoice(); if (v && M.voice) u.voice = v; u.lang = (v && v.lang) || 'en-US'; u.rate = M.rate ? 0.92 : 1; }
      const n = ++TT.n, r = TT.round + 1, t0 = performance.now();
      const L = x => TT.log.push(`${r}.${n} +${Math.round(performance.now() - t0)} ${x}`);
      let starts = 0, lastChar = -1, done = false, began = false, idle = 0, waited = 0, was = false;
      const fin = () => { if (done) return; done = true; clearInterval(iv); res(); };
      u.onstart = () => { starts++; began = true; L(starts > 1 ? 'start שוב!' : 'start'); };
      u.onend = () => L('end');
      u.onerror = e => L('error ' + (e && e.error));
      u.onpause = () => L('pause');
      u.onresume = () => L('resume');
      u.onboundary = e => { if (e.charIndex < lastChar) L(`חזר אחורה ${lastChar}>${e.charIndex}`); lastChar = e.charIndex; };
      const iv = setInterval(() => {
        const b = speechSynthesis.speaking || speechSynthesis.pending;
        if (b !== was) { L(b ? 'מדבר' : 'שקט'); was = b; }
        if (tok !== TT.tok) return fin();
        if (b) { began = true; idle = 0; return; }
        if (began) { if (++idle >= 3) fin(); } else if (++waited > 60) fin();
      }, 100);
      setTimeout(() => {
        if (tok !== TT.tok) return fin();
        L(`speak ${he ? 'he' : 'en'} ${u.voice ? u.voice.name : '-'} r${u.rate}`);
        window.__utt = u;
        speechSynthesis.speak(u);
      }, (ANDROID ? 150 : 0) + M.gap);
    });
  }
  async function ttPlay() {
    const tok = ++TT.tok;
    TT.stage = 'play'; render();
    ttsStop(); await wait(600);
    const M = TTS_MODES[TT_ORDER[TT.round]];
    TT.log.push(`--- דרך ${TT.round + 1}: ${TT_ORDER[TT.round]}`);
    for (const [he, en] of TT_LINES) {
      if (tok !== TT.tok) return;
      await ttSay(he, true, M, tok); await wait(500);
      if (tok !== TT.tok) return;
      await ttSay(en, false, M, tok); await wait(800);
    }
    if (tok !== TT.tok) return;
    TT.stage = 'ask';
    if (route().name === 'ttstest') render();
  }
  function ttStop() { TT.tok++; if (TTS) ttsStop(); if (TT.stage === 'play') TT.stage = 'idle'; }
  function ttReport() {
    const all = TTS ? speechSynthesis.getVoices() : [];
    const vn = v => v ? `${v.name} (${v.lang}${v.localService ? ', local' : ''})` : '-';
    return [`Speak Up גרסה ${APP_V} · בדיקת הקראה`, navigator.userAgent,
      `קולות: ${all.length} · אנגלית: ${vn(mainVoice())} · עברית: ${vn(heVoice)}`,
      `קולות en/he: ${all.filter(v => /^(en|he|iw)/i.test(v.lang)).slice(0, 40).map(v => `${v.name}|${v.lang}${v.localService ? '|L' : ''}`).join(', ')}`,
      `תוצאות: ${TT_ORDER.map((k, i) => `${k}=${TT.ans[i] || '?'}`).join(' ')} · נבחר: ${S.settings.ttsMode || 'A'}`,
      ...TT.log.slice(-150), '--- מהפודקאסט', ...PLOG.slice(-350)].join('\n');
  }
  function viewTtsTest() {
    const k = TT_ORDER[TT.round];
    let body;
    if (!TTS) body = `<section class="card"><p>הדפדפן הזה לא יודע להקריא. פתח את האפליקציה ב-Chrome.</p></section>`;
    else if (TT.stage === 'play') body = `<section class="card tt"><p class="ask">דרך ${TT.round + 1} מתוך 4</p><h3>${TTS_MODES[k].label}</h3><p>מקשיבים עכשיו ל-3 משפטים, בעברית ובאנגלית. שים לב אם יש משפט שמתחיל, נקטע, ומתחיל שוב מההתחלה.</p><button class="link-btn" data-tt-stop>עצור</button></section>`;
    else if (TT.stage === 'ask') body = `<section class="card tt"><p class="ask">דרך ${TT.round + 1} מתוך 4 · ${TTS_MODES[k].label}</p><h3>שמעת חצי משפט, ואז אותו משפט מההתחלה?</h3>
        <div class="tt__btns"><button class="btn" data-tt-ans="bad">כן, היו חצאי משפטים</button><button class="btn ghost" data-tt-ans="ok">לא, היה נקי</button><button class="link-btn" data-tt-again>תשמיע את זה שוב</button></div></section>`;
    else if (TT.stage === 'done') {
      const B = TT.best;
      body = `<section class="card tt"><h3>${!B ? 'בכל הדרכים היו חצאי משפטים' : B === 'A' ? 'הדרך הרגילה נשמעה נקייה' : `מצאתי דרך שעובדת: ${TTS_MODES[B].label}`}</h3>
        <p>${!B ? 'תעתיק את התוצאות, ותדביק אותן בצ\'אט עם Claude. ככה אראה בדיוק מה הטלפון עושה, ואמצא פתרון.' : B === 'A' ? 'אם בפודקאסט עדיין יש חצאי משפטים, תעתיק את התוצאות ותדביק אותן בצ\'אט עם Claude.' : 'מעכשיו האפליקציה מקריאה בדרך הזו, בשיעורים ובפודקאסט. תנסה את הפודקאסט, ותספר אם זה נקי.'}</p>
        <ul class="tt__res">${TT_ORDER.map((m, i) => `<li><span>${TTS_MODES[m].label}</span><b class="${TT.ans[i] === 'ok' ? 'good' : 'bad'}">${TT.ans[i] === 'ok' ? 'נקי' : 'חצאי משפטים'}</b></li>`).join('')}</ul>
        <div class="row" style="margin-top:14px"><button class="btn" data-tt-copy>העתק את התוצאות</button><button class="btn ghost" data-tt-start>בדוק שוב</button></div>
        <textarea class="tt__log" data-tt-log readonly hidden dir="ltr"></textarea></section>`;
    } else body = `<section class="card"><p>הבדיקה משמיעה 3 משפטים קצרים, ב-4 דרכים שונות. אחרי כל דרך תגיד אם שמעת חצאי משפטים. זה לוקח בערך 2 דקות.</p>
        <p class="note">תבדוק כמו באוטו: אם באוטו הטלפון מחובר בבלוטות', תתחבר לבלוטות' גם עכשיו.</p>
        <button class="btn block" data-tt-start style="margin-top:14px">${icon('play')} מתחילים</button>
        ${PLOG.length ? `<p class="note">${PLOG.some(l => l.includes('סימון')) ? `סימנת בפודקאסט ${PLOG.filter(l => l.includes('סימון')).length} פעמים חצי משפט.` : 'יש דוח מהפודקאסט האחרון.'} לוחצים, ומדביקים בצ'אט עם Claude.</p><button class="btn ghost block" data-tt-copy>העתק את הדוח מהפודקאסט</button><textarea class="tt__log" data-tt-log readonly hidden dir="ltr"></textarea>` : ''}
        ${S.settings.ttsMode && S.settings.ttsMode !== 'A' ? `<p class="note">עכשיו האפליקציה מקריאה ${TTS_MODES[S.settings.ttsMode].label}. <button class="link-btn" data-tt-reset>חזרה לדרך הרגילה</button></p>` : ''}</section>`;
    return `<header class="top"><div><small>כשמשפטים נחתכים באמצע</small><h1>בדיקת הקראה</h1></div><a class="back" href="#/settings" aria-label="חזרה">${icon('back')}</a></header>${body}`;
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  }

  // ---------- מסך: המשפטים שלי ----------
  const MINE_IDEAS = ['אני אגיע בעוד חצי שעה', 'צריך להחליף את המפסק', 'כמה זה עולה?', 'אני חשמלאי כבר הרבה שנים', 'יש לי שלושה ילדים', 'אפשר לשלם בהעברה בנקאית?', 'אני אחזור אליך מחר', 'מה שלום המשפחה?'];
  const MD = { he: '', en: '' };
  async function translateHe(text) {
    // תרגום חינמי של Google. נשלח רק המשפט שכתבת, בלי שום פרט נוסף.
    const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=iw&tl=en&dt=t', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body: 'q=' + encodeURIComponent(text)
    });
    if (!r.ok) throw new Error('translate');
    const j = await r.json();
    return j[0].map(x => x[0]).join('').trim();
  }
  function viewMistakes() {
    const ids = missIds(), fixed = S.missFixed || 0;
    const ago = d => { const n = dayDiff(d, today()); return n <= 0 ? 'היום' : n === 1 ? 'אתמול' : `לפני ${n} ימים`; };
    return `
      <header class="top"><div><small>כל טעות היא משפט שכמעט יושב</small><h1>המשפטים שטעיתי בהם</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card">
        <p>כל משפט שטעית בו, בשיעור, בחזרה או בנסיעה, נשמר כאן. גם משפט שהצלחת רק עם רמז. אחרי שתגיד אותו נכון לבד פעמיים, בימים שונים, הוא יוצא מהרשימה.</p>
        ${fixed ? `<p class="miss-fixed">${icon('check')} עד היום תיקנת ${fixed === 1 ? 'משפט אחד' : `${fixed} משפטים`}.</p>` : ''}
      </section>
      ${ids.length ? `
        <button class="btn block accent" data-miss-drill style="margin:6px 0 14px">${icon('mic')} לתרגל עכשיו (${Math.min(12, ids.length)})</button>
        <div class="list">${ids.map(id => { const c = CARDS[id], m = S.miss[id]; return `<div class="item miss-item"><span class="item__main"><span class="en">${esc(c.en)}</span><small>${esc(c.he)}</small><small class="miss-meta">${MISS_SRC[m.src] || ''} · ${ago(m.at)}${m.n > 1 ? ` · ${m.n} פעמים` : ''}${m.fix ? ' · <b>נכון פעם אחת, עוד פעם ויוצא</b>' : ''}</small></span>
          <button class="icon-btn" data-say="${esc(c.en)}" aria-label="השמע">${icon('speaker')}</button></div>`; }).join('')}</div>
        <p class="note">בנסיעה, בקטע "תורך לדבר", המשפטים האלה נכנסים ראשונים.</p>`
        : `<div class="empty"><b>${fixed ? 'אין כרגע משפטים לתקן' : 'עוד אין כאן משפטים'}</b>${fixed ? 'תיקנת את כל מה שטעית בו. כל הכבוד!' : 'כשתטעה במשפט, בשיעור, בחזרה או בנסיעה, הוא יופיע כאן לתרגול.'}</div>`}`;
  }
  function viewMine() {
    const mine = S.mine || [];
    return `
      <header class="top"><div><small>משפטים מהחיים שלך</small><h1>המשפטים שלי</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card">
        <h3>משפט חדש</h3>
        <p>כתוב בעברית משהו שאתה אומר הרבה, בבית או בעבודה. אני אתרגם, והמשפט ייכנס לחזרות ולנסיעה כמו כל ביטוי.</p>
        <label class="field" style="margin-top:14px"><span>בעברית</span><textarea data-mine-he rows="2" placeholder="למשל: אני אגיע בעוד חצי שעה">${esc(MD.he)}</textarea></label>
        <button class="btn ghost small" data-mine-tr>${icon('repeat')} תרגם לאנגלית</button>
        <label class="field" style="margin-top:14px"><span>באנגלית</span><input data-mine-en dir="ltr" class="en-input" value="${esc(MD.en)}" placeholder="אפשר גם לכתוב או לתקן בעצמך"></label>
        <div class="row mine-row"><button class="icon-btn" data-mine-play aria-label="השמע">${icon('speaker')}</button><button class="btn" data-mine-save>${icon('check')} שמור את המשפט</button></div>
        <p class="note">התרגום נעשה ב-Google Translate. כדאי להקשיב לו, ואם משהו נשמע מוזר, לשאול את המורה בשיחה החופשית.</p>
      </section>
      <h2 class="month-h">רעיונות</h2>
      <div class="chips wrap">${MINE_IDEAS.map(t => `<button class="chip" data-idea="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      ${mine.length ? `
        <button class="btn block accent" data-mine-practice style="margin:6px 0 14px">${icon('play')} לתרגל את המשפטים שלי</button>
        <div class="list">${mine.slice().reverse().map(m => `<div class="item"><span class="dot ${cardState(m.id)}"></span><span class="item__main"><span class="en">${esc(m.en)}</span><small>${esc(m.he)}</small></span>
          <button class="icon-btn" data-say="${esc(m.en)}" aria-label="השמע">${icon('speaker')}</button><button class="icon-btn" data-mine-del="${m.id}" aria-label="מחק">${icon('trash')}</button></div>`).join('')}</div>`
        : '<div class="empty"><b>עוד אין כאן משפטים</b>תתחיל ממשפט אחד שאתה אומר כל יום. משפט אישי נזכר הרבה יותר טוב ממשפט מהספר.</div>'}`;
  }

  // ---------- מסך: היום שלי באנגלית ----------
  // 3 שאלות על היום שלך. עונים בקול או בכתב, והמורה ב-Claude מתקן
  const MYQ = [
    ['What did you do today?', 'מה עשית היום?', ['Today I worked a lot.', 'I fixed a big panel.', 'I went to the store.']],
    ['Where were you today?', 'איפה היית היום?', ['I was at home.', 'I was at work.', 'I was in Tel Aviv.']],
    ['What did you eat today?', 'מה אכלת היום?', ['I ate eggs for breakfast.', 'For lunch I ate a sandwich.', 'I drank a lot of coffee.']],
    ['Who did you talk to today?', 'עם מי דיברת היום?', ['I talked to my wife.', 'I talked to a client.', 'I called my mother.']],
    ['What time did you wake up today?', 'באיזו שעה קמת היום?', ['I woke up at six.', 'I woke up early.', 'I woke up late today.']],
    ['How do you feel now?', 'איך אתה מרגיש עכשיו?', ["I'm tired.", 'I feel great.', "I'm a little hungry."]],
    ['What was the best part of your day?', 'מה היה הכי טוב היום?', ['The best part was dinner with my family.', 'I finished a big job.', 'I had a good coffee.']],
    ['What are you going to do tomorrow?', 'מה אתה הולך לעשות מחר?', ["Tomorrow I'm going to work.", "I'm going to rest.", "I'm going to see my friends."]],
    ['Did you drive a lot today?', 'נסעת הרבה היום?', ['Yes, I drove a lot.', 'No, not today.', 'I drove to Haifa and back.']]
  ];
  // כל יום 3 שאלות אחרות. הראשונה תמיד: מה עשית היום
  function mydayQs() {
    const n = dayDiff('2026-01-01', today());
    const rest = MYQ.slice(1);
    const a = rest[n % rest.length], b = rest[(n + 3) % rest.length];
    return [MYQ[0], a, b === a ? rest[(n + 4) % rest.length] : b];
  }
  function myday() {
    if (!S.myday || S.myday.date !== today()) S.myday = { date: today(), a: ['', '', ''], sent: false };
    return S.myday;
  }
  const MYD = { t0: 0, hint: -1 };
  function viewMyday() {
    const M = myday(), Q = mydayQs();
    return `
      <header class="top"><div><small>3 שאלות על היום שלך</small><h1>היום שלי באנגלית</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card"><p>ענה באנגלית על 3 שאלות קצרות. אפשר לדבר או לכתוב, ולא צריך להיות מושלם. בסוף המורה ב-Claude מתקן אותך, ואת המשפטים הנכונים שומרים ב"המשפטים שלי".</p></section>
      ${Q.map(([en, he, ex], i) => `<section class="card myq">
        <p class="ask">שאלה ${i + 1}</p>
        <button class="en myq__q" data-say="${esc(en)}">${esc(en)}</button>
        <h3>${esc(he)}</h3>
        <div class="myq__row">
          ${SR ? `<button class="icon-btn myq__mic" data-my-mic="${i}" aria-label="ענה בקול">${icon('mic')}</button>` : ''}
          <textarea data-my-a="${i}" dir="ltr" rows="2" class="en-input" placeholder="Today I...">${esc(M.a[i])}</textarea>
        </div>
        <p class="heard" data-my-heard="${i}"></p>
        <div class="row myq__btns">
          <button class="btn ghost small" data-my-hint="${i}">${icon('slow')} דוגמאות</button>
          <button class="btn ghost small" data-my-save="${i}" ${M.a[i].trim() ? '' : 'disabled'}>${icon('check')} שמור לתרגול</button>
        </div>
        ${MYD.hint === i ? `<div class="myq__ex">${ex.map(x => `<button class="chip" data-say="${esc(x)}"><bdi class="en">${esc(x)}</bdi></button>`).join('')}<small>אפשר להתחיל ככה, ולהמשיך במילים שלך.</small></div>` : ''}
      </section>`).join('')}
      <button class="btn block" data-my-send>${icon('chat')} תקן לי עם המורה</button>
      <p class="note">ההנחיה עם התשובות שלך מועתקת, ונפתח Claude. מדביקים שם ושולחים. אחר כך מעתיקים את המשפט המתוקן לתיבה, ולוחצים "שמור לתרגול". הוא נשמר ב"המשפטים שלי".</p>
      ${M.sent ? '<p class="talk-count">כל הכבוד! היום כבר סיפרת על היום שלך באנגלית.</p>' : ''}`;
  }
  function mydayPrompt() {
    const M = myday(), Q = mydayQs();
    const un = curUnit();
    return [
      `אני לומד אנגלית מדוברת. אני מתחיל, בשבוע ${un} מתוך ${COURSE.length} בקורס שלי.`,
      'עניתי באנגלית על 3 שאלות על היום שלי. תתקן אותי בבקשה:',
      '',
      ...Q.flatMap(([en], i) => [`${i + 1}. ${en}`, `התשובה שלי: ${M.a[i].trim() || '(לא עניתי)'}`, '']),
      'לכל תשובה: כתוב את המשפט הנכון באנגלית, ותסביר בעברית פשוטה ובקצרה מה תיקנת ולמה. אם הכל נכון, תגיד לי.',
      'בסוף תן לי עוד משפט אחד שאני יכול להגיד על היום שלי, ברמה שלי, עם תרגום לעברית.'
    ].join('\n');
  }
  async function translateTo(text, sl, tl) {
    const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t`, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }, body: 'q=' + encodeURIComponent(text)
    });
    if (!r.ok) throw new Error('translate');
    const j = await r.json();
    return j[0].map(x => x[0]).join('').trim();
  }

  // ---------- מסך: צלילים שקשים לישראלים ----------
  function viewSounds() {
    const res = S.sounds || {};
    return `
      <header class="top"><div><small>${SOUNDS.length} צלילים · כ-5 דקות לכל אחד</small><h1>צלילים קשים</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card">
        <h3>למה זה חשוב</h3>
        <p>בגלל הצלילים האלה דוברי אנגלית לא תמיד מבינים ישראלים, גם כשהמשפט נכון. בכל תרגול מקשיבים להסבר, מנחשים איזו מילה שמעת, ואומרים משפטים בקול.</p>
      </section>
      <div class="list">${SOUNDS.map((x, i) => `<button class="item" data-sound="${x.key}">
        <span class="badge ${res[x.key] >= 75 ? 'done' : ''}">${res[x.key] != null ? `${res[x.key]}%` : i + 1}</span>
        <span class="item__main"><b>${esc(x.title)}</b><small><bdi class="en">${esc(x.sample)}</bdi></small></span>
        ${icon('back')}</button>`).join('')}</div>
      <section class="tip" style="margin-top:14px"><h3>טיפ</h3><p>חזור על כל צליל כמה פעמים בשבוע, עד שזה יוצא לבד. אפשר גם להקליט את עצמך בטלפון ולהשוות להקראה.</p></section>`;
  }

  // ---------- מסך: מצב אינטנסיבי ----------
  const PL = { target: null };
  const GOALS = [15, 20, 30, 45, 60];
  function viewPlan() {
    const PI = planInfo();
    const total = LESSONS.length, dc = doneCount();
    const t = PL.target || (PI && PI.target) || addDays(today(), 137);
    const days = Math.max(1, dayDiff(today(), t) + 1);
    const rate = rateFor(t);
    const perWeek = Math.round(rate * 7);
    const mins = Math.max(15, Math.round(rate * 15 / 5) * 5);
    const daily = rate <= 1 ? 'שיעור אחד' : rate <= 1.5 ? 'שיעור או שניים' : rate <= 2 ? 'שני שיעורים' : rate <= 2.5 ? 'שניים או שלושה שיעורים' : `${Math.ceil(rate)} שיעורים`;
    const presets = [['3 חודשים', 91], ['4 חודשים וחצי', 137], ['6 חודשים', 183], ['8 חודשים', 244]];
    return `
      <header class="top"><div><small>תאריך יעד ותוכנית יומית</small><h1>מצב אינטנסיבי</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      ${PI ? `<section class="hero"><span class="eyebrow">התוכנית שלך · יעד: ${fmtDate(PI.target)}</span>
        <h2>${esc(PI.status[0])}</h2>
        <p>${esc(PI.status[1])} ${PI.left ? `נשארו ${lessonsWord(PI.left)}${PI.daysLeft > 0 ? ` ו-${PI.daysLeft} ימים` : ''}.` : ''}</p>
        <div class="bar"><i style="width:${Math.round(dc / total * 100)}%"></i></div></section>` : `<section class="card">
        <h3>מסיימים מהר יותר</h3>
        <p>בוחרים עד מתי לסיים את כל הקורס, והאפליקציה מחשבת כמה שיעורים ביום צריך. כל יום היא מראה אם אתה בקצב, מאחור או לפני הלוח.</p></section>`}
      ${forecastHtml()}
      ${(() => { const M = memInfo(); return M.learned ? `<section class="card mem">
        <h3>הזיכרון שלך</h3>
        <div class="plan-calc">
          <div class="${M.keep < MEM_KEEP ? 'low' : ''}"><b>${M.keep}%</b><span>זוכר ממה שלמדת</span></div>
          <div><b>${M.sayPct}%</b><span>יודע להגיד</span></div>
          <div class="${M.due >= MEM_DUE ? 'low' : ''}"><b>${M.due}</b><span>חזרות מחכות</span></div>
        </div>
        <p>התוכנית בודקת את זה כל יום. אם אתה זוכר פחות מ-${MEM_KEEP}% ממה שלמדת, או שמחכות ${MEM_DUE} חזרות או יותר, היא מבקשת קודם חזרה, ומורידה את המכסה של היום לשיעור אחד. כשהזיכרון חוזר, חוזרים לקצב הרגיל.</p>
        ${M.brake ? `<button class="btn block" data-go="review" style="margin-top:12px">${icon('repeat')} חזרה של היום (${Math.min(20, M.due)})</button>` : ''}
      </section>` : ''; })()}
      <section class="card">
        <h3>${PI ? 'לשנות את תאריך היעד' : 'עד מתי לסיים?'}</h3>
        <p>הקורס כולל ${COURSE.length} שבועות: שלב 1 (יסודות של יום-יום) ושלב 2 (רמה בינונית). סך הכל ${total} שיעורים, ועשית ${dc}.</p>
        <div class="chips wrap" style="margin-top:12px">${presets.map(([l, n]) => `<button class="chip ${t === addDays(today(), n) ? 'on' : ''}" data-plan-days="${n}">${l}</button>`).join('')}</div>
        <label class="field"><span>תאריך יעד</span><input type="date" data-plan-date min="${addDays(today(), 14)}" value="${t}"></label>
        <div class="plan-calc">
          <div><b>${days}</b><span>ימים</span></div>
          <div><b>${perWeek}</b><span>שיעורים בשבוע</span></div>
          <div><b>${mins}</b><span>דקות ביום</span></div>
        </div>
        ${rate > 4 ? '<p class="warn">זה הרבה. מעל 4 שיעורים ביום הראש לא מספיק לקלוט. כדאי לבחור תאריך רחוק יותר.</p>' : rate > 2.5 ? '<p class="warn soft">קצב מאתגר. כדאי לפצל: שיעור בבוקר, שיעור בצהריים ושיעור בערב.</p>' : ''}
        <button class="btn block" data-plan-save style="margin-top:16px">${icon('flag')} ${PI ? 'עדכן את התוכנית' : 'קבע את התוכנית'}</button>
        ${PI ? '<button class="link-btn" data-plan-cancel style="width:100%;margin-top:8px">לבטל את התוכנית ולחזור לשיעור אחד ביום</button>' : ''}
      </section>
      <section class="tip">
        <h3>היום שלך בתוכנית</h3>
        <p><b>כ-${mins} דקות באפליקציה:</b> ${daily} ביום. אפשר לפצל לבוקר ולערב.</p>
        <p><b>בכל נסיעה:</b> פודקאסט או "שמע וחזור". זה זמן שממילא אתה ברכב.</p>
        <p><b>שיחה עם המורה:</b> 15 דקות, 3 פעמים בשבוע. מהחודש השלישי, כל יום.</p>
        <p><b>דיבור רציף:</b> 3 דקות, פעמיים בשבוע. כשמגיע הזמן, הוא מופיע לך במסך הבית.</p>
        <p><b>בעבודה:</b> לתאר לעצמך בשקט באנגלית מה אתה עושה. דקה פה, דקה שם.</p>
      </section>`;
  }

  // ---------- מסך: סיכום שבועי ----------
  // הקצב בדיבור הרציף: ממוצע של הסיבוב האחרון בכל תרגול
  function flowStats(days) {
    const F = (S.flow || []).filter(f => days.includes(f.d));
    const avg = k => F.length ? Math.round(F.reduce((a, f) => a + flowWpm(k === 'first' ? f.r[0] : f.r[f.r.length - 1]), 0) / F.length) : 0;
    return { n: F.length, wpm: avg('last'), first: avg('first') };
  }
  function flowCard(w, prev) {
    const f = w.flow, pf = prev.flow;
    const weeks = Array.from({ length: 6 }, (_, i) => flowStats(Array.from({ length: 7 }, (_, j) => addDays(today(), -j - (5 - i) * 7))));
    const max = Math.max(1, ...weeks.map(x => x.wpm));
    const any = weeks.some(x => x.n);
    return `<section class="card flow-card">
      <h3>הקצב שלך בדיבור</h3>
      ${f.n ? `<p><b class="big">${f.wpm}</b> מילים בדקה בממוצע, ב${f.n === 1 ? 'תרגול אחד' : `-${f.n} תרגולים`} של דיבור רציף השבוע.${pf.n && pf.wpm ? ` ${f.wpm >= pf.wpm ? `<span class="up">${f.wpm - pf.wpm} יותר</span> מהשבוע שעבר.` : `${pf.wpm - f.wpm} פחות מהשבוע שעבר. זה קורה, העיקר להמשיך.`}` : ''}</p>`
        : `<p>השבוע עוד לא תרגלת דיבור רציף. 3 דקות, פעמיים בשבוע, וכאן תראה אם אתה מדבר יותר שוטף משבוע לשבוע.</p>`}
      ${any ? `<div class="week flow-weeks">${weeks.map((x, i) => `<div class="${i === 5 ? 'today' : ''}"><small>${x.n ? x.wpm : ''}</small><i class="${x.n ? 'hit' : ''}" style="height:${x.n ? Math.max(8, Math.round(x.wpm / max * 100)) : 4}%"></i>${i === 5 ? 'השבוע' : new Date(addDays(today(), -6 - (5 - i) * 7) + 'T12:00:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' })}</div>`).join('')}</div>` : ''}
      <a class="btn ghost small" href="#/flow" style="margin-top:12px">${icon('clock')} לדיבור רציף</a>
    </section>`;
  }
  function weekStats(offset = 0) {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today(), -i - offset * 7));
    const inWeek = d => days.includes(d);
    const sum = k => days.reduce((a, d) => a + ((S.days[d] || {})[k] || 0), 0);
    const doneL = LESSONS.filter(L => inWeek(S.done[L.id]));
    return {
      days,
      min: Math.round(sum('sec') / 60),
      listen: Math.round(sum('listen') / 60),
      talk: sum('talk'),
      active: days.filter(d => (S.days[d] || {}).sessions || ((S.days[d] || {}).listen || 0) >= 180).length,
      lessons: doneL.length,
      flow: flowStats(days),
      newItems: doneL.reduce((a, L) => a + (L.cards && L.kind !== 'week' ? L.cards.length : 0), 0)
    };
  }
  function reportText() {
    const w = weekStats(0), L = nextLesson();
    const goal = S.settings.goal * 7;
    return [
      'Speak Up · הסיכום השבועי שלי',
      `${w.min} דקות תרגול (היעד: ${goal})`,
      `${w.active} מתוך 7 ימים · ${w.lessons} שיעורים`,
      `${w.newItems} ביטויים ומילים חדשים`,
      w.listen ? `${w.listen} דקות האזנה בנסיעה` : '',
      w.talk ? `${w.talk} שיחות עם המורה` : '',
      w.flow.n ? `דיבור רציף: ${w.flow.wpm} מילים בדקה${weekStats(1).flow.n ? ` (שבוע שעבר: ${weekStats(1).flow.wpm})` : ''}` : '',
      `סך הכל: ${learnedCount()} ביטויים ומילים, ${knownCount()} בעל פה`,
      L ? `עכשיו בשבוע ${L.unit} מתוך ${COURSE.length}: ${COURSE[L.unit - 1].title}` : 'סיימתי את כל הקורס!',
      `רצף: ${streak()} ימים`,
      firstTry().pct != null ? `הטלפון הבין אותי בניסיון הראשון: ${firstTry().pct}%` : '',
      planInfo() ? `התוכנית: ${planInfo().status[0]} (יעד: ${fmtDate(planInfo().target)})` : '',
      forecastInfo() && forecastInfo().end ? `בקצב שלי אסיים בערך ב${fmtMonth(forecastInfo().end)}` : '',
      missIds().length ? `משפטים שעוד צריך לתקן: ${missIds().length}` : ''
    ].filter(Boolean).join('\n');
  }
  function viewReport() {
    const w = weekStats(0), prev = weekStats(1);
    const goal = S.settings.goal * 7;
    const pct = Math.min(100, Math.round(w.min / goal * 100));
    const L = nextLesson();
    const diff = w.min - prev.min;
    const verdict = !w.min ? ['שבוע חדש, דף חדש', 'עוד לא תרגלת השבוע. שיעור אחד של רבע שעה היום, וזה כבר מתחיל.']
      : pct >= 100 ? ['שבוע מעולה!', 'עמדת ביעד. ככה האנגלית נכנסת לראש.']
        : pct >= 60 ? ['שבוע טוב', 'עוד קצת התמדה, ותגיע ליעד. שעה קבועה ביום עוזרת הכי הרבה.']
          : ['כל דקה נחשבת', 'נסה לקבוע שעה קבועה ביום, אפילו 10 דקות. עדיף מעט כל יום מהרבה פעם בשבוע.'];
    const hard = Object.entries(S.cards).filter(([id, c]) => CARDS[id] && c.wrong > 0 && c.box < 3).sort((a, b) => b[1].wrong - a[1].wrong).slice(0, 5).map(([id]) => CARDS[id]);
    const bars = w.days.slice().reverse().map(d => {
      const m = dayMin(d);
      const h = Math.min(100, Math.round(m / S.settings.goal * 100));
      const dn = new Date(d + 'T12:00:00').toLocaleDateString('he-IL', { weekday: 'narrow' });
      return `<div class="${d === today() ? 'today' : ''}"><i class="${m >= S.settings.goal ? 'hit' : ''}" style="height:${Math.max(6, h)}%" title="${m} דקות"></i>${dn}</div>`;
    }).join('');
    const exams = Object.entries(S.exams || {}).map(([m, e]) => `<div class="exam-row"><span>${esc(MONTHS[MONTH_STARTS[m]])}</span><b class="${e.score >= 75 ? 'good' : e.score >= 50 ? 'mid' : 'weak'}">${e.score}%</b></div>`).join('');
    return `
      <header class="top"><div><small>7 הימים האחרונים</small><h1>הסיכום השבועי</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="hero report-hero">
        <span class="eyebrow">${w.min} מתוך ${goal} דקות · ${pct}%</span>
        <h2>${verdict[0]}</h2>
        <p>${verdict[1]}${prev.min && w.min ? ` ${diff >= 0 ? `זה ${diff} דקות יותר מהשבוע שעבר.` : `זה ${-diff} דקות פחות מהשבוע שעבר.`}` : ''}</p>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </section>
      <div class="tiles">
        <div class="tile t1">${icon('flame')}<div><b>${w.active}</b><br><span>ימים מתוך 7</span></div></div>
        <div class="tile t2">${icon('play')}<div><b>${w.lessons}</b><br><span>שיעורים</span></div></div>
        <div class="tile t3">${icon('book')}<div><b>${w.newItems}</b><br><span>ביטויים ומילים חדשים</span></div></div>
        <div class="tile t4">${icon('headphones')}<div><b>${w.listen}</b><br><span>דקות האזנה</span></div></div>
      </div>
      <section class="card">
        <h3>דקות בכל יום</h3>
        <div class="week">${bars}</div>
        <p style="margin-top:10px">${w.talk ? `ניהלת ${w.talk === 1 ? 'שיחה אחת' : w.talk + ' שיחות'} עם המורה. ` : ''}סך הכל בקורס: ${learnedCount()} ביטויים ומילים, ${knownCount()} מהם בעל פה. ${L ? `אתה בשבוע ${L.unit} מתוך ${COURSE.length}.` : ''}</p>
      </section>
      ${flowCard(w, prev)}
      ${hard.length ? `<section class="card"><h3>כדאי לחזק</h3><p>הביטויים שהכי קשים לך כרגע. הם יחזרו בחימום, אבל אפשר גם להקשיב להם עכשיו.</p>
        <div class="list" style="margin-top:12px">${hard.map(c => `<div class="item"><span class="item__main"><span class="en">${esc(c.en)}</span><small>${esc(c.he)}</small></span><button class="icon-btn" data-say="${esc(c.en)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('')}</div></section>` : ''}
      ${exams ? `<section class="card"><h3>מבחני סוף חודש</h3><div class="exam-rows">${exams}</div></section>` : ''}
      <section class="card">
        <h3>לשלוח את הסיכום</h3>
        <p>שולחים לעצמך, או למי שמעודד אותך. מי שמספר למישהו על ההתקדמות, מתמיד יותר.</p>
        <div class="row remind__btns" style="margin-top:12px">
          <a class="btn small" href="https://wa.me/?text=${encodeURIComponent(reportText())}" target="_blank" rel="noopener">${icon('chat')} שליחה בוואטסאפ</a>
          <button class="btn ghost small" data-report-share>${icon('upload')} שיתוף אחר</button>
        </div>
      </section>
      <section class="card">
        <h3>תזכורת לסיכום כל שבוע</h3>
        <p>אירוע ביומן בכל יום שישי, עם קישור ישר לסיכום הזה.</p>
        <label class="field" style="margin-top:12px"><span>באיזו שעה ביום שישי?</span><input type="time" data-week-time value="${esc(S.settings.weekRemind || '10:00')}"></label>
        <div class="row remind__btns">
          <button class="btn small" data-week-add="google">${icon('clock')} יומן גוגל (אנדרואיד)</button>
          <button class="btn ghost small" data-week-add="ics">${icon('clock')} יומן אייפון</button>
        </div>
      </section>`;
  }

  // ---------- מסך: מסלול ----------
  function viewPath() {
    const cur = nextLesson();
    const cards = COURSE.map((u, i) => {
      const un = i + 1;
      const mi = MONTH_STARTS.indexOf(un);
      const ex = mi >= 0 && S.exams && S.exams[mi];
      const month = MONTHS[un] ? `<h2 class="month-h">${esc(MONTHS[un])}${ex ? ` <span class="exam-pill">מבחן: ${ex.score}%</span>` : ''}</h2>` : '';
      const done = unitDone(un);
      const PER_UNIT = perUnit(un);
      const open = isOpen(LESSONS.find(L => L.unit === un));
      const isCur = cur && cur.unit === un;
      return `${month}<a class="unit-card ${open ? '' : 'locked'} ${isCur ? 'current' : ''}" href="#/unit/${un}">
        <header><span class="badge ${done === PER_UNIT ? 'done' : isCur ? 'now' : ''}">${done === PER_UNIT ? icon('check') : open ? un : icon('lock')}</span>
          <span><h3>${esc(u.title)}</h3><span class="en">${esc(u.en)}</span></span></header>
        <div class="bar" aria-label="${done} מתוך ${PER_UNIT} שיעורים"><i style="width:${done / PER_UNIT * 100}%"></i></div>
      </a>`;
    }).join('');
    const all = LESSONS.filter(L => S.done[L.id]).length;
    return `
      <header class="top"><div><small>${COURSE.length} שבועות · ${planInfo() && planInfo().left ? `${planInfo().perWeek} שיעורים בשבוע, לפי התוכנית שלך` : 'כל יום · רבע שעה ביום'}</small><h1>המסלול שלך</h1></div></header>
      <section class="card">
        <h3>${all} מתוך ${LESSONS.length} שיעורים</h3>
        <p>בכל שבוע: 4 שיעורים של ביטויים, שיעור של 10 מילים חשובות, שיחה, וחזרה שבועית. מעבר לזה, מתי שבא לך: האזנה בנסיעה.</p>
      </section>
      ${rulerHtml()}
      <section class="tip">
        <h3>איך זה נחרט בראש</h3>
        <p><b>כל יום, באותה שעה.</b> רבע שעה כל יום עדיף על שעתיים פעם בשבוע.</p>
        <p><b>הכל בקול.</b> לא בלב. הפה צריך להתרגל, לא רק הראש.</p>
        <p><b>החימום הוא הסוד.</b> כל שיעור מתחיל בביטויים שמתחילים להישכח. ככה הם עוברים לזיכרון הארוך.</p>
        <p><b>טעות זה טוב.</b> מה שטעית בו חוזר כבר מחר, וזה בדיוק מה שמקבע אותו.</p>
      </section>
      ${cards}
      <section class="tip">
        <h3>בסוף הקורס</h3>
        <p>יהיו לך ${Object.keys(CARDS).filter(id => !CARDS[id].mine).length} ביטויים ומילים: היסודות של יום-יום בשלב 1, ורמה בינונית בשלב 2. משם ממשיכים עם חזרה יומית קצרה, שיחה עם המורה, וסדרות עם כתוביות באנגלית.</p>
      </section>`;
  }

  // ---------- מסך: יחידה ----------
  function viewUnit(arg) {
    const un = Math.min(COURSE.length, Math.max(1, parseInt(arg, 10) || 1));
    const u = COURSE[un - 1];
    const ls = LESSONS.filter(L => L.unit === un);
    const cur = nextLesson();
    const rows = ls.map(L => {
      const done = Boolean(S.done[L.id]);
      const open = isOpen(L);
      const now = cur && cur.id === L.id;
      return `<button class="item ${open ? '' : 'locked'}" ${open ? `data-lesson="${L.id}"` : 'disabled'}>
        <span class="badge ${done ? 'done' : now ? 'now' : ''}">${done ? icon('check') : open ? (L.kind === 'dialog' ? icon('chat') : L.kind === 'week' ? icon('repeat') : L.kind === 'words' ? icon('book') : L.kind === 'month' ? icon('star') : L.k) : icon('lock')}</span>
        <span class="item__main"><b>${esc(lessonTitle(L))}</b><small>${esc(lessonSub(L))}</small></span>
        ${open ? icon(done ? 'repeat' : 'play') : ''}</button>`;
    }).join('');
    const unlocked = isOpen(ls[0]);
    const wordRows = unlocked ? unitCards(un).filter(id => CARDS[id].word).map(id => { const c = CARDS[id];
      return `<div class="item"><span class="dot ${cardState(id)}"></span><span class="item__main"><span class="en">${esc(c.en)}</span><small>${esc(c.he)} · <bdi class="en">${esc(c.ex)}</bdi></small></span><button class="icon-btn" data-say="${esc(c.en + '. ' + c.ex)}" aria-label="השמע">${icon('speaker')}</button></div>`; }).join('') : '';
    const phrases = unlocked ? u.lessons.flat().map((p, i) => {
      const id = `${un}-${Math.floor(i / 6) + 1}-${i % 6 + 1}`;
      return `<div class="item"><span class="dot ${cardState(id)}"></span><span class="item__main"><span class="en">${esc(p[0])}</span><small>${esc(p[1])}</small></span><button class="icon-btn" data-say="${esc(p[0])}" aria-label="השמע">${icon('speaker')}</button></div>`;
    }).join('') : '';
    return `
      <header class="top"><div><small>שבוע ${un} מתוך ${COURSE.length}</small><h1>${esc(u.title)}</h1></div><a class="back" href="#/path" aria-label="חזרה למסלול">${icon('back')}</a></header>
      <section class="card"><h3>המטרה השבוע</h3><p>${esc(u.goal)}</p></section>
      <section class="tip"><h3>${mix(u.tip.title)}</h3><p>${mix(u.tip.body)}</p></section>
      <div class="list" style="margin-bottom:22px">${rows}</div>
      ${unlocked ? `<h3 style="margin:0 0 10px">כל הביטויים של השבוע</h3><div class="list" style="margin-bottom:22px">${phrases}</div><h3 style="margin:0 0 10px">המילים של השבוע</h3><div class="list">${wordRows}</div>` : `<div class="empty"><b>היחידה עוד נעולה</b>מסיימים את השיעורים הקודמים, והיא נפתחת לבד.</div>`}`;
  }

  // ---------- מסך: האזנה בנסיעה ----------
  // נגן שמדבר לבד, ברמה של השבוע שאתה נמצא בו. בלי לגעת במסך.
  const DR = { prog: 'story', on: false, tok: 0, q: [], i: 0, he: true, slow: false, lock: null, t0: 0 };
  const PROGS = {
    story: ['פודקאסט', 'פרקים של 10 עד 30 דקות, רק ממה שכבר למדת. יש בכל פרק גם קטע שאתה מדבר'],
    speak: ['לדבר בנסיעה', 'שומעים בעברית ואומרים באנגלית. המיקרופון שומע ועונה לך'],
    phrases: ['ביטויים', 'ביטויים שלמדת: שומעים בעברית, מנסים להגיד באנגלית, ושומעים את התשובה'],
    dialog: ['שיחות', 'השיחות מהשיעורים, בשני קולות'],
    repeat: ['שמע וחזור', 'משפטים שלמדת: שומעים, אומרים בקול בהפסקה, ושומעים שוב'],
    mix: ['הכל ברצף', 'פודקאסט, ביטויים, שמע וחזור ושיחות, בלי סוף']
  };
  const curUnit = () => { const L = nextLesson(); return L ? L.unit : COURSE.length; };
  const unitsDesc = () => { const c = curUnit(); return [c, ...shuffle(Array.from({ length: c - 1 }, (_, i) => i + 1))]; };
  function qStory(un) {
    const st = COURSE[un - 1].story;
    // רק משפטים שכל המילים בהם כבר נלמדו
    const V = knownVocab(learnedIds());
    const lines = st.lines.filter(l => allKnown(l[0], V));
    if (lines.length < 3) return [];
    return [{ k: 'title', he: `משפטים מהסיפור: ${st.title}`, en: st.title, sub: `שבוע ${un}` }, ...lines.map(l => ({ k: 'line', en: l[0], he: l[1] }))];
  }
  function qDialog(un) {
    const d = COURSE[un - 1].dialog;
    return [{ k: 'title', he: `שיחה: ${d.title}`, en: d.title, sub: `שבוע ${un}` }, ...d.lines.map(l => ({ k: 'dline', en: l[1], he: l[2], partner: l[0] === 'them', who: l[0] === 'them' ? d.partner : S.settings.name }))];
  }
  function qPhrases(n) {
    const c = curUnit();
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0 && CARDS[id].unit <= c);
    const due = learned.filter(id => S.cards[id].due <= today());
    // קודם מה שמחכה לחזרה, אחר כך מהשבועות האחרונים, ואז השאר. רק ממה שכבר למדת
    const recent = learned.filter(id => CARDS[id].unit >= c - 3);
    const ids = [...new Set([...shuffle(due), ...shuffle(recent), ...shuffle(learned)])].slice(0, n);
    if (!ids.length) return [];
    return [{ k: 'title', he: 'ביטויים. נסה להגיד כל ביטוי באנגלית לפני שאתה שומע אותו.', en: 'Phrases', sub: `${ids.length} ביטויים` }, ...shuffle(ids).map(id => ({ k: 'card', en: CARDS[id].word ? CARDS[id].ex : CARDS[id].en, he: CARDS[id].word ? CARDS[id].exHe : CARDS[id].he }))];
  }
  // שמע וחזור: קודם המשפטים שלך, אחר כך מה שמחכה לחזרה, מה שלמדת, והשבוע הנוכחי
  function qRepeat(n) {
    const c = curUnit();
    const mine = shuffle((S.mine || []).map(m => m.id).filter(id => CARDS[id])).slice(0, 4);
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0 && !CARDS[id].mine);
    const recent = learned.filter(id => CARDS[id].unit >= c - 3);
    const ids = [...new Set([...mine, ...shuffle(learned.filter(id => S.cards[id].due <= today())), ...shuffle(recent), ...shuffle(learned)])].slice(0, n);
    if (!ids.length) return [];
    return [{ k: 'title', he: 'שמע וחזור. אחרי כל משפט יש הפסקה. תגיד אותו בקול, בדיוק כמו ששמעת.', en: 'Listen and repeat', sub: `${ids.length} משפטים` },
      ...shuffle(ids).map(id => ({ k: 'rep', en: CARDS[id].word ? CARDS[id].ex : CARDS[id].en, he: CARDS[id].word ? CARDS[id].exHe : CARDS[id].he }))];
  }
  // לדבר בנסיעה: שומעים משפט בעברית, אומרים אותו באנגלית, והמיקרופון בודק. בלי ידיים ובלי מסך
  function qSay(n) {
    const c = curUnit();
    const learned = learnedIds().filter(id => CARDS[id].unit <= c);
    const due = learned.filter(id => S.cards[id].due <= today());
    const weak = learned.filter(id => sayState(id) === 'get');
    const recent = learned.filter(id => CARDS[id].unit >= c - 3);
    const miss = missIds().filter(id => learned.includes(id));
    const ids = [...new Set([...shuffle(miss).slice(0, Math.ceil(n / 2)), ...shuffle(due), ...shuffle(weak), ...shuffle(recent), ...shuffle(learned)])].slice(0, n);
    if (!ids.length) return [];
    return [{ k: 'title', he: 'מדברים בנסיעה. תשמע משפט בעברית, ותגיד אותו באנגלית. אני מקשיב, ואגיד לך אם זה נכון.', en: 'Speak', sub: `${ids.length} משפטים` },
      ...shuffle(ids).map(id => ({ ...cardItem(id, 'say'), id }))];
  }

  // ---------- פרק של 20 דקות ----------
  // רק ממה שכבר למדת: ביטויים ומילים שלמדת, ומשפטים מהסיפורים והשיחות שכל המילים בהם מוכרות לך.
  // קודם השבוע שאתה נמצא בו ו-3 השבועות שלפניו, ואחר כך שבועות קודמים. לא יותר מתקדם.
  // הפרק נבנה קטע אחרי קטע, וממשיך עד שעברו 20 דקות של האזנה אמיתית (הפסקות לא נספרות).
  const EP_LENS = [10, 20, 30];
  const EP_WORD = { 10: 'עשר', 20: 'עשרים', 30: 'שלושים' };
  const epMin = () => EP_LENS.includes(S.settings.epMin) ? S.settings.epMin : 20;
  const EPT = (he, en, sub = '') => ({ k: 'title', he, en, sub });
  const cardItem = (id, k) => ({ k, en: CARDS[id].word ? CARDS[id].ex : CARDS[id].en, he: CARDS[id].word ? CARDS[id].exHe : CARDS[id].he });
  const learnedIds = () => Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0 && CARDS[id].unit > 0);
  const stem = w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w;
  // שמות של אנשים ומקומות (מילה עם אות גדולה באמצע משפט) לא נחשבים מילה חדשה
  let NAMES = null;
  function names() {
    if (NAMES) return NAMES;
    NAMES = new Set();
    COURSE.forEach(u => [...u.story.lines.map(l => l[0]), ...u.dialog.lines.map(l => l[1])].forEach(line =>
      line.split(/\s+/).slice(1).forEach(w => { if (/^[A-Z][a-z]/.test(w)) tokens(w).forEach(t => NAMES.add(t)); })));
    return NAMES;
  }
  function knownVocab(ids) {
    const V = new Set(['i']);
    ids.forEach(id => { const c = CARDS[id]; [c.en, c.ex].forEach(x => { if (x) tokens(x).forEach(w => { V.add(w); V.add(stem(w)); }); }); });
    return V;
  }
  const allKnown = (line, V) => tokens(line).every(w => V.has(w) || V.has(stem(w)) || names().has(w));
  function epSegments(u, E) {
    const st = COURSE[u - 1].story, d = COURSE[u - 1].dialog;
    const ids = shuffle(E.pool.filter(id => CARDS[id].unit === u));
    const tag = `שבוע ${u}`;
    const half = Math.ceil(ids.length / 2);
    const segs = [];
    if (ids.length) segs.push([EPT(`ביטויים שלמדת בשבוע ${u}. נסה להגיד כל אחד באנגלית, לפני שאתה שומע אותו.`, 'Phrases', tag), ...ids.slice(0, 14).map(id => cardItem(id, 'card'))]);
    const sl = st.lines.filter(l => allKnown(l[0], E.V));
    if (sl.length >= 3) segs.push([EPT(`משפטים מהסיפור: ${st.title}`, st.title, tag), ...sl.map(l => ({ k: 'line', en: l[0], he: l[1] }))]);
    const dl = d.lines.filter(l => allKnown(l[1], E.V));
    // תורך לדבר: 5 משפטים מהשבוע. שומעים בעברית, אומרים באנגלית, והמיקרופון בודק
    if (SR && !DR.noMic && ids.length >= 3) segs.push([EPT('תורך לדבר. תשמע משפט בעברית, ותגיד אותו באנגלית. אני מקשיב, ואגיד לך אם זה נכון.', 'Your turn', tag), ...[...new Set([...shuffle(missIds().filter(m => S.cards[m] && S.cards[m].box)).slice(0, 2), ...shuffle(ids)])].slice(0, 5).map(id => ({ ...cardItem(id, 'say'), id }))]);
    if (dl.length >= 3) segs.push([EPT(`שיחה: ${d.title}`, d.title, tag), ...dl.map(l => ({ k: 'dline', en: l[1], he: l[2], partner: l[0] === 'them', who: l[0] === 'them' ? d.partner : S.settings.name }))]);
    if (ids.length) segs.push([EPT('שמע וחזור. אחרי כל משפט, תגיד אותו בקול.', 'Listen and repeat', tag), ...shuffle(ids).slice(0, 8).map(id => cardItem(id, 'rep'))]);
    if (ids.length >= 4) segs.push([EPT('עכשיו רק באנגלית. נסה להבין כל משפט לבד.', 'English only', tag), ...shuffle(ids).slice(0, Math.max(6, half)).slice(0, 12).map(id => ({ ...cardItem(id, 'line'), enOnly: true }))]);
    return segs;
  }
  // שאלות על הפרק: משפט ששמעת, ובמקומה של מילה אחת יש צפצוף. אומרים את המילה שחסרה
  const QSTOP = new Set(['the', 'and', 'are', 'you', 'your', 'his', 'her', 'she', 'him', 'they', 'them', 'their', 'our', 'for', 'with', 'this', 'that', 'not', 'was', 'were', 'have', 'has', 'can', 'will', 'from', 'what', 'who', 'how', 'its', 'too', 'very', 'yes', 'okay', 'please', 'thanks', 'hello', 'there', 'here', 'then', 'when', 'where', 'some', 'just', 'does', 'did', 'but']);
  function epQuiz(E) {
    if (!E || !E.heard || !SR) return [];
    const seen = new Set();
    const lines = shuffle(E.heard.filter(l => l.en.split(/\s+/).length >= 4 && !seen.has(l.en) && seen.add(l.en)));
    const out = [];
    for (const l of lines) {
      if (out.length >= 3) break;
      const words = l.en.split(/\s+/);
      const cand = words.map((w, i) => [w.replace(/[^A-Za-z]/g, ''), i, w]).filter(([c, i, w]) => /^[A-Za-z]+[.,!?]?$/.test(w) && c.length >= 3 && !QSTOP.has(c.toLowerCase()) && !names().has(c.toLowerCase()) && !(i === 0 && c === 'I'));
      if (!cand.length) continue;
      const long = cand.filter(([c]) => c.length >= 4);
      const [word, i, raw] = pick(long.length ? long : cand);
      const tail = raw.slice(word.length);
      out.push({ k: 'quiz', n: out.length + 1, en: l.en, he: l.he, word, before: words.slice(0, i).join(' '), after: (tail + ' ' + words.slice(i + 1).join(' ')).trim() });
    }
    return out;
  }
  function epStart() {
    const pool = learnedIds();
    if (!pool.length) return [];
    S.podcast = S.podcast || { n: 0 };
    S.podcast.n++; save();
    const c = curUnit();
    const have = [...new Set(pool.map(id => CARDS[id].unit))].sort((x, y) => y - x);
    // קודם השבועות הקרובים לרמה שלך, ואחריהם הקודמים
    const order = [...have.filter(u => u >= c - 3), ...have.filter(u => u < c - 3)];
    DR.ep = { n: S.podcast.n, sec: 0, pool, V: knownVocab(pool), order, k: 0, segs: [], top: order[0] };
    return [EPT(`פרק ${S.podcast.n}. ${EP_WORD[epMin()]} דקות של אנגלית, רק ממה שכבר למדת.`, `Episode ${S.podcast.n}`, `פרק ${S.podcast.n}`)];
  }
  function epNext() {
    const E = DR.ep;
    if (!E) return epStart();
    // עוצרים כ-2 דקות לפני הסוף: הקטע האחרון והשאלות משלימים לאורך שבחרת
    if (E.sec >= epMin() * 60 - 120) {
      DR.ep = null;
      const qs = epQuiz(E);
      if (!qs.length) return [EPT(`סוף הפרק. כל הכבוד, הקשבת ${EP_WORD[epMin()]} דקות באנגלית! רוצה עוד פרק? לחץ על הכפתור הגדול.`, 'End of the episode. Well done!', 'סוף הפרק'), { k: 'end' }];
      return [EPT(`סוף הפרק. כל הכבוד, הקשבת ${EP_WORD[epMin()]} דקות באנגלית! עכשיו ${qs.length} שאלות קצרות על מה ששמעת. אני אגיד משפט מהפרק, ובמקום מילה אחת יהיה צפצוף. תגיד את המילה שחסרה.`, 'Questions', 'שאלות על הפרק'),
        ...qs, EPT('זהו, סיימת את הפרק! רוצה עוד פרק? לחץ על הכפתור הגדול.', 'Well done!', 'סוף הפרק'), { k: 'end' }];
    }
    let guard = 0;
    while (!E.segs.length && guard++ < E.order.length + 1) { E.segs = epSegments(E.order[E.k % E.order.length], E); E.k++; }
    return E.segs.shift() || [];
  }
  function buildQueue(prog) {
    const us = unitsDesc();
    if (prog === 'story') return us.flatMap(qStory);
    if (prog === 'dialog') return us.flatMap(qDialog);
    if (prog === 'phrases') return qPhrases(20);
    if (prog === 'repeat') return qRepeat(20);
    if (prog === 'speak') return qSay(12);
    return us.slice(0, 4).flatMap(u => [...qStory(u), ...qPhrases(5), ...qRepeat(5), ...qDialog(u)]);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function utter(text, o = {}) {
    const url = !o.he && clipUrl(text, o.partner);
    if (url) return (async () => {
      const myTok = DR.tok;
      if (TTS && (speechSynthesis.speaking || speechSynthesis.pending)) await ttsIdle(6000);
      if (myTok !== DR.tok) return;
      plog(`קובץ "${text.slice(0, 28)}"`);
      const iv = setInterval(() => { if (myTok !== DR.tok) clipStop(); }, 150);
      const ok = await clipPlay(url, o.slow || DR.slow ? 0.8 : 1);
      clearInterval(iv);
      if (!ok && myTok === DR.tok) { plog('הקובץ לא נוגן, מקריא במקום'); return utterTTS(text, o); }
    })();
    return utterTTS(text, o);
  }
  function utterTTS(text, o = {}) {
    if (!TTS) return wait(1500);
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(text);
      const M = ttsMode();
      if (o.he) { if (heVoice && M.voice) u.voice = heVoice; u.lang = 'he-IL'; u.rate = M.rate ? 1.05 : 1; }
      else { const v = o.partner ? partnerVoice() : mainVoice(); if (v && M.voice) u.voice = v; u.lang = (v && v.lang) || 'en-US'; u.rate = o.slow || DR.slow ? 0.75 : M.rate && curUnit() <= 26 ? 0.92 : 1; }
      // לא סומכים על שעון או רק על "סיימתי" של הדפדפן: בודקים כל רגע אם הטלפון עוד מדבר.
      // ככה משפט שמתחיל באיחור (קליטה חלשה) לא נחתך באמצע, וגם לא עוצרים אותו כדי לעבור לבא
      const myTok = DR.tok;
      const tag = `${o.he ? 'he' : 'en'} "${text.slice(0, 28)}"`;
      let done = false, began = false, ended = false, idle = 0, waited = 0, starts = 0, lastChar = -1, was = false;
      const busy = () => speechSynthesis.speaking || speechSynthesis.pending;
      const fin = why => { if (done) return; done = true; clearInterval(iv); clearTimeout(hard); if (why) plog(why); res(); };
      u.onstart = () => { began = true; starts++; plog(starts > 1 ? `start שוב! ${tag}` : `start ${tag}`); };
      u.onend = () => { ended = true; plog('end'); };
      u.onerror = e => { ended = true; plog('error ' + (e && e.error)); };
      u.onpause = () => plog('pause');
      u.onresume = () => plog('resume');
      u.onboundary = e => { if (e.charIndex < lastChar) plog(`חזר אחורה ${lastChar}>${e.charIndex} ${tag}`); lastChar = e.charIndex; };
      const iv = setInterval(() => {
        if (myTok !== DR.tok) return fin('הופסק');
        const b = busy();
        if (b !== was) { was = b; plog(b ? 'מדבר' : 'שקט'); }
        if (b) { began = true; idle = 0; return; }
        if (began || ended) { if (++idle >= 2) fin(); } else if (++waited > 50) fin('לא התחיל');
      }, 150);
      const hard = setTimeout(() => fin('עבר הזמן'), 20000 + text.length * 250);
      const go = (n = 0) => {
        if (done || myTok !== DR.tok) return fin();
        if (busy() && n < 50) return setTimeout(() => go(n + 1), 100); // מחכים שהמשפט הקודם ייגמר, בלי לקטוע אותו
        plog(`speak ${tag} r${u.rate}${u.voice ? '' : ' בלי קול'}${n ? ` (חיכה ${n * 100}ms)` : ''}`);
        window.__utt = u;
        speechSynthesis.speak(u);
      };
      setTimeout(go, (ANDROID ? 150 : 0) + M.gap);
    });
  }
  // מחכים שהטלפון יסיים לדבר (למשל לפני שפותחים מיקרופון)
  function ttsIdle(max = 4000) {
    return new Promise(r => {
      if (!TTS && !clipBusy()) return r();
      let n = 0, quiet = 0;
      const iv = setInterval(() => {
        if ((TTS && (speechSynthesis.speaking || speechSynthesis.pending)) || clipBusy()) quiet = 0; else quiet++;
        if (quiet >= 2 || (n += 100) >= max) { clearInterval(iv); r(); }
      }, 100);
    });
  }
  const heOn = () => DR.he && heVoice;
  // צליל קצר במקום המילה החסרה
  function tone(f = 520, d = 0.3) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.15, actx.currentTime + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d);
      o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + d + 0.05);
    } catch { /* בלי צליל, זה בסדר */ }
  }
  async function driveHear(target) {
    if (!SR) { await wait(4500); return null; }
    await ttsIdle(); // שהמיקרופון לא ישמע את ההקראה, ושההקראה לא תיקטע
    if (!DR.on) return null;
    DR.heard = ''; DR.listening = true; drawNow();
    plog('מיקרופון נפתח');
    let timer;
    try {
      const alts = await Promise.race([
        listen(t => { DR.heard = t; drawNow(); }),
        new Promise(r => { timer = setTimeout(() => { stopListening(); r(null); }, 9000); })
      ]);
      return alts && alts.length ? scoreSpeech(target, alts) : null;
    } catch (err) {
      const m = String(err && err.message);
      DR.micErr = m;
      if (/not-allowed|service-not-allowed|audio-capture/.test(m)) { DR.micOff = true; return { off: true }; }
      return null;
    } finally { clearTimeout(timer); DR.listening = false; plog('מיקרופון נסגר'); drawNow(); }
  }
  // המיקרופון לא זמין: אומרים את זה בקול פעם אחת, וממשיכים בלי לבדוק עד הקטע הבא
  async function micOffNotice(ok) {
    if (DR.micWarned) return;
    DR.micWarned = true;
    await utter(document.hidden
      ? 'אני לא שומע אותך, כי האפליקציה לא פתוחה על המסך. כדי שאשמע אותך, תשאיר אותה פתוחה. בינתיים תגיד בקול, ותשמע את התשובה.'
      : 'אני לא שומע אותך, כי אין אישור למיקרופון. כשתעצור, תאשר את המיקרופון. בינתיים תגיד בקול, ותשמע את התשובה.', { he: true });
  }
  const sayMark = (id, how) => { const c = S.cards[id]; if (!c) return; c.say = how; if (how === 'ok') missFix(id); else missAdd(id, 'drive'); grade(id, true, how === 'ok' ? '' : 'hint'); };
  async function playItem(it, tok) {
    const ok = () => DR.on && tok === DR.tok;
    if (it.k === 'say' && DR.micOff) it = { ...it, k: 'card' };
    if (it.k === 'say') {
      DR.reveal = false; DR.heard = ''; drawNow();
      await utter(it.he, { he: true }); if (!ok()) return;
      let r = await driveHear(it.en); if (!ok()) return;
      if (r && r.off) {
        await micOffNotice(); if (!ok()) return;
        DR.reveal = true; drawNow();
        await utter(it.en); if (!ok()) return; await wait(2000); if (!ok()) return;
        await utter(it.en, { slow: true }); if (!ok()) return; await wait(1200); return;
      }
      if (r && passed(r)) {
        DR.reveal = true; drawNow(); beep(true);
        sayMark(it.id, 'ok');
        await utter(r.score >= 0.95 ? 'Perfect!' : 'Good!'); if (!ok()) return;
        await utter(it.en); if (!ok()) return; await wait(1200); return;
      }
      DR.reveal = true; drawNow();
      await utter(r && r.score >= 0.5 ? 'כמעט. ככה אומרים:' : 'ככה אומרים:', { he: true }); if (!ok()) return;
      await utter(it.en, { slow: true }); if (!ok()) return;
      await utter('עכשיו אתה.', { he: true }); if (!ok()) return;
      r = await driveHear(it.en); if (!ok()) return;
      if (r && r.off) r = null;
      sayMark(it.id, 'hint');
      if (r && passed(r)) { beep(true); await utter('Great!'); } else await utter(it.en);
      if (!ok()) return; await wait(1200); return;
    }
    if (it.k === 'quiz') {
      DR.reveal = false; DR.heard = ''; drawNow();
      await utter(`שאלה ${it.n}. איזו מילה חסרה?`, { he: true }); if (!ok()) return;
      await wait(300);
      if (it.before) { await utter(it.before); if (!ok()) return; }
      tone(); await wait(500); if (!ok()) return;
      if (it.after) { await utter(it.after); if (!ok()) return; }
      let r = await driveHear(it.word); if (!ok()) return;
      if (r && r.off) { await micOffNotice(); if (!ok()) return; await wait(2500); if (!ok()) return; r = null; }
      else if (!(r && passed(r))) {
        await utter('רמז: ' + it.he, { he: true }); if (!ok()) return;
        r = await driveHear(it.word); if (!ok()) return;
      }
      DR.reveal = true; drawNow();
      if (r && passed(r)) { beep(true); await utter('Correct!'); } else { await utter('המילה היא', { he: true }); if (!ok()) return; await utter(it.word); }
      if (!ok()) return;
      await utter(it.en); if (!ok()) return; await wait(1000); return;
    }
    if (it.k === 'title') { await wait(400); if (!ok()) return; if (heOn()) await utter(it.he, { he: true }); else await utter(it.en); await wait(900); return; }
    if (it.k === 'rep') {
      // הפסקה לפי אורך המשפט, כדי שיהיה זמן להגיד אותו
      const gap = 1300 + it.en.split(/\s+/).length * 550;
      if (heOn()) { await utter(it.he, { he: true }); if (!ok()) return; await wait(500); if (!ok()) return; }
      await utter(it.en); if (!ok()) return; await wait(gap); if (!ok()) return;
      await utter(it.en); if (!ok()) return; await wait(gap); return;
    }
    if (it.k === 'card') {
      if (heOn()) { await utter(it.he, { he: true }); if (!ok()) return; await wait(3000); if (!ok()) return; }
      await utter(it.en); if (!ok()) return; await wait(2600); if (!ok()) return;
      await utter(it.en, { slow: true }); if (!ok()) return; await wait(1200); return;
    }
    if (it.enOnly) { await utter(it.en); if (!ok()) return; await wait(1300); return; }
    await utter(it.en, { partner: it.partner }); if (!ok()) return; await wait(700); if (!ok()) return;
    if (heOn()) { await utter(it.he, { he: true }); if (!ok()) return; await wait(600); if (!ok()) return; }
    if (it.k === 'line' && heOn()) { await utter(it.en); if (!ok()) return; }
    await wait(heOn() ? 900 : 1400);
  }
  function drawNow() {
    const box = app.querySelector('[data-now]');
    if (!box) return;
    const it = DR.q[DR.i];
    box.innerHTML = it && it.k === 'say' && (DR.on || DR.reveal) ? `<small>${DR.listening ? 'מקשיב... תגיד באנגלית' : DR.reveal ? 'ככה אומרים' : 'איך אומרים באנגלית?'}</small><b class="now-title">${esc(it.he)}</b>${DR.reveal ? `<span class="en">${esc(it.en)}</span>` : ''}${DR.heard ? `<span class="now-heard" dir="ltr">${esc(DR.heard)}</span>` : ''}`
      : it && it.k === 'quiz' ? `<small>שאלה ${it.n}: איזו מילה חסרה?</small><span class="en">${DR.reveal ? esc(it.en) : `${esc(it.before)} ___ ${esc(it.after)}`}</span>${DR.reveal ? `<span class="now-he">${esc(it.he)}</span>` : ''}${DR.heard ? `<span class="now-heard" dir="ltr">${esc(DR.heard)}</span>` : ''}`
      : DR.epEnd && !DR.on && DR.prog === 'story' ? `<small>סוף הפרק</small><b class="now-title">כל הכבוד! הקשבת ${epMin()} דקות.</b><span class="now-he">רוצה עוד פרק? לחץ על הכפתור הגדול.</span>`
      : it ? (it.k === 'title'
      ? `<small>${esc(it.sub || '')}</small><b class="now-title">${esc(it.he)}</b>`
      : `${it.who ? `<small>${esc(it.who)}</small>` : it.k === 'card' ? '<small>תגיד בקול</small>' : it.k === 'rep' ? '<small>שמע, ואז תגיד בקול</small>' : ''}<span class="en">${esc(it.en)}</span><span class="now-he">${esc(it.he)}</span>`)
      : '<small>לוחצים על הכפתור הגדול, וזה מתנגן לבד</small>';
    const ep = app.querySelector('[data-ep]');
    if (ep) {
      if (DR.prog !== 'story') ep.innerHTML = '';
      else if (!DR.ep) ep.innerHTML = `<div class="ep__row"><b>פרק של ${epMin()} דקות</b><span>רק ממה שלמדת</span></div>`;
      else {
        const m = Math.min(epMin(), Math.floor(DR.ep.sec / 60));
        ep.innerHTML = `<div class="ep__row"><b>פרק ${DR.ep.n} · ${DR.ep.pool.length} ביטויים שלמדת</b><span>דקה ${m} מתוך ${epMin()}</span></div><div class="ep__bar"><i style="width:${Math.min(100, DR.ep.sec / (epMin() * 60) * 100)}%"></i></div>`;
      }
    }
    const pb = app.querySelector('[data-play]');
    if (pb) { pb.innerHTML = icon(DR.on ? 'pause' : 'play'); pb.setAttribute('aria-label', DR.on ? 'השהיה' : 'נגן'); }
    const me = app.querySelector('[data-mic-err]');
    if (me) me.textContent = DR.micErr && DR.micOff ? (document.hidden ? 'המיקרופון לא עבד, כי האפליקציה לא הייתה פתוחה על המסך.' : `המיקרופון לא עבד (${DR.micErr}). בדוק שיש אישור למיקרופון.`) : '';
    const lm = app.querySelector('[data-listen-min]');
    if (lm) lm.textContent = listenMin();
    const lw = app.querySelector('[data-listen-week]');
    if (lw) lw.textContent = weekListenMin();
  }
  const listenMin = () => Math.round(((S.days[today()] || {}).listen || 0) / 60);
  const weekListenMin = () => Math.round(Array.from({ length: 7 }, (_, i) => (S.days[addDays(today(), -i)] || {}).listen || 0).reduce((a, b) => a + b, 0) / 60);
  function logListen() {
    if (!DR.t0) return;
    const sec = (Date.now() - DR.t0) / 1000; DR.t0 = Date.now();
    if (DR.ep && DR.prog === 'story') DR.ep.sec += sec;
    const d = S.days[today()] || (S.days[today()] = { sec: 0, xp: 0, sessions: 0 });
    d.listen = (d.listen || 0) + sec; save();
  }
  async function driveLoop(tok) {
    while (DR.on && tok === DR.tok) {
      if (DR.prog === 'story') { let guard = 0; while (DR.i >= DR.q.length && guard++ < 20) DR.q.push(...epNext()); if (DR.i >= DR.q.length) { driveStop(); return; } }
      else if (DR.i >= DR.q.length || !DR.q.length) { DR.q = buildQueue(DR.prog); DR.i = 0; if (!DR.q.length) { driveStop(); return; } }
      if (DR.q[DR.i].k === 'title') DR.micOff = false;
      if (DR.q[DR.i].k === 'end') { DR.i++; logListen(); DR.epEnd = true; driveStop(); return; }
      drawNow();
      await playItem(DR.q[DR.i], tok);
      if (!DR.on || tok !== DR.tok) return;
      // זוכרים מה נשמע בפרק, בשביל השאלות בסוף
      const it = DR.q[DR.i];
      if (DR.ep && DR.prog === 'story' && (it.k === 'line' || it.k === 'dline')) (DR.ep.heard = DR.ep.heard || []).push(it);
      DR.i++;
      logListen();
    }
  }
  async function keepAwake(on) {
    try {
      if (on && 'wakeLock' in navigator && !DR.lock) { DR.lock = await navigator.wakeLock.request('screen'); DR.lock.addEventListener('release', () => { DR.lock = null; }); }
      if (!on && DR.lock) { await DR.lock.release(); DR.lock = null; }
    } catch { /* המכשיר לא תומך, זה בסדר */ }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && DR.on) keepAwake(true); });
  function driveStart() {
    if (!TTS) { toast('הדפדפן הזה לא יודע להקריא. נסה ב-Chrome או ב-Safari.'); return; }
    if (DR.prog === 'speak' && !SR) { toast('בטלפון הזה אין זיהוי דיבור. פתח את האפליקציה ב-Chrome.'); return; }
    if (['story', 'phrases', 'repeat', 'speak'].includes(DR.prog) && !learnedIds().length && !(DR.prog === 'repeat' && (S.mine || []).length)) { toast('זה בנוי רק ממה שכבר למדת. תעשה את השיעור הראשון, ותוכל להתחיל להקשיב.'); return; }
    DR.on = true; DR.tok++; DR.t0 = Date.now(); DR.epEnd = false; DR.micOff = false; DR.micWarned = false; DR.micErr = '';
    if (SR && ['story', 'speak'].includes(DR.prog) && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && !S.micOk) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(st => { st.getTracks().forEach(t => t.stop()); S.micOk = 1; save(); }).catch(() => {});
    }
    ttsStop();
    plog(`--- התחלה: ${DR.prog} · גרסה ${APP_V} · ${TTS_MODES[S.settings.ttsMode] ? S.settings.ttsMode : 'A'} · בלוטוס ${btOn() ? 'ער' : 'כבוי'}`);
    btKeep(true);
    keepAwake(true);
    const tok = DR.tok;
    setTimeout(() => driveLoop(tok), 250);
    drawNow();
  }
  function driveStop() {
    if (!DR.on) return;
    logListen();
    DR.on = false; DR.tok++; DR.t0 = 0;
    plog('--- עצירה');
    stopListening(); DR.listening = false;
    if (TTS) ttsStop();
    btKeep(false);
    keepAwake(false);
    drawNow();
  }
  function driveSkip(d) {
    DR.epEnd = false; DR.reveal = false; DR.heard = '';
    stopListening();
    if (DR.prog === 'story' && d > 0) while (DR.i + d >= DR.q.length) { const more = epNext(); if (!more.length) break; DR.q.push(...more); }
    if (DR.q[DR.i + d] && DR.q[DR.i + d].k === 'end') d += d > 0 ? 1 : -1;
    DR.i = Math.max(0, Math.min(DR.q.length, DR.i + d));
    if (DR.on) { plog(`דילוג ${d}`); logListen(); DR.tok++; ttsStop(); const tok = DR.tok; drawNow(); setTimeout(() => driveLoop(tok), 250); } else drawNow();
  }
  function viewDrive() {
    const c = curUnit();
    return `
      <header class="top"><div><small>מותאם לרמה שלך · שבוע ${c}: ${esc(COURSE[c - 1].title)}</small><h1>האזנה בנסיעה</h1></div></header>
      <div class="progs" role="radiogroup" aria-label="מה לשמוע">${Object.entries(PROGS).map(([k, [t, d]]) => `<button class="prog ${DR.prog === k ? 'on' : ''}" data-prog="${k}" role="radio" aria-checked="${DR.prog === k}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>
      <div class="eplen" data-eplen ${DR.prog === 'story' ? '' : 'hidden'}><span>אורך פרק</span><div class="eplen__opts" role="radiogroup" aria-label="אורך פרק">${EP_LENS.map(n => `<button class="${epMin() === n ? 'on' : ''}" data-eplen-n="${n}" role="radio" aria-checked="${epMin() === n}">${n} דק׳</button>`).join('')}</div></div>
      <section class="deck">
        <div class="ep" data-ep></div>
        <div class="now" data-now aria-live="polite"></div>
        <div class="deck__ctrl">
          <button class="icon-btn" data-skip="-1" aria-label="הקודם">${icon('next')}</button>
          <button class="play-big" data-play aria-label="נגן">${icon('play')}</button>
          <button class="icon-btn" data-skip="1" aria-label="הבא">${icon('prev')}</button>
        </div>
        <p class="deck__err" data-mic-err aria-live="polite"></p>
        <button class="deck__mark" data-tt-mark>שמעתי עכשיו חצי משפט</button>
        ${PLOG.length ? '<button class="deck__copy" data-plog-copy>העתק דוח הקראה בשביל Claude</button>' : ''}
        <a class="deck__fix" href="#/ttstest">משפטים נחתכים באמצע? בדיקת הקראה</a>
        <p class="deck__min"><b data-listen-min>${listenMin()}</b> דקות האזנה היום · <span data-listen-week>${weekListenMin()}</span> השבוע. נשמר לבד, ונספר בדקות של היום.</p>
      </section>
      <section class="card">
        <label class="switch"><span><b>תרגום לעברית</b><br><small style="color:var(--muted)">${heVoice ? 'כל משפט מוקרא גם בעברית' : 'לא נמצא קול בעברית במכשיר, אז התרגום מופיע רק על המסך'}</small></span><input type="checkbox" data-dr-he ${DR.he ? 'checked' : ''} aria-label="תרגום לעברית"></label>
        <label class="switch"><span><b>קצב איטי</b><br><small style="color:var(--muted)">טוב להתחלה, או כשיש רעש ברכב</small></span><input type="checkbox" data-dr-slow ${DR.slow ? 'checked' : ''} aria-label="קצב איטי"></label>
        <label class="switch"><span><b>בלוטוס ברכב</b><br><small style="color:var(--muted)">משאיר את החיבור לרכב פתוח כל הזמן, כדי שתחילת המשפטים לא תיחתך</small></span><input type="checkbox" data-dr-bt ${btOn() ? 'checked' : ''} aria-label="בלוטוס ברכב"></label>
      </section>
      <section class="tip">
        <h3>איך משתמשים בנסיעה</h3>
        <p>מחברים את הטלפון לרכב (בלוטות' או כבל), שמים במתקן, ולוחצים על הכפתור הגדול. זה מתנגן לבד, בלי סוף, והמסך נשאר דלוק כל עוד זה מתנגן.</p>
        <p>כשאתה שומע משפט, תגיד אותו בקול אחרי ההקראה. ככה הנסיעה הופכת לתרגול דיבור.</p>
        <p><b>הפודקאסט:</b> בוחרים אורך פרק (10, 20 או 30 דקות) לפי הנסיעה. כל פרק בנוי רק מביטויים ומילים שכבר למדת: קודם מהשבועות האחרונים, ואחר כך מהקודמים. כל שיעור שתסיים מוסיף חומר לפרקים.</p>
        <p><b>בזמן נהיגה לא נוגעים בטלפון.</b> בוחרים מה לשמוע לפני שיוצאים לדרך.</p>
      </section>`;
  }

  // ---------- מסך: מילים ----------
  let wordsFilter = 'seen';
  let wordsQuery = '';
  function wordsList() {
    const q = wordsQuery.trim().toLowerCase();
    return Object.values(CARDS).filter(c => {
      const st = cardState(c.id);
      if (wordsFilter === 'seen' && st === 'new') return false;
      if (wordsFilter === 'learning' && st !== 'learning') return false;
      if (wordsFilter === 'known' && st !== 'known') return false;
      if (wordsFilter === 'hard' && st !== 'hard') return false;
      if ((wordsFilter === 'say' || wordsFilter === 'get') && sayState(c.id) !== wordsFilter) return false;
      if (q && !c.en.toLowerCase().includes(q) && !c.he.includes(q)) return false;
      return true;
    });
  }
  function gramItems() {
    const q = wordsQuery.trim().toLowerCase();
    const list = GRAMMAR.filter(g => !q || g.w.includes(q) || g.t.toLowerCase().includes(q) || g.b.includes(q));
    if (!list.length) return '<div class="empty"><b>אין תוצאות</b>נסה מילה אחרת, למשל the, to או because.</div>';
    return list.map(g => `<section class="card gram-item"><div class="gram-item__top"><span class="en">${esc(g.w)}</span><button class="icon-btn" data-say="${esc(g.ex.split(' = ')[0])}" aria-label="השמע דוגמה">${icon('speaker')}</button></div>${gramHtml(g)}</section>`).join('');
  }
  function wordsItems() {
    if (wordsFilter === 'gram') return gramItems();
    const list = wordsList();
    if (!list.length) {
      const msg = wordsQuery ? 'לא מצאתי ביטוי כזה. נסה מילה אחרת, בעברית או באנגלית.'
        : wordsFilter === 'seen' ? 'כאן יופיעו כל הביטויים שלמדת. השיעור הראשון מחכה לך במסך "היום".'
          : wordsFilter === 'hard' ? 'אין ביטויים קשים כרגע. כל הכבוד!'
            : wordsFilter === 'say' ? 'עוד אין ביטויים שאמרת לבד. בחזרות, כשתגיד ביטוי מעברית בלי רמז, הוא יעבור לכאן.'
              : wordsFilter === 'get' ? 'אין ביטויים שאתה רק מבין. כל מה שלמדת, אתה יודע להגיד. כל הכבוד!'
            : 'עוד אין כאן ביטויים. הם יגיעו עם השיעורים והחזרות.';
      return `<div class="empty"><b>${wordsQuery ? 'אין תוצאות' : 'עוד ריק כאן'}</b>${msg}${!wordsQuery && wordsFilter === 'seen' ? '<div style="margin-top:16px"><a class="btn small" href="#/home">למסך היום</a></div>' : ''}</div>`;
    }
    const label = { new: 'עוד לא נלמד', learning: 'בלמידה', known: 'יודע', hard: 'קשה' };
    return list.map(c => `<div class="item"><span class="dot ${cardState(c.id)}" title="${label[cardState(c.id)]}"></span>
      <span class="item__main"><span class="en">${esc(c.en)}</span><small>${esc(c.he)}${S.settings.say && c.say ? ' · ' + esc(c.say) : ''}${c.word && stressHtml(c.en) ? ` · <bdi dir="ltr" class="st-mini">${stressHtml(c.en)}</bdi>` : ''}</small>${sayState(c.id) !== 'new' ? `<span class="say-tag ${sayState(c.id)}">${sayState(c.id) === 'say' ? 'יודע להגיד' : 'מבין'}</span>` : ''}</span>
      <button class="icon-btn" data-say="${esc(c.en)}" aria-label="השמע">${icon('speaker')}</button></div>`).join('');
  }
  function viewWords() {
    const count = f => { if (f === 'gram') return GRAMMAR.length; if (f === 'say' || f === 'get') return Object.keys(CARDS).filter(id => sayState(id) === f).length; const n = Object.values(CARDS).filter(c => { const st = cardState(c.id); return f === 'all' || (f === 'seen' ? st !== 'new' : st === f); }).length; return n; };
    const chips = [['seen', 'שלמדתי'], ['say', 'יודע להגיד'], ['get', 'רק מבין'], ['learning', 'בלמידה'], ['known', 'יודע'], ['hard', 'קשים'], ['all', 'כל הקורס'], ['gram', 'מילות קישור']];
    return `
      <header class="top"><div><small>${Object.keys(CARDS).length} ביטויים ומילים בקורס</small><h1>המילים שלי</h1></div>
        <button class="back" data-export aria-label="ייצוא לאקסל" title="ייצוא לאקסל">${icon('download')}</button></header>
      <label class="search"><span class="sr">חיפוש</span>${icon('search')}<input type="search" placeholder="חיפוש בעברית או באנגלית" value="${esc(wordsQuery)}" data-q></label>
      <div class="chips" role="tablist">${chips.map(([f, l]) => `<button class="chip ${wordsFilter === f ? 'on' : ''}" data-filter="${f}" role="tab" aria-selected="${wordsFilter === f}">${l}<small>${count(f)}</small></button>`).join('')}</div>
      ${['seen', 'say', 'get'].includes(wordsFilter) ? '<p class="gram-intro"><b>יודע להגיד:</b> בפעם האחרונה אמרת את הביטוי לבד מעברית, בלי רמז. <b>מבין:</b> למדת אותו, אבל עוד לא אמרת אותו לבד. החזרות הופכות "מבין" ל"יודע להגיד".</p>' : ''}
      ${wordsFilter === 'gram' ? '<p class="gram-intro">המילים הקטנות שמחברות משפט באנגלית, ומה שאין להן תמיד מקבילה בעברית. בכל שיעור, כשמשפט כולל אחת מהן, ההסבר מופיע ב"למה ככה?".</p>' : ''}
      ${['seen', 'get'].includes(wordsFilter) && getIds().length ? `<button class="btn block get-drill" data-get-drill>${icon('mic')} תרגל את מה שאני רק מבין (${getIds().length})</button>` : ''}
      <div class="${wordsFilter === 'gram' ? 'gram-list' : 'list'}" data-words>${wordsItems()}</div>`;
  }

  // ---------- תזכורת יומית ----------
  // אין שרת, אז התזכורת נכנסת ליומן של הטלפון: אירוע יומי עם התראה בשעה שבחרת.
  const APP_URL = () => location.origin + location.pathname;
  const REM_TITLE = 'רבע שעה אנגלית - Speak Up';
  // weekly: האירוע הראשון ביום שישי הקרוב
  function remindStart(hhmm, weekly = false) {
    const [h, m] = hhmm.split(':').map(Number);
    const d = new Date(); d.setHours(h, m, 0, 0);
    if (d < new Date()) d.setDate(d.getDate() + 1);
    if (weekly) while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
    return d;
  }
  const WEEK_REM = { title: 'הסיכום השבועי - Speak Up', rule: 'RRULE:FREQ=WEEKLY;BYDAY=FR', text: () => `הסיכום השבועי שלך מוכן: ${APP_URL()}#/report` };
  const icsTime = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  function googleCalUrl(hhmm, weekly = false) {
    const a = remindStart(hhmm, weekly), b = new Date(a.getTime() + 15 * 60000);
    const q = new URLSearchParams({ action: 'TEMPLATE', text: weekly ? WEEK_REM.title : REM_TITLE, details: weekly ? WEEK_REM.text() : `השיעור היומי מחכה לך: ${APP_URL()}`, dates: `${icsTime(a)}/${icsTime(b)}`, ctz: 'Asia/Jerusalem', recur: weekly ? WEEK_REM.rule : 'RRULE:FREQ=DAILY' });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }
  function downloadIcs(hhmm, weekly = false) {
    const a = remindStart(hhmm, weekly);
    const title = weekly ? WEEK_REM.title : REM_TITLE;
    const text = weekly ? WEEK_REM.text() : `השיעור היומי מחכה לך: ${APP_URL()}`;
    const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SpeakUp//HE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      `UID:speakup-daily-${Date.now()}@speakup`, `DTSTAMP:${now}`, `DTSTART:${icsTime(a)}`, 'DURATION:PT15M', weekly ? WEEK_REM.rule : 'RRULE:FREQ=DAILY',
      `SUMMARY:${title}`, `DESCRIPTION:${text}`, `URL:${APP_URL()}${weekly ? '#/report' : ''}`,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join(String.fromCharCode(13, 10));
    download(weekly ? 'סיכום-שבועי.ics' : 'תזכורת-אנגלית.ics', ics, 'text/calendar;charset=utf-8');
  }
  function remindCard(home) {
    const t = S.settings.remind || '20:00';
    return `<section class="card remind" ${home ? '' : 'id="remind"'}>
      <h3>תזכורת יומית</h3>
      <p>${S.settings.remind ? `התזכורת שלך: כל יום ב-${esc(S.settings.remind)}. אפשר לשנות שעה ולהוסיף שוב.` : 'בחר שעה קבועה, והטלפון יזכיר לך כל יום. שעה קבועה היא הסוד להתמדה.'}</p>
      <label class="field" style="margin-top:12px"><span>באיזו שעה?</span><input type="time" data-remind value="${esc(t)}"></label>
      <div class="row remind__btns">
        <button class="btn small" data-remind-add="google">${icon('clock')} יומן גוגל (אנדרואיד)</button>
        <button class="btn ghost small" data-remind-add="ics">${icon('clock')} יומן אייפון</button>
      </div>
      <p class="remind__note">נפתח אירוע של רבע שעה שחוזר כל יום, עם התראה. לוחצים "שמירה", וזהו.</p>
    </section>`;
  }

  // ---------- מסך: הגדרות ----------
  const THEMES = { sunny: ['צבעוני', '#FFF9EF', '#F9B914', '#141B4D'], night: ['כהה', '#0B0F2E', '#F9B914', '#F4F6FC'], clean: ['נקי', '#F4F6FC', '#141B4D', '#F9B914'] };
  function viewSettings() {
    const st = S.settings;
    const vopts = voices.length ? voices.map(v => `<option value="${esc(v.name)}" ${mainVoice() === v ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('') : '<option>הקול של המכשיר</option>';
    return `
      <header class="top"><div><small>Speak Up</small><h1>הגדרות</h1></div></header>
      <section class="card">
        <label class="field"><span>השם שלך</span><input data-set="name" value="${esc(st.name)}" autocomplete="given-name"></label>
        <div class="field"><span>יעד יומי</span><div class="chips">${[10, 15, 20, 30, 45, 60].map(m => `<button class="chip ${st.goal === m ? 'on' : ''}" data-goal="${m}">${m} דקות</button>`).join('')}</div></div>
        <p>מומלץ 15 דקות: שיעור אחד וחזרה קצרה. זה מספיק כדי להתקדם, ולא מכביד.</p>
      </section>
      <section class="card">
        <h3>מצב אינטנסיבי</h3>
        <p>${planInfo() ? `יש לך תוכנית עם יעד ל-${fmtDate(planInfo().target)}. אפשר לשנות אותה או לבטל.` : 'קובעים עד מתי לסיים את הקורס, והאפליקציה מחשבת כמה שיעורים ביום צריך. שם גם רואים את התחזית ואת הזיכרון שלך.'}</p>
        <div class="row" style="margin-top:14px"><a class="btn ghost small" href="#/plan">${icon('flag')} ${planInfo() ? 'לתוכנית שלי' : 'לקבוע תוכנית'}</a></div>
      </section>
      ${remindCard(false)}
      <section class="card">
        <h3>קול ומיקרופון</h3>
        <label class="switch" style="margin-top:12px"><span><b>קול טבעי</b><br><small style="color:var(--muted)">${CLIP.ready ? 'משפטי הקורס מוקלטים מראש בקול טבעי. משפטים שכתבת בעצמך מוקראים בקול של הטלפון.' : 'הקבצים עוד לא נטענו. צריך חיבור לאינטרנט בפעם הראשונה.'}</small></span><input type="checkbox" data-clips ${clipsOn() ? 'checked' : ''} aria-label="קול טבעי"></label>
        ${CAN_REC && SR ? `<label class="switch" style="margin-top:12px"><span><b>אוזן שנייה (ניסיוני)</b><br><small style="color:var(--muted)">כבויה כברירת מחדל. כשגוגל לא מבין אותך, מנוע נוסף בתוך הטלפון מקשיב לאותה הקלטה ומכריע. יורד פעם אחת, בערך 60 מגה, עדיף בוויי-פיי.</small>${st.ear2 === true ? `<br><small data-e2-status style="color:var(--ok);font-weight:700">${e2State === 'ready' ? 'מוכנה, ושמורה בטלפון.' : e2State === 'loading' ? `מוריד: ${e2Pct}%` : e2State === 'fail' ? 'לא הצלחתי להוריד. בדוק אינטרנט.' : 'תרד בפעם הראשונה שתדבר.'}</small>` : ''}</span><input type="checkbox" data-ear2 ${st.ear2 === true ? 'checked' : ''} aria-label="אוזן שנייה"></label>` : ''}
        <label class="field" style="margin-top:12px"><span>${clipsOn() ? 'הקול של הטלפון (למשפטים שלך)' : 'הקול שמקריא'}</span><select data-voice>${vopts}</select></label>
        <div class="field"><span>מהירות דיבור</span><div class="chips"><button class="chip ${st.rate === 'normal' ? 'on' : ''}" data-rate="normal">רגילה</button><button class="chip ${st.rate === 'slow' ? 'on' : ''}" data-rate="slow">איטית</button></div></div>
        <div class="row"><button class="btn ghost small" data-test-voice>${icon('speaker')} בדיקת קול</button><button class="btn ghost small" data-test-mic>${icon('mic')} בדיקת מיקרופון</button></div>
        <p class="heard" data-mic-out></p>
        <a class="btn ghost small" href="#/ttstest" style="margin-top:6px">${icon('speaker')} משפטים נחתכים באמצע? בדיקת הקראה</a>
        ${S.settings.ttsMode && S.settings.ttsMode !== 'A' && TTS_MODES[S.settings.ttsMode] ? `<p class="note">ההקראה מותאמת לטלפון שלך: ${TTS_MODES[S.settings.ttsMode].label}.</p>` : ''}
        ${SR ? '' : '<p style="margin-top:10px;color:var(--bad)">הדפדפן הזה לא תומך בזיהוי דיבור. כדי לדבר עם האפליקציה, פתח אותה ב-Chrome (במחשב או באנדרואיד) או ב-Safari (באייפון).</p>'}
      </section>
      <section class="card">
        <label class="switch"><span><b>הצג איך מבטאים בעברית</b><br><small style="color:var(--muted)">בעברית מנוקדת, למשל: "הַאוּ אַר יוּ?" מתחת ל-How are you?</small></span><input type="checkbox" data-say-toggle ${st.say ? 'checked' : ''} aria-label="הצג תעתיק בעברית"></label>
      </section>
      <section class="card">
        <h3>מראה</h3>
        <div class="themes" style="margin-top:12px">${Object.entries(THEMES).map(([k, [l, a, b, c]]) => `<button class="theme-opt ${st.theme === k ? 'on' : ''}" data-theme-opt="${k}"><span class="sw"><i style="background:${a}"></i><i style="background:${b}"></i><i style="background:${c}"></i></span>${l}</button>`).join('')}</div>
      </section>
      <section class="card">
        <h3>מבחן רמה</h3>
        <p>${S.placed && S.placed.level ? `במבחן האחרון יצאת: ${esc(LEVELS[S.placed.level])}. ` : ''}אפשר לעשות את המבחן שוב בכל זמן. אם תצליח יותר, תדלג קדימה. ההתקדמות שלך לא נמחקת.</p>
        <div class="row" style="margin-top:14px"><button class="btn ghost small" data-placement>${icon('star')} מבחן רמה</button></div>
      </section>
      <section class="card">
        <h3>ייצוא וגיבוי</h3>
        <p>הכל נשמר בדפדפן הזה בלבד. כדאי לשמור גיבוי פעם בשבוע.</p>
        <div class="list" style="margin-top:14px">
          <button class="item" data-export><span class="badge">${icon('download')}</span><span class="item__main"><b>ייצוא לאקסל</b><small>כל הביטויים, עם המצב שלך בכל אחד</small></span></button>
          <button class="item" data-backup><span class="badge">${icon('download')}</span><span class="item__main"><b>שמירת גיבוי</b><small>קובץ אחד עם כל ההתקדמות</small></span></button>
          <label class="item" style="cursor:pointer"><span class="badge">${icon('upload')}</span><span class="item__main"><b>טעינת גיבוי</b><small>מחזיר התקדמות מקובץ גיבוי</small></span><input type="file" accept="application/json,.json" data-restore hidden></label>
        </div>
      </section>
      <section class="card">
        <h3>להוסיף למסך הבית</h3>
        <p><b>אייפון:</b> פותחים ב-Safari, לוחצים על כפתור השיתוף, ובוחרים "הוסף למסך הבית".<br><b>אנדרואיד:</b> פותחים ב-Chrome, לוחצים על שלוש הנקודות, ובוחרים "הוספה למסך הבית".</p>
      </section>
      <section class="card">
        <h3>להתחיל מחדש</h3>
        <p>מוחק את כל ההתקדמות, ומתחיל מהשיעור הראשון.</p>
        <div class="row" style="margin-top:14px"><button class="btn danger small" data-reset>איפוס התקדמות</button></div>
      </section>
      <p class="app-ver">גרסה ${APP_V}</p>`;
  }

  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function exportExcel() {
    const label = { new: 'עוד לא נלמד', learning: 'בלמידה', known: 'יודע', hard: 'קשה' };
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['שבוע', 'נושא', 'אנגלית', 'עברית', 'איך מבטאים', 'מצב', 'צדקתי', 'טעיתי', 'חזרה הבאה']];
    Object.values(CARDS).forEach(c => {
      const s = S.cards[c.id] || {};
      rows.push([c.mine ? '' : c.unit, c.mine ? 'המשפטים שלי' : COURSE[c.unit - 1].title, c.en, c.he, c.say, label[cardState(c.id)], s.right || 0, s.wrong || 0, s.due || '']);
    });
    download(`אנגלית-ביטויים-${today()}.csv`, '﻿' + rows.map(r => r.map(q).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
    toast('הקובץ ירד. אפשר לפתוח אותו באקסל.');
  }

  // ---------- חיבור אירועים ----------
  function bind(view) {
    app.querySelectorAll('[data-lesson]').forEach(b => b.addEventListener('click', () => startLesson(b.dataset.lesson)));
    app.querySelectorAll('[data-go="review"]').forEach(b => b.addEventListener('click', startReview));
    app.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); speak(b.dataset.say, { slow: b.hasAttribute('data-slow'), partner: b.hasAttribute('data-partner'), rate: b.dataset.rate ? +b.dataset.rate : 0 }); }));
    app.querySelectorAll('[data-export]').forEach(b => b.addEventListener('click', exportExcel));
    app.querySelectorAll('[data-placement]').forEach(b => b.addEventListener('click', startPlacement));
    app.querySelectorAll('[data-quick]').forEach(b => b.addEventListener('click', startQuick));
    app.querySelectorAll('[data-recent]').forEach(b => b.addEventListener('click', startRecent));
    app.querySelectorAll('[data-swap]').forEach(b => b.addEventListener('click', startSwap));
    app.querySelectorAll('[data-yday]').forEach(b => b.addEventListener('click', startYday));
    app.querySelectorAll('[data-get-drill]').forEach(b => b.addEventListener('click', startGetDrill));
    app.querySelectorAll('[data-miss-drill]').forEach(b => b.addEventListener('click', startMissDrill));
    app.querySelectorAll('[data-words-get]').forEach(a => a.addEventListener('click', () => { wordsFilter = 'get'; wordsQuery = ''; }));
    app.querySelectorAll('[data-sound]').forEach(b => b.addEventListener('click', () => startSound(b.dataset.sound)));
    app.querySelectorAll('[data-say-slow]').forEach(b => b.addEventListener('click', () => speak(b.dataset.saySlow, { slow: true })));
    app.querySelectorAll('[data-pron-drill]').forEach(b => b.addEventListener('click', startPronDrill));
    app.querySelectorAll('[data-short-drill]').forEach(b => b.addEventListener('click', startShortDrill));
    if (view === 'plan') {
      app.querySelectorAll('[data-plan-days]').forEach(b => b.addEventListener('click', () => { PL.target = addDays(today(), +b.dataset.planDays); render(); }));
      app.querySelector('[data-plan-date]').addEventListener('change', e => { if (e.target.value) { PL.target = e.target.value; render(); } });
      app.querySelector('[data-plan-save]').addEventListener('click', () => {
        const t = app.querySelector('[data-plan-date]').value;
        if (!t || dayDiff(today(), t) < 14) { toast('בחר תאריך יעד לפחות שבועיים מהיום.'); return; }
        const rate = rateFor(t);
        S.settings.plan = { target: t, start: today(), from: doneCount() - doneTodayCount() };
        const goal = GOALS.find(g => g >= Math.round(rate * 15)) || 60;
        if (goal > S.settings.goal) S.settings.goal = goal;
        save(); PL.target = null;
        toast(`התוכנית נקבעה: ${Math.round(rate * 7)} שיעורים בשבוע. היעד היומי עכשיו ${S.settings.goal} דקות.`);
        location.hash = '#/home';
      });
      const c = app.querySelector('[data-plan-cancel]');
      if (c) c.addEventListener('click', () => {
        if (!confirm('לבטל את התוכנית? ההתקדמות שלך נשארת, רק תאריך היעד נמחק.')) return;
        delete S.settings.plan; save(); render(); toast('התוכנית בוטלה. חוזרים לשיעור אחד ביום.');
      });
    }
    if (view === 'ttstest') {
      app.querySelectorAll('[data-tt-start]').forEach(b => b.addEventListener('click', () => { Object.assign(TT, { round: 0, ans: {}, log: [], n: 0, best: null }); ttPlay(); }));
      const st = app.querySelector('[data-tt-stop]');
      if (st) st.addEventListener('click', () => { ttStop(); render(); });
      const ag = app.querySelector('[data-tt-again]');
      if (ag) ag.addEventListener('click', ttPlay);
      app.querySelectorAll('[data-tt-ans]').forEach(b => b.addEventListener('click', () => {
        TT.ans[TT.round] = b.dataset.ttAns;
        if (TT.round < TT_ORDER.length - 1) { TT.round++; ttPlay(); return; }
        TT.best = TT_PREF.find(m => TT.ans[TT_ORDER.indexOf(m)] === 'ok') || null;
        if (TT.best) { S.settings.ttsMode = TT.best; save(); }
        TT.stage = 'done'; render();
      }));
      const cp = app.querySelector('[data-tt-copy]');
      if (cp) cp.addEventListener('click', async () => {
        const text = ttReport();
        if (await copyText(text)) { toast('הועתק. תדביק בצ\'אט עם Claude ותשלח.'); return; }
        const ta = app.querySelector('[data-tt-log]');
        ta.value = text; ta.hidden = false; ta.select();
        toast('תסמן את הטקסט שמתחת, תעתיק ותדביק בצ\'אט.');
      });
      const rs = app.querySelector('[data-tt-reset]');
      if (rs) rs.addEventListener('click', () => { delete S.settings.ttsMode; save(); render(); toast('חזרנו לדרך הרגילה.'); });
    }
    if (view === 'myday') {
      const M = myday();
      const touch = () => { if (!MYD.t0) MYD.t0 = Date.now(); };
      app.querySelectorAll('[data-my-a]').forEach(t => t.addEventListener('input', () => {
        const i = +t.dataset.myA; M.a[i] = t.value; touch(); save();
        const sb = app.querySelector(`[data-my-save="${i}"]`); if (sb) sb.disabled = !t.value.trim();
      }));
      app.querySelectorAll('[data-my-hint]').forEach(b => b.addEventListener('click', () => { MYD.hint = MYD.hint === +b.dataset.myHint ? -1 : +b.dataset.myHint; const y = window.scrollY; render(); window.scrollTo(0, y); }));
      app.querySelectorAll('[data-my-mic]').forEach(b => b.addEventListener('click', async () => {
        const i = +b.dataset.myMic, out = app.querySelector(`[data-my-heard="${i}"]`), ta = app.querySelector(`[data-my-a="${i}"]`);
        if (rec) { stopListening(); return; }
        b.classList.add('on'); out.textContent = 'מקשיב... דבר באנגלית';
        try {
          const alts = await listen(t => { out.textContent = t; });
          b.classList.remove('on');
          if (!alts.length) { out.textContent = 'לא שמעתי כלום. לחץ ודבר קרוב יותר לטלפון.'; return; }
          let txt = alts[0].trim().replace(/i/g, 'I').replace(/i'/g, "I'");
          txt = txt.charAt(0).toUpperCase() + txt.slice(1);
          if (!/[.!?]$/.test(txt)) txt += '.';
          ta.value = M.a[i] = (M.a[i].trim() ? M.a[i].trim() + ' ' : '') + txt;
          out.textContent = 'נכתב בתיבה. אפשר לתקן בכתב, או לדבר עוד.';
          touch(); save();
          const sb = app.querySelector(`[data-my-save="${i}"]`); if (sb) sb.disabled = false;
        } catch (err) { b.classList.remove('on'); out.textContent = micError(err); }
      }));
      app.querySelectorAll('[data-my-save]').forEach(b => b.addEventListener('click', async () => {
        const e = (M.a[+b.dataset.mySave] || '').trim().replace(/\s+/g, ' ');
        if (!/[A-Za-z]/.test(e)) return;
        S.mine = S.mine || [];
        if (S.mine.some(m => m.en.toLowerCase() === e.toLowerCase())) { toast('המשפט הזה כבר שמור אצלך.'); return; }
        b.disabled = true;
        let h = '';
        try { h = await translateTo(e, 'en', 'iw'); } catch { /* בלי תרגום, שומרים בכל זאת */ }
        const m = { id: 'my-' + Date.now().toString(36), en: e, he: h || e, date: today() };
        S.mine.push(m); addMineCard(m); save();
        toast('נשמר ב"המשפטים שלי". הוא ייכנס לחזרות ולנסיעה.');
      }));
      app.querySelector('[data-my-send]').addEventListener('click', async () => {
        if (!M.a.some(x => x.trim())) { toast('ענה קודם לפחות על שאלה אחת.'); return; }
        const text = mydayPrompt();
        const copying = copyText(text);
        window.open('https://claude.ai/new', '_blank', 'noopener');
        const ok = await copying;
        if (!M.sent) { M.sent = true; logDay(Math.min(20 * 60, MYD.t0 ? (Date.now() - MYD.t0) / 1000 : 180), M.a.filter(x => x.trim()).length); MYD.t0 = 0; }
        save(); render();
        toast(ok ? 'ההנחיה הועתקה ונפתח Claude. הדבק אותה שם ושלח.' : 'Claude נפתח. אם ההנחיה לא הועתקה, חזור לכאן ולחץ שוב.');
      });
    }
    if (view === 'mine') {
      const he = app.querySelector('[data-mine-he]'), en = app.querySelector('[data-mine-en]');
      he.addEventListener('input', () => { MD.he = he.value; });
      en.addEventListener('input', () => { MD.en = en.value; });
      const tr = async () => {
        const t = he.value.trim();
        if (!t) { toast('כתוב קודם משפט בעברית.'); he.focus(); return; }
        const b = app.querySelector('[data-mine-tr]'); b.disabled = true; b.lastChild.textContent = ' מתרגם...';
        try { MD.en = en.value = await translateHe(t); speak(MD.en); }
        catch { toast('לא הצלחתי לתרגם. בדוק שיש אינטרנט, או כתוב את האנגלית בעצמך.'); }
        b.disabled = false; b.lastChild.textContent = ' תרגם לאנגלית';
      };
      app.querySelector('[data-mine-tr]').addEventListener('click', tr);
      app.querySelectorAll('[data-idea]').forEach(b => b.addEventListener('click', () => { MD.he = he.value = b.dataset.idea; tr(); }));
      app.querySelector('[data-mine-play]').addEventListener('click', () => { if (en.value.trim()) speak(en.value.trim()); });
      app.querySelector('[data-mine-save]').addEventListener('click', () => {
        const h = he.value.trim(), e = en.value.trim().replace(/\s+/g, ' ');
        if (!/[A-Za-z]/.test(e)) { toast('חסר המשפט באנגלית. לחץ "תרגם לאנגלית", או כתוב אותו בעצמך.'); return; }
        S.mine = S.mine || [];
        if (S.mine.some(m => m.en.toLowerCase() === e.toLowerCase())) { toast('המשפט הזה כבר שמור אצלך.'); return; }
        const m = { id: 'my-' + Date.now().toString(36), en: e, he: h || e, date: today() };
        S.mine.push(m); addMineCard(m); save();
        MD.he = ''; MD.en = '';
        toast('נשמר! עכשיו כדאי לתרגל אותו.');
        render();
      });
      const pr = app.querySelector('[data-mine-practice]');
      if (pr) pr.addEventListener('click', startMine);
      app.querySelectorAll('[data-mine-del]').forEach(b => b.addEventListener('click', () => {
        const id = b.dataset.mineDel, m = S.mine.find(x => x.id === id);
        if (!m || !confirm(`למחוק את המשפט "${m.en}"?`)) return;
        S.mine = S.mine.filter(x => x.id !== id); delete S.cards[id]; delete CARDS[id]; save(); render();
      }));
    }
    app.querySelectorAll('[data-remind-add]').forEach(b => b.addEventListener('click', () => {
      const t = app.querySelector('[data-remind]').value || '20:00';
      S.settings.remind = t; save();
      if (b.dataset.remindAdd === 'google') window.open(googleCalUrl(t), '_blank', 'noopener');
      else downloadIcs(t);
      toast(`התזכורת נקבעה ל-${t}. שמור את האירוע ביומן.`);
      setTimeout(render, 400);
    }));
    app.querySelectorAll('[data-zero]').forEach(b => b.addEventListener('click', () => { S.placed = { date: today(), level: 0, unit: 1 }; save(); render(); }));
    if (view === 'talk') {
      app.querySelectorAll('[data-topic]').forEach(b => b.addEventListener('click', () => { TK.topic = b.dataset.topic; render(); }));
      app.querySelectorAll('[data-mins]').forEach(b => b.addEventListener('click', () => { TK.mins = +b.dataset.mins; render(); }));
      app.querySelector('[data-talk-he]').addEventListener('change', e => { TK.he = e.target.checked; });
      app.querySelector('[data-talk-open]').addEventListener('click', async () => {
        const text = talkPrompt();
        const copying = copyText(text); // מתחילים להעתיק ופותחים מיד, כדי שהטלפון לא יחסום את החלון
        window.open('https://claude.ai/new?q=' + encodeURIComponent(text), '_blank', 'noopener');
        const ok = await copying;
        toast(ok ? 'ההנחיה הועתקה ונפתח Claude. אם היא לא מופיעה שם, הדבק אותה. אחר כך לוחצים על כפתור הקול.' : 'Claude נפתח. לוחצים על כפתור הקול ומדברים.');
      });
      app.querySelector('[data-talk-copy]').addEventListener('click', async () => {
        const text = talkPrompt();
        if (await copyText(text)) toast('ההנחיה הועתקה. פתח את Claude, הדבק, ולחץ על כפתור הקול.');
        else prompt('העתק את ההנחיה:', text);
      });
      const pa = app.querySelector('[data-talk-paste]');
      pa.addEventListener('input', () => { TK.paste = pa.value; });
      app.querySelector('[data-talk-parse]').addEventListener('click', () => {
        TK.paste = pa.value; TK.fixes = parseFixes(TK.paste);
        if (!TK.fixes.length) { toast('לא מצאתי שורות כמו "מה אמרתי => איך נכון". העתק את כל הרשימה שתחת CORRECTIONS.'); return; }
        render();
        const fl = app.querySelector('.fix-list'); if (fl) fl.scrollIntoView({ block: 'center' });
      });
      app.querySelectorAll('[data-fix]').forEach(c => c.addEventListener('change', () => { TK.fixes[+c.dataset.fix].on = c.checked; }));
      const ts = app.querySelector('[data-talk-save]');
      if (ts) ts.addEventListener('click', async () => {
        ts.disabled = true;
        S.mine = S.mine || [];
        let n = 0;
        for (const [i, f] of TK.fixes.entries()) {
          if (!f.on || S.mine.some(m => m.en.toLowerCase() === f.r.toLowerCase())) continue;
          let he = f.he;
          if (!/[\u0590-\u05FF]/.test(he)) { try { he = await translateTo(f.r, 'en', 'iw'); } catch { he = ''; } }
          const m = { id: 'my-' + Date.now().toString(36) + i, en: f.r, he: he || f.r, date: today(), src: 'talk' };
          S.mine.push(m); addMineCard(m); n++;
        }
        save();
        TK.paste = ''; TK.fixes = [];
        toast(n ? `${n === 1 ? 'משפט אחד נשמר' : `${n} משפטים נשמרו`} ב"המשפטים שלי". הם ייכנסו לחזרות ולנסיעה.` : 'המשפטים האלה כבר שמורים אצלך.');
        render();
      });
      app.querySelector('[data-talk-done]').addEventListener('click', () => {
        logDay(TK.mins * 60, 0);
        const d = S.days[today()]; d.talk = (d.talk || 0) + 1;
        S.talkDone = S.talkDone || {}; S.talkDone[TK.topic] = (S.talkDone[TK.topic] || 0) + 1; save();
        toast(`כל הכבוד! ${TK.mins} דקות שיחה נכנסו ליעד של היום.`);
        render();
      });
    }

    if (view === 'flow') {
      app.querySelectorAll('[data-fl-topic]').forEach(b => b.addEventListener('click', () => { FL.topic = b.dataset.flTopic; render(); }));
      const on = (sel, fn) => { const b = app.querySelector(sel); if (b) b.addEventListener('click', fn); };
      on('[data-fl-begin]', () => { FL.stage = 'ready'; FL.round = 0; FL.res = []; render(); });
      on('[data-fl-go]', flowGo);
      on('[data-fl-stop]', flowEnd);
      on('[data-fl-same]', () => { FL.stage = 'ready'; FL.round = 0; FL.res = []; render(); });
      app.querySelectorAll('[data-fl-reset]').forEach(b => b.addEventListener('click', () => { FL.stage = 'pick'; FL.round = 0; FL.res = []; render(); }));
      on('[data-fl-fix]', async () => {
        const text = flowPrompt();
        const copying = copyText(text);
        window.open('https://claude.ai/new', '_blank', 'noopener');
        const ok = await copying;
        toast(ok ? 'הטקסט הועתק ונפתח Claude. הדבק אותו שם ושלח.' : 'Claude נפתח. אם הטקסט לא הועתק, חזור לכאן ולחץ שוב.');
      });
    }
    if (view === 'stress') {
      app.querySelectorAll('[data-sq-start]').forEach(b => b.addEventListener('click', () => sqStart(b.dataset.sqStart)));
      const on = (sel, fn) => { const b = app.querySelector(sel); if (b) b.addEventListener('click', fn); };
      on('[data-sq-quit]', () => { SQ.mode = ''; render(); });
      on('[data-sq-next]', () => { SQ.i++; SQ.pick = -1; if (SQ.i >= SQ.list.length) sqDone(); else render(); });
      app.querySelectorAll('[data-sq-pick]').forEach(b => b.addEventListener('click', () => {
        if (SQ.pick >= 0) return;
        SQ.pick = +b.dataset.sqPick;
        const q = SQ.list[SQ.i];
        const right = SQ.mode === 'words' ? stressParts(q.w)[0][SQ.pick].on : fwNorm(q[2].split(' ')[SQ.pick]) === q[3];
        if (right) SQ.ok++;
        beep(right);
        render();
        if (SQ.mode === 'words') setTimeout(() => speak(q.w), 350);
        else setTimeout(() => speak(q[2]), 350);
      }));
      // בכל שאלה חדשה: משמיעים פעם אחת
      if ((SQ.mode === 'words' || SQ.mode === 'focus') && SQ.pick < 0 && SQ.said !== SQ.i) {
        SQ.said = SQ.i;
        const q = SQ.list[SQ.i];
        setTimeout(() => { if (SQ.mode === 'words') speak(q.w); else if (SQ.mode === 'focus') speak(q[0], { partner: true }); }, 300);
      }
    }
    if (view === 'trip') {
      const on = (sel, fn) => app.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
      const T = () => TRIPS.find(x => x.k === TG.k);
      on('[data-tg-trip]', b => { TG.k = b.dataset.tgTrip; TG.st = -1; TG.end = false; render(); });
      on('[data-tg-list]', () => { TG.k = ''; TG.st = -1; render(); });
      on('[data-tg-all]', () => tripStation(T(), 0, true));
      on('[data-tg-st]', b => tripStation(T(), +b.dataset.tgSt, false));
      on('[data-tg-next-st]', () => tripStation(T(), TG.st + 1, true));
      on('[data-tg-again]', () => tripStation(T(), TG.all ? 0 : TG.st, TG.all));
      on('[data-tg-quit]', () => { ttsStop(); stopListening(); TG.st = -1; TG.end = false; render(); });
      on('[data-tg-save]', b => {
        S.mine = S.mine || [];
        let n = 0;
        TG.miss.forEach(([en, he]) => {
          if (S.mine.some(m => m.en.toLowerCase() === en.toLowerCase())) return;
          const m = { id: 'my-' + Date.now().toString(36) + n, en, he, date: today(), src: 'trip' };
          S.mine.push(m); addMineCard(m); n++;
        });
        save(); b.disabled = true; b.textContent = n ? `נשמר: ${n === 1 ? 'משפט אחד' : `${n} משפטים`}` : 'כבר שמור';
      });
      const c = TG.k && TG.st >= 0 && !TG.end ? tripCur() : null;
      if (c) {
        on('[data-tg-say]', () => tripSay());
        on('[data-tg-slow]', () => tripSay(true));
        on('[data-tg-he]', () => { TG.showHe = true; render(); });
        on('[data-tg-hint]', () => { TG.hint++; render(); });
        on('[data-tg-trust]', () => { if (TG.done) return; TG.ok = true; tripScore(TG.hint >= 2 ? 1 : 2); beep(true); render(); });
        on('[data-tg-mic]', b => tripMic(b));
        on('[data-tg-pick]', b => {
          if (TG.pick >= 0) return;
          const Q = c.Q, opts = c.ST.v[Q[4]], right = opts.indexOf(TG.V[Q[4]]);
          TG.pick = +b.dataset.tgPick;
          const ok = TG.pick === right;
          beep(ok);
          if (Q[0] === 'p') TG.money = Math.round((TG.money - (TG.V[Q[4]][2] || 0)) * 100) / 100;
          tripScore(ok ? 3 : 0);
          if (!ok) TG.miss.push([fill(Q[1], TG.V, 'en'), fill(Q[2], TG.V, 'he')]);
          render();
        });
        on('[data-tg-next]', () => tripNext());
        // בכל תור חדש: הדמות מדברת פעם אחת
        const key = TG.k + TG.st + ':' + TG.q;
        if (TG.said !== key) { TG.said = key; setTimeout(() => { if (TG.said === key && !TG.done) tripSay(); }, 350); }
      }
    }
    if (view === 'memory') {
      const on = (sel, fn) => app.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
      on('[data-mem-go]', b => memStart(b.dataset.memGo));
      on('[data-mem-again]', () => memStart());
      on('[data-mem-menu]', () => { MG.cards = []; MG.done = false; render(); });
      on('[data-mem]', b => memFlip(+b.dataset.mem));
    }
    if (view === 'slang') {
      const on = (sel, fn) => app.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
      on('[data-sl-start]', () => slangStart());
      on('[data-sl-quit]', () => { ttsStop(); SL.list = null; render(); });
      const q = SL.list && SL.list[SL.i];
      if (q) {
        on('[data-sl-play]', () => speak(q.x[0]));
        on('[data-sl-pick]', b => {
          if (SL.pick >= 0) return;
          SL.pick = +b.dataset.slPick;
          const ok = q.opts[SL.pick] === q.x[2];
          if (ok) SL.ok++;
          beep(ok);
          S.slangSeen = S.slangSeen || {}; S.slangSeen[q.x[0]] = today(); save();
          render();
          setTimeout(() => { if (SL.list && SL.list[SL.i] === q) speak(q.x[3]); }, 500);
        });
        on('[data-sl-save]', b => {
          S.mine = S.mine || [];
          const m = { id: 'my-' + Date.now().toString(36), en: q.x[3], he: `${q.x[4]} (${q.x[0]} = ${q.x[2]})`, date: today(), src: 'slang' };
          S.mine.push(m); addMineCard(m); save();
          SL.saved.add(q.x[0]); b.disabled = true; b.textContent = 'נשמר';
        });
        on('[data-sl-next]', () => {
          SL.i++; SL.pick = -1;
          if (SL.i >= SL.list.length) logDay(Math.min(10 * 60, (Date.now() - SL.t0) / 1000), SL.ok);
          render();
        });
        // בכל ביטוי חדש: משמיעים אותו פעם אחת
        if (SL.pick < 0 && SL.said !== SL.i) { SL.said = SL.i; setTimeout(() => { if (SL.list && SL.list[SL.i] === q) speak(q.x[0]); }, 300); }
      }
    }
    if (view === 'fast') {
      const on = (sel, fn) => app.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
      on('[data-fast-open]', b => { FA.open = b.dataset.fastOpen; FA.quiz = null; S.fastSeen = S.fastSeen || {}; S.fastSeen[FA.open] = today(); save(); render(); });
      on('[data-fast-close]', () => { FA.open = ''; render(); });
      on('[data-fq-start]', () => { FA.open = ''; fastQuizStart(); });
      on('[data-fq-quit]', () => { FA.quiz = null; render(); });
      const Q = FA.quiz;
      if (Q && Q.i < Q.list.length) {
        const q = Q.list[Q.i];
        on('[data-fq-play]', () => fastPlay(q));
        on('[data-fq-slow]', () => fastPlay(q, true));
        on('[data-fq-pick]', b => {
          if (Q.pick >= 0) return;
          Q.pick = +b.dataset.fqPick;
          const right = q.opts[Q.pick] === q.e[0];
          if (right) Q.ok++;
          beep(right);
          render();
          setTimeout(() => fastPlay(q), 400);
        });
        on('[data-fq-next]', () => {
          Q.i++; Q.pick = -1;
          if (Q.i >= Q.list.length) {
            logDay(Math.min(15 * 60, (Date.now() - Q.t0) / 1000), Q.ok);
            S.fastRes = { d: today(), ok: Q.ok, n: Q.list.length }; save();
          }
          render();
        });
        // בכל שאלה חדשה: משמיעים פעם אחת, מהר
        if (Q.pick < 0 && Q.said !== Q.i) { Q.said = Q.i; setTimeout(() => { if (FA.quiz === Q) fastPlay(q); }, 300); }
      }
    }
    if (view === 'report') {
      const sh = app.querySelector('[data-report-share]');
      sh.addEventListener('click', async () => {
        const text = reportText();
        if (navigator.share) { try { await navigator.share({ text }); } catch { /* המשתמש ביטל */ } }
        else if (await copyText(text)) toast('הסיכום הועתק. אפשר להדביק אותו בכל מקום.');
      });
      app.querySelectorAll('[data-week-add]').forEach(b => b.addEventListener('click', () => {
        const t = app.querySelector('[data-week-time]').value || '10:00';
        S.settings.weekRemind = t; save();
        if (b.dataset.weekAdd === 'google') window.open(googleCalUrl(t, true), '_blank', 'noopener');
        else downloadIcs(t, true);
        toast(`התזכורת נקבעה לכל יום שישי ב-${t}. שמור את האירוע ביומן.`);
      }));
    }

    if (view === 'drive') {
      drawNow();
      app.querySelector('[data-play]').addEventListener('click', () => (DR.on ? driveStop() : driveStart()));
      app.querySelectorAll('[data-skip]').forEach(b => b.addEventListener('click', () => driveSkip(+b.dataset.skip)));
      app.querySelectorAll('[data-prog]').forEach(b => b.addEventListener('click', () => {
        const was = DR.on; driveStop(); DR.prog = b.dataset.prog; DR.q = []; DR.i = 0; DR.ep = null;
        app.querySelectorAll('[data-prog]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
        app.querySelector('[data-eplen]').hidden = DR.prog !== 'story';
        if (was) driveStart(); else drawNow();
      }));
      app.querySelectorAll('[data-eplen-n]').forEach(b => b.addEventListener('click', () => {
        S.settings.epMin = +b.dataset.eplenN; save();
        app.querySelectorAll('[data-eplen-n]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
        drawNow();
      }));
      app.querySelector('[data-dr-he]').addEventListener('change', e => { DR.he = e.target.checked; });
      app.querySelector('[data-dr-bt]').addEventListener('change', e => { S.settings.btKeep = e.target.checked; save(); if (DR.on) btKeep(e.target.checked); });
      app.querySelector('[data-dr-slow]').addEventListener('change', e => { DR.slow = e.target.checked; });
    }

    if (view === 'words') {
      const q = app.querySelector('[data-q]');
      q.addEventListener('input', () => { wordsQuery = q.value; app.querySelector('[data-words]').innerHTML = wordsItems(); app.querySelectorAll('[data-words] [data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say))); });
      app.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => { wordsFilter = b.dataset.filter; render(); }));
    }

    if (view === 'settings') {
      const st = S.settings;
      app.querySelector('[data-set="name"]').addEventListener('change', e => { st.name = e.target.value.trim() || 'נתנאל'; save(); toast('נשמר'); });
      app.querySelectorAll('[data-goal]').forEach(b => b.addEventListener('click', () => { st.goal = +b.dataset.goal; save(); render(); }));
      app.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => { st.rate = b.dataset.rate; save(); render(); speak('How are you today?'); }));
      const e2 = app.querySelector('[data-ear2]');
      if (e2) e2.addEventListener('change', e => { st.ear2 = e.target.checked; save(); render(); if (st.ear2) ear2Load().catch(() => toast('לא הצלחתי להוריד. צריך חיבור לאינטרנט.')); });
      app.querySelector('[data-clips]').addEventListener('change', e => { st.clips = e.target.checked; save(); render(); speak('Hello! Nice to meet you.'); });
      app.querySelector('[data-voice]').addEventListener('change', e => { st.voice = e.target.value; save(); speak('Hello! Nice to meet you.'); });
      app.querySelector('[data-test-voice]').addEventListener('click', () => speak('Hello! Nice to meet you.'));
      app.querySelector('[data-test-mic]').addEventListener('click', async () => {
        const out = app.querySelector('[data-mic-out]');
        if (!SR) { out.textContent = 'הדפדפן הזה לא תומך בזיהוי דיבור.'; return; }
        out.textContent = 'מקשיב... תגיד: Hello, how are you?';
        try {
          const alts = await listen(t => { out.textContent = 'שמעתי: ' + t; });
          const r = scoreSpeech('Hello, how are you?', alts);
          out.textContent = alts.length ? `שמעתי: "${r.heard}". המיקרופון עובד!` : 'לא שמעתי כלום. נסה שוב, קרוב יותר.';
        } catch (err) { out.textContent = micError(err); }
      });
      app.querySelector('[data-say-toggle]').addEventListener('change', e => { st.say = e.target.checked; save(); });
      app.querySelectorAll('[data-theme-opt]').forEach(b => b.addEventListener('click', () => { st.theme = b.dataset.themeOpt; save(); render(); }));
      app.querySelector('[data-backup]').addEventListener('click', () => { download(`גיבוי-אנגלית-${today()}.json`, JSON.stringify(S), 'application/json'); toast('הגיבוי ירד. שמור אותו במקום בטוח.'); });
      app.querySelector('[data-restore]').addEventListener('change', e => {
        const f = e.target.files[0];
        if (!f) return;
        f.text().then(t => {
          const s = JSON.parse(t);
          if (!s || s.v !== 1 || !s.cards) throw new Error('bad');
          if (!confirm('לטעון את הגיבוי? ההתקדמות הנוכחית תוחלף בזו שבקובץ.')) return;
          S = { ...s, settings: { ...DEFAULTS, ...s.settings } }; syncMine(); save(); render(); toast('הגיבוי נטען');
        }).catch(() => toast('הקובץ הזה לא נראה כמו גיבוי של Speak Up.'));
      });
      app.querySelector('[data-reset]').addEventListener('click', () => {
        if (!confirm('למחוק את כל ההתקדמות ולהתחיל מההתחלה? אי אפשר לבטל את זה. כדאי לשמור גיבוי קודם.')) return;
        const keep = S.settings;
        S = { v: 1, cards: {}, done: {}, days: {}, settings: keep, started: today(), mine: S.mine || [] };
        save(); location.hash = '#/home'; render(); toast('מתחילים מחדש. בהצלחה!');
      });
    }
  }

  // ======================================================================
  // ---------- נגן: שיעור, חזרה ושיחה ----------
  // ======================================================================
  let player = null;

  function openPlayer(cfg) {
    driveStop();
    player = { ...cfg, i: 0, correct: 0, answered: 0, start: Date.now(), wrongIds: new Set() };
    const el = document.createElement('div');
    el.className = 'player';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', cfg.title);
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    el.addEventListener('click', e => { const w = e.target.closest('[data-word]'); if (w) speak(w.dataset.word, { slow: true }); });
    player.el = el;
    step();
  }
  function closePlayer() {
    stopListening();
    if (TTS) ttsStop();
    if (player) {
      const sec = (Date.now() - player.start) / 1000;
      if (!player.logged && player.answered > 0) logDay(sec, player.correct);
      player.el.remove();
    }
    player = null;
    document.body.style.overflow = '';
    render();
  }

  // חימום: ביטויים שמחכים לחזרה, בתחילת כל אימון יומי
  const lessonOf = id => LESSONS.find(L => L.cards && L.cards.includes(id));
  const poolFor = ids => [...new Set(ids.flatMap(id => (lessonOf(id) || { cards: [id] }).cards))];
  function warmup(max, exclude = []) {
    const kinds = SR ? ['speak', 'speak', 'listen'] : ['listen', 'build'];
    return shuffle(dueCards().filter(id => !exclude.includes(id))).slice(0, max).map(id => ({ t: 'quiz', id, kind: pick(kinds) }));
  }
  const warmIntro = n => ({ t: 'intro', html: `<p class="ask">חימום · ${n} ביטויים מהימים הקודמים</p><h2 class="he-big">קודם מרעננים את מה שכבר למדת</h2><div class="card"><p>ככה הביטויים נחרטים בזיכרון: חוזרים אליהם בדיוק כשהם מתחילים להישכח.</p></div>` });

  function startLesson(id) {
    const L = LESSONS.find(x => x.id === id);
    if (!L || !isOpen(L)) return;
    if (L.kind === 'dialog') return startDialog(L);
    if (L.kind === 'week') return startWeek(L);
    if (L.kind === 'month') return startMonthTest(L);
    const u = COURSE[L.unit - 1];
    const isWords = L.kind === 'words';
    const warm = warmup(6, L.cards);
    // ערבוב: שני ביטויים ישנים (שלא בחימום) נכנסים לתרגול, כדי שהכל יתחבר
    const older = shuffle(Object.keys(S.cards).filter(x => CARDS[x] && S.cards[x].box > 0 && !L.cards.includes(x) && !warm.some(w => w.id === x))).slice(0, 2);
    const kinds = isWords ? ['listen', 'pick', 'speak'] : ['listen', 'build', 'speak'];
    const quiz = shuffle([...L.cards, ...older]).map((cid, i) => ({ t: 'quiz', id: cid, kind: kinds[i % 3] }));
    const steps = [
      ...(warm.length ? [warmIntro(warm.length), ...warm] : []),
      { t: 'intro', html: isWords
        ? `<p class="ask">שבוע ${L.unit}: ${esc(u.title)}</p><h2 class="he-big">10 מילים חשובות של יום-יום</h2><div class="card"><p>כל מילה מגיעה עם משפט קצר. שומעים את המילה ואת המשפט, ואומרים את המשפט בקול.</p></div>`
        : L.k === 1
        ? `<p class="ask">שבוע ${L.unit}: ${esc(u.title)}</p><h2 class="he-big">${esc(u.goal)}</h2><section class="tip"><h3>${mix(u.tip.title)}</h3><p>${mix(u.tip.body)}</p></section>`
        : `<p class="ask">שבוע ${L.unit}: ${esc(u.title)}</p><h2 class="he-big">שיעור ${L.k}: 6 ביטויים חדשים</h2><div class="card"><p>שומעים כל ביטוי, ואומרים אותו בקול. אל תדלג על הדיבור: הפה צריך להתרגל בדיוק כמו הראש.</p></div>` },
      ...L.cards.map(cid => ({ t: 'learn', id: cid })),
      { t: 'intro', html: `<h2 class="he-big">יפה! עכשיו בודקים מה נשאר בראש</h2><div class="card"><p>${quiz.length} תרגילים קצרים${older.length ? ', כולל שניים מהעבר' : ''}. אם טעית, הביטוי יחזור שוב בסוף.</p></div>` },
      ...quiz,
      { t: 'done' }
    ];
    openPlayer({ title: lessonTitle(L), steps, lesson: L, pool: poolFor([...L.cards, ...older, ...warm.map(w => w.id)]) });
  }

  // חזרה שבועית: 12 ביטויים מכל השבוע, רובם בקול
  // מבחן סוף חודש: 12 ביטויים ו-8 מילים מכל שבועות החודש, בלי רמזים ובלי ניסיון חוזר
  function startMonthTest(L) {
    const units = monthUnits(L.month);
    const ids = Object.keys(CARDS).filter(id => units.includes(CARDS[id].unit));
    const phrases = shuffle(ids.filter(id => !CARDS[id].word)).slice(0, 12);
    const words = shuffle(ids.filter(id => CARDS[id].word)).slice(0, 8);
    const pk = SR ? ['speak', 'build', 'listen', 'speak'] : ['build', 'listen', 'speak'];
    const wk = SR ? ['pick', 'listen', 'speak'] : ['pick', 'listen'];
    const qs = shuffle([...phrases.map((id, i) => ({ t: 'quiz', id, kind: pk[i % pk.length] })), ...words.map((id, i) => ({ t: 'quiz', id, kind: wk[i % wk.length] }))]);
    const steps = [
      { t: 'intro', html: `<p class="ask">${esc(MONTHS[MONTH_STARTS[L.month]])}</p><h2 class="he-big">מבחן סוף חודש</h2><div class="card"><p>20 שאלות על כל השבועות של החודש: ${units.map(u => esc(COURSE[u - 1].title)).join(', ')}.</p><p style="margin-top:8px">אין רמזים ואין ניסיון חוזר. מה שתטעה בו ייכנס לחזרות, ובסוף תראה ציון ואיזה נושא כדאי לחזק.</p></div>` },
      ...qs,
      { t: 'done' }
    ];
    openPlayer({ title: lessonTitle(L), steps, lesson: L, exam: { m: L.month, by: {} }, pool: ids });
  }

  function startWeek(L) {
    const u = COURSE[L.unit - 1];
    const ids = shuffle(unitCards(L.unit)).slice(0, 12);
    const kinds = SR ? ['speak', 'speak', 'build', 'listen'] : ['build', 'listen', 'speak'];
    const steps = [
      { t: 'intro', html: `<p class="ask">שבוע ${L.unit}: ${esc(u.title)}</p><h2 class="he-big">חזרה שבועית</h2><div class="card"><p>12 ביטויים מכל השבוע, מעורבבים. זה היום שבו השבוע נחרט בזיכרון. אחרי זה נפתח השבוע הבא.</p></div>` },
      ...ids.map((id, i) => ({ t: 'quiz', id, kind: kinds[i % kinds.length] })),
      { t: 'done' }
    ];
    openPlayer({ title: lessonTitle(L), steps, lesson: L, pool: unitCards(L.unit) });
  }

  // ---------- מבחן רמה ----------
  // 6 שלבים, אחד לכל חודש בקורס. בכל שלב 5 שאלות. מי שעונה נכון על 4 עובר לשלב הבא.
  const LEVELS = ['מתחיל מאפס', 'מתחיל', 'מתחיל מתקדם', 'בסיסי', 'בינוני', 'בינוני-טוב', 'טוב'];
  function testStage(m) {
    const units = monthUnits(m);
    const ids = Object.keys(CARDS).filter(id => units.includes(CARDS[id].unit));
    const phrases = shuffle(ids.filter(id => !CARDS[id].word && CARDS[id].en.split(' ').length >= 3)).slice(0, 3);
    const words = shuffle(ids.filter(id => CARDS[id].word && !CARDS[id].en.includes(' '))).slice(0, 2);
    return shuffle([...phrases, ...words]).map((id, i) => ({ id, kind: i % 2 ? 'read' : 'hear', ids }));
  }
  function startPlacement() {
    openPlayer({ title: 'מבחן רמה', test: { m: 0, q: 0, ok: 0, qs: testStage(0) }, steps: [
      { t: 'intro', html: `<p class="ask">מבחן רמה · כ-5 דקות</p><h2 class="he-big">בוא נראה מה אתה כבר יודע</h2>
        <div class="card"><p>יש עד 6 שלבים, מהקל לקשה. בכל שאלה שומעים משפט ובוחרים מה הוא אומר, או קוראים בעברית ובוחרים באנגלית.</p>
        <p style="margin-top:8px"><b>לא יודע? לחץ "לא יודע".</b> לא מנחשים. ככה המבחן מדויק, ואתה מתחיל בדיוק במקום הנכון.</p></div>` },
      { t: 'ptest' }, { t: 'ptest' }
    ] });
  }
  function stepTest() {
    const p = player;
    const T = p.test;
    if (T.result != null) return testResult();
    const q = T.qs[T.q];
    const c = CARDS[q.id];
    const others = shuffle(q.ids.filter(x => x !== q.id && !CARDS[x].word === !c.word && CARDS[x].he !== c.he)).slice(0, 3);
    const opts = shuffle([q.id, ...others]);
    const hear = q.kind === 'hear';
    const done = T.m * 5 + T.q;
    p.el.innerHTML = `
      <div class="player__top"><button class="x" data-close aria-label="סגירה">${icon('x')}</button><div class="bar" role="progressbar" aria-valuenow="${Math.round(done / 30 * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.round(done / 30 * 100)}%"></i></div></div>
      <div class="player__body">
        <p class="ask">שלב ${T.m + 1} מתוך 6 · ${hear ? 'מה שמעת?' : 'איך אומרים באנגלית?'}</p>
        ${hear ? `<div class="speak-row" style="margin:18px 0 26px"><button class="icon-btn big" data-say="${esc(c.en)}" aria-label="השמע שוב">${icon('speaker')}</button><button class="icon-btn" data-say="${esc(c.en)}" data-slow aria-label="השמע לאט">${icon('slow')}</button></div>`
          : `<h2 class="he-big">${esc(c.he)}</h2>`}
        <div class="options" ${hear ? '' : 'dir="ltr"'}>${opts.map(id => `<button class="opt ${hear ? '' : 'en'}" data-opt="${id}">${esc(hear ? CARDS[id].he : CARDS[id].en)}</button>`).join('')}</div>
      </div>
      <div class="player__foot"><button class="btn ghost block" data-opt="none">לא יודע</button></div>`;
    p.el.querySelector('[data-close]').addEventListener('click', () => { if (confirm('לצאת מהמבחן? אפשר לעשות אותו שוב מההגדרות.')) closePlayer(); });
    p.el.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say, { slow: b.hasAttribute('data-slow') })));
    if (hear) speak(c.en);
    p.el.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      p.el.querySelectorAll('[data-opt]').forEach(x => { x.disabled = true; });
      b.classList.add('chosen');
      if (b.dataset.opt === q.id) T.ok++;
      setTimeout(() => {
        T.q++;
        if (T.q < T.qs.length) return stepTest();
        const pass = T.ok >= 4;
        if (pass && T.m < 5) { T.m++; T.q = 0; T.ok = 0; T.qs = testStage(T.m); return stepTest(); }
        T.result = pass ? 6 : T.m;
        stepTest();
      }, 250);
    }));
  }
  function testResult() {
    const p = player;
    const level = p.test.result;
    const unit = level === 0 ? 1 : MONTH_STARTS[Math.min(level, 5)];
    const nl = nextLesson();
    const cur = nl ? nl.unit : COURSE.length;
    const forward = unit > cur;
    const msg = level === 0
      ? 'מתחילים מההתחלה, משבוע 1. זה בדיוק המקום הנכון, וכל שבוע תרגיש את ההבדל.'
      : !forward ? `אתה כבר בשבוע ${cur}, אז ממשיכים משם.`
        : `מתחילים משבוע ${unit}: ${esc(COURSE[unit - 1].title)}. השבועות שלפני נפתחו לך, והביטויים שלהם יחזרו בחימום של כל שיעור, כדי לוודא שאתה באמת יודע אותם.`;
    p.el.innerHTML = `
      <div class="player__top"><span></span></div>
      <div class="player__body">
        <div class="done-hero"><div class="seal">${icon('star')}</div><p class="ask">הרמה שלך</p><h2>${esc(LEVELS[level])}</h2><p>${msg}</p></div>
        ${level >= 6 ? '<div class="tip"><h3>רמה יפה!</h3><p>עברת את כל השלבים. תתחיל מהחודש האחרון, ותתרגל הרבה שיחה עם המורה הפרטי ובהאזנה בנסיעה.</p></div>' : ''}
      </div>
      <div class="player__foot"><button class="btn block" data-finish>${forward || level === 0 ? 'מתחילים' : 'סגירה'}</button></div>`;
    beep(true);
    p.el.querySelector('[data-finish]').addEventListener('click', () => { applyPlacement(level, unit); closePlayer(); });
  }
  function applyPlacement(level, unit) {
    const nl = nextLesson();
    const cur = nl ? nl.unit : COURSE.length;
    S.placed = { date: today(), level, unit };
    if (unit > cur) {
      LESSONS.filter(L => L.unit < unit).forEach(L => { if (!S.done[L.id]) S.done[L.id] = 'placed'; });
      // הביטויים של השבועות שדילגת עליהם נכנסים לחזרות, מפוזרים על פני הימים הבאים
      const ids = shuffle(Object.keys(CARDS).filter(id => CARDS[id].unit < unit && !(S.cards[id] && S.cards[id].box)));
      const per = Math.max(6, Math.ceil(ids.length / 60));
      ids.forEach((id, k) => { S.cards[id] = { box: 2, right: 1, wrong: 0, due: addDays(today(), 1 + Math.floor(k / per)), last: today() }; });
    }
    save();
  }

  function startReview() {
    const due = shuffle(dueCards()).slice(0, 20);
    if (!due.length) { toast('אין חזרות שמחכות כרגע'); return; }
    const kinds = SR ? ['speak', 'speak', 'listen', 'build'] : ['listen', 'build', 'speak'];
    const steps = [
      { t: 'intro', html: `<h2 class="he-big">חזרה: ${due.length} ביטויים</h2><div class="card"><p>ביטויים שלמדת וכדאי לרענן עכשיו, לפני שהם נשכחים. מה שתדע יחזור רק בעוד כמה ימים, ומה שקשה יחזור כבר מחר.</p><p>ביטויים חדשים תמיד תגיד בעצמך מעברית. נתקעת? יש כפתור רמז.</p></div>` },
      ...due.map(id => ({ t: 'quiz', id, kind: (S.cards[id].box || 0) <= 2 ? 'speak' : pick(kinds) })),
      { t: 'done' }
    ];
    openPlayer({ title: 'חזרה', steps, review: true, daily: true, pool: poolFor(due) });
  }

  // המשפטים מיום הלימוד האחרון: אומרים כל אחד לבד מעברית, לפני שיעור חדש
  function ydayInfo() {
    const dates = Object.values(S.done).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < today()).sort();
    const d = dates[dates.length - 1];
    if (!d || dayDiff(d, today()) > 3) return null;
    const ids = [...new Set(LESSONS.filter(L => S.done[L.id] === d && L.cards).flatMap(L => L.cards))].filter(id => CARDS[id] && S.cards[id] && S.cards[id].box > 0);
    if (!ids.length) return null;
    return { ids, title: d === addDays(today(), -1) ? 'המשפטים של אתמול' : 'המשפטים מהשיעור הקודם' };
  }
  function startYday() {
    const Y = ydayInfo();
    if (!Y) return;
    const ids = shuffle(Y.ids).slice(0, 12);
    openPlayer({ title: Y.title, steps: [
      { t: 'intro', html: `<p class="ask">${Y.title}</p><h2 class="he-big">${ids.length} משפטים, דקה או שתיים</h2><div class="card"><p>רואים את המשפט בעברית, ואומרים אותו באנגלית לבד. נתקעת? לחץ על "רמז". זה בדיוק התרגול שהופך "מבין" ל"יודע להגיד".</p></div>` },
      ...ids.map(id => ({ t: 'quiz', id, kind: 'speak' })),
      { t: 'done' }
    ], review: true, yday: true, doneTitle: 'חיזקת את המשפטים מהשיעור הקודם!', pool: poolFor(ids) });
  }

  function startMissDrill() {
    const all = missIds();
    if (!all.length) { toast('אין כרגע משפטים שטעית בהם. כל הכבוד!'); return; }
    const ids = all.slice(0, 12);
    openPlayer({ title: 'המשפטים שטעיתי בהם', steps: [
      { t: 'intro', html: `<p class="ask">מתקנים טעויות</p><h2 class="he-big">${ids.length === 1 ? 'משפט אחד' : `${ids.length} משפטים`} שטעית בהם</h2><div class="card"><p>רואים בעברית, ואומרים באנגלית לבד. כל משפט שתגיד נכון בלי רמז, פעמיים בימים שונים, יוצא מהרשימה.</p></div>` },
      ...ids.map(id => ({ t: 'quiz', id, kind: 'speak' })),
      { t: 'done' }
    ], review: true, missIds: ids, doneTitle: 'תרגלת את הטעויות שלך!', pool: poolFor(ids) });
  }

  // תרגול: רק ביטויים שאתה מבין אבל עוד לא אמרת לבד. קודם מה שנכשלת בו, אחר כך עם רמז, ואז השאר
  const getIds = () => Object.keys(S.cards).filter(id => CARDS[id] && sayState(id) === 'get');
  function startGetDrill() {
    const all = getIds();
    if (!all.length) { toast('אין ביטויים שאתה רק מבין. כל הכבוד!'); return; }
    const rank = id => ({ fail: 0, hint: 1 })[S.cards[id].say] ?? 2;
    const ids = shuffle(all).sort((a, b) => rank(a) - rank(b)).slice(0, 10);
    openPlayer({ title: 'מה שאני רק מבין', steps: [
      { t: 'intro', html: `<p class="ask">מבין → יודע להגיד</p><h2 class="he-big">${ids.length} ביטויים שאתה מבין, אבל עוד לא אמרת לבד</h2><div class="card"><p>רואים בעברית, ואומרים באנגלית לבד. נתקעת? יש רמז. כל ביטוי שתגיד לבד, בלי רמז, יעבור ל"יודע להגיד".</p></div>` },
      ...ids.map(id => ({ t: 'quiz', id, kind: 'speak' })),
      { t: 'done' }
    ], review: true, getIds: ids, doneTitle: 'תרגלת את מה שאתה רק מבין!', pool: poolFor(ids) });
  }

  // תחליף מילה: לוקחים משפט שאתה מכיר, ומחליפים בו מילה אחת. ככה בונים משפטים חדשים לבד
  // u = מאיזה שבוע אפשר. base = [אנגלית, עברית, המילה בעברית שמתחלפת]. swaps = [אנגלית, עברית, המילה החדשה בעברית]
  const SWAPS = [
    { u: 1, base: ["I'm an electrician.", 'אני חשמלאי.', 'חשמלאי'], swaps: [["I'm a teacher.", 'אני מורה.', 'מורה'], ["I'm a driver.", 'אני נהג.', 'נהג'], ["I'm a student.", 'אני סטודנט.', 'סטודנט']] },
    { u: 2, base: ["It's eight o'clock.", 'השעה שמונה.', 'שמונה'], swaps: [["It's ten o'clock.", 'השעה עשר.', 'עשר'], ["It's five o'clock.", 'השעה חמש.', 'חמש'], ["It's two o'clock.", 'השעה שתיים.', 'שתיים']] },
    { u: 2, base: ["It's fifty shekels.", 'זה חמישים שקל.', 'חמישים'], swaps: [["It's twenty shekels.", 'זה עשרים שקל.', 'עשרים'], ["It's thirty shekels.", 'זה שלושים שקל.', 'שלושים'], ["It's a hundred shekels.", 'זה מאה שקל.', 'מאה']] },
    { u: 3, base: ['I like football.', 'אני אוהב כדורגל.', 'כדורגל'], swaps: [['I like music.', 'אני אוהב מוזיקה.', 'מוזיקה'], ['I like coffee.', 'אני אוהב קפה.', 'קפה'], ['I like the sea.', 'אני אוהב את הים.', 'הים']] },
    { u: 3, base: ['This is my wife.', 'זאת אשתי.', 'אשתי'], swaps: [['This is my son.', 'זה הבן שלי.', 'הבן'], ['This is my brother.', 'זה אח שלי.', 'אח'], ['This is my friend.', 'זה חבר שלי.', 'חבר']] },
    { u: 4, base: ['I wake up at six.', 'אני מתעורר בשש.', 'בשש'], swaps: [['I wake up at seven.', 'אני מתעורר בשבע.', 'בשבע'], ['I wake up at five.', 'אני מתעורר בחמש.', 'בחמש'], ['I wake up at eight.', 'אני מתעורר בשמונה.', 'בשמונה']] },
    { u: 4, base: ['I drink coffee.', 'אני שותה קפה.', 'קפה'], swaps: [['I drink tea.', 'אני שותה תה.', 'תה'], ['I drink water.', 'אני שותה מים.', 'מים'], ['I drink milk.', 'אני שותה חלב.', 'חלב']] },
    { u: 5, base: ['Where are my keys?', 'איפה המפתחות שלי?', 'המפתחות'], swaps: [['Where are my shoes?', 'איפה הנעליים שלי?', 'הנעליים'], ['Where are my glasses?', 'איפה המשקפיים שלי?', 'המשקפיים'], ['Where are my kids?', 'איפה הילדים שלי?', 'הילדים']] },
    { u: 6, base: ["I don't eat fish.", 'אני לא אוכל דגים.', 'דגים'], swaps: [["I don't eat meat.", 'אני לא אוכל בשר.', 'בשר'], ["I don't eat eggs.", 'אני לא אוכל ביצים.', 'ביצים'], ["I don't eat bread.", 'אני לא אוכל לחם.', 'לחם']] },
    { u: 6, base: ['Can you pass the salt?', 'אתה יכול להעביר את המלח?', 'המלח'], swaps: [['Can you pass the water?', 'אתה יכול להעביר את המים?', 'המים'], ['Can you pass the bread?', 'אתה יכול להעביר את הלחם?', 'הלחם'], ['Can you pass the sugar?', 'אתה יכול להעביר את הסוכר?', 'הסוכר']] },
    { u: 7, base: ['A table for two, please.', 'שולחן לשניים, בבקשה.', 'לשניים'], swaps: [['A table for four, please.', 'שולחן לארבעה, בבקשה.', 'לארבעה'], ['A table for three, please.', 'שולחן לשלושה, בבקשה.', 'לשלושה'], ['A table for six, please.', 'שולחן לשישה, בבקשה.', 'לשישה']] },
    { u: 8, base: ['I need milk and bread.', 'אני צריך חלב ולחם.', 'לחם'], swaps: [['I need milk and eggs.', 'אני צריך חלב וביצים.', 'ביצים'], ['I need milk and sugar.', 'אני צריך חלב וסוכר.', 'סוכר'], ['I need milk and coffee.', 'אני צריך חלב וקפה.', 'קפה']] },
    { u: 9, base: ['Do you have it in black?', 'יש לך את זה בשחור?', 'בשחור'], swaps: [['Do you have it in white?', 'יש לך את זה בלבן?', 'בלבן'], ['Do you have it in blue?', 'יש לך את זה בכחול?', 'בכחול'], ['Do you have it in red?', 'יש לך את זה באדום?', 'באדום']] },
    { u: 9, base: ["It's hot today.", 'חם היום.', 'חם'], swaps: [["It's cold today.", 'קר היום.', 'קר'], ["It's nice today.", 'נעים היום.', 'נעים'], ["It's rainy today.", 'גשום היום.', 'גשום']] },
    { u: 10, base: ['Excuse me, where is the train station?', 'סליחה, איפה תחנת הרכבת?', 'תחנת הרכבת'], swaps: [['Excuse me, where is the bus station?', 'סליחה, איפה תחנת האוטובוס?', 'תחנת האוטובוס'], ['Excuse me, where is the bank?', 'סליחה, איפה הבנק?', 'הבנק'], ['Excuse me, where is the beach?', 'סליחה, איפה החוף?', 'החוף']] },
    { u: 11, base: ['I have a headache.', 'כואב לי הראש.', 'הראש'], swaps: [['I have a stomachache.', 'כואבת לי הבטן.', 'הבטן'], ['I have a toothache.', 'כואבת לי השן.', 'השן'], ['I have a backache.', 'כואב לי הגב.', 'הגב']] },
    { u: 12, base: ['Yesterday I worked a lot.', 'אתמול עבדתי הרבה.', 'עבדתי'], swaps: [['Yesterday I slept a lot.', 'אתמול ישנתי הרבה.', 'ישנתי'], ['Yesterday I walked a lot.', 'אתמול הלכתי הרבה.', 'הלכתי'], ['Yesterday I ate a lot.', 'אתמול אכלתי הרבה.', 'אכלתי']] },
    { u: 12, base: ['I went to the beach.', 'הלכתי לחוף.', 'לחוף'], swaps: [['I went to the store.', 'הלכתי לחנות.', 'לחנות'], ['I went to the park.', 'הלכתי לפארק.', 'לפארק'], ['I went to the doctor.', 'הלכתי לרופא.', 'לרופא']] },
    { u: 13, base: ["Let's meet at eight.", 'בוא ניפגש בשמונה.', 'בשמונה'], swaps: [["Let's meet at nine.", 'בוא ניפגש בתשע.', 'בתשע'], ["Let's meet at seven.", 'בוא ניפגש בשבע.', 'בשבע'], ["Let's meet at ten.", 'בוא ניפגש בעשר.', 'בעשר']] },
    { u: 17, base: ["Tomorrow I'm going to work.", 'מחר אני הולך לעבוד.', 'לעבוד'], swaps: [["Tomorrow I'm going to rest.", 'מחר אני הולך לנוח.', 'לנוח'], ["Tomorrow I'm going to cook.", 'מחר אני הולך לבשל.', 'לבשל'], ["Tomorrow I'm going to travel.", 'מחר אני הולך לטייל.', 'לטייל']] },
    { u: 18, base: ["I'm a little nervous.", 'אני קצת לחוץ.', 'לחוץ'], swaps: [["I'm a little tired.", 'אני קצת עייף.', 'עייף'], ["I'm a little hungry.", 'אני קצת רעב.', 'רעב'], ["I'm a little busy.", 'אני קצת עסוק.', 'עסוק']] },
    { u: 21, base: ['This one is cheaper.', 'זה יותר זול.', 'זול'], swaps: [['This one is bigger.', 'זה יותר גדול.', 'גדול'], ['This one is better.', 'זה יותר טוב.', 'טוב'], ['This one is faster.', 'זה יותר מהיר.', 'מהיר']] },
    { u: 24, base: ["I've seen this movie.", 'ראיתי את הסרט הזה.', 'הסרט'], swaps: [["I've seen this place.", 'ראיתי את המקום הזה.', 'המקום'], ["I've seen this car.", 'ראיתי את האוטו הזה.', 'האוטו'], ["I've seen this video.", 'ראיתי את הסרטון הזה.', 'הסרטון']] }
  ];
  const learnedTop = () => learnedIds().reduce((m, id) => Math.max(m, CARDS[id].unit), 0);
  function startSwap() {
    const top = learnedTop();
    const av = SWAPS.filter(t => t.u <= top);
    if (!av.length) { toast('תעשה קודם את השיעור הראשון, ואז אפשר לתרגל.'); return; }
    // קודם מהשבועות האחרונים שלמדת, ואחר כך מהקודמים
    const tpls = [...shuffle(av.filter(t => t.u >= top - 3)), ...shuffle(av.filter(t => t.u < top - 3))].slice(0, 3);
    openPlayer({ title: 'תחליף מילה', steps: [
      { t: 'intro', html: `<p class="ask">תחליף מילה</p><h2 class="he-big">${tpls.length * 3} משפטים חדשים, ממשפטים שאתה מכיר</h2><div class="card"><p>תראה משפט שאתה כבר יודע, ואז את אותו משפט עם מילה אחת אחרת. תגיד את המשפט החדש באנגלית. ככה לומדים לבנות משפטים לבד, ולא רק לחזור על מה ששמעת.</p></div>` },
      ...tpls.flatMap(t => t.swaps.map((sw, k) => ({ t: 'swap', tpl: t, sw, k }))),
      { t: 'done' }
    ], review: true, doneTitle: 'בנית משפטים חדשים לבד!' });
  }
  function stepSwap(s) {
    const [ben, bhe, bw] = s.tpl.base, [en, he, w] = s.sw;
    let tries = 0, done = false;
    frame(`
      <p class="ask">המשפט שאתה מכיר</p>
      <div class="swap-base"><button class="en" data-say="${esc(ben)}">${esc(ben)}</button><small>${esc(bhe)}</small></div>
      <p class="swap-chip">במקום <b>${esc(bw)}</b> תגיד <b class="new">${esc(w)}</b></p>
      <h2 class="he-big">${esc(he)}</h2>
      ${SR ? `${micBlock('לחץ ותגיד באנגלית')}<div data-result></div>` : '<div class="card center"><p>תגיד את המשפט החדש בקול באנגלית, ואז לחץ "הצג תשובה".</p></div>'}
      <div data-reveal></div>
    `, SR ? `<button class="link-btn" data-giveup style="width:100%">לא יודע, תראה לי</button>` : '<button class="btn block" data-show>הצג תשובה</button>');
    if (s.k === 0) speak(ben);
    const finish = ok => {
      if (done) return; done = true;
      player.answered++; if (ok) player.correct++;
      if (ok) beep(true);
      $('[data-reveal]').innerHTML = `<div class="phrase"><span class="en">${esc(en)}</span></div>`;
      speak(en);
      $('.player__foot').innerHTML = nextBtn(player.i + 1 < player.steps.length - 1 ? 'הבא' : 'סיום');
      wireNext();
    };
    if (SR) {
      $('[data-mic]').addEventListener('click', () => runMic(en, res => {
        if (done) return;
        tries++;
        $('[data-result]').innerHTML = resultHtml(en, res);
        if (passed(res)) finish(true);
        else if (tries >= 3) finish(false);
        else { $('[data-mic-label]').textContent = `נסה שוב (ניסיון ${tries + 1} מתוך 3)`; setTimeout(() => speak(en, { slow: true }), 600); }
        if (!done && tries >= 1) {
          $('[data-result]').insertAdjacentHTML('beforeend', trustHtml(en, 'data-trust-say'));
          $('[data-trust-say]').addEventListener('click', () => finish(true));
        }
      }));
      $('[data-giveup]').addEventListener('click', () => finish(false));
    } else $('[data-show]').addEventListener('click', () => finish(true));
  }

  // חזרה של 2 דקות: 5 ביטויים, קודם מה שמחכה לחזרה ומה שקשה
  function startQuick() {
    const learned = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box > 0);
    if (!learned.length) { toast('עוד אין ביטויים לחזור עליהם. מתחילים בשיעור הראשון.'); return; }
    const hard = learned.filter(id => cardState(id) === 'hard');
    const ids = [...new Set([...shuffle(dueCards()), ...shuffle(hard), ...shuffle(learned)])].slice(0, 5);
    const kinds = SR ? ['speak', 'listen', 'speak', 'build', 'listen'] : ['listen', 'build', 'listen', 'build', 'speak'];
    openPlayer({ title: 'חזרה של 2 דקות', steps: [...ids.map((id, i) => ({ t: 'quiz', id, kind: (S.cards[id].box || 0) <= 2 ? 'speak' : kinds[i] })), { t: 'done' }], review: true, doneTitle: 'עוד 2 דקות של אנגלית!', pool: poolFor(ids) });
  }

  // חזרה על השיעורים האחרונים: רק מה שלמדת בשלושת השיעורים האחרונים, כדי שהחדש ייכנס טוב
  function recentLessons() {
    const idx = new Map(LESSONS.map((L, i) => [L.id, i]));
    return LESSONS.filter(L => (L.kind === 'learn' || L.kind === 'words') && S.done[L.id] && L.cards && L.cards.length)
      .sort((a, b) => S.done[a.id] === S.done[b.id] ? idx.get(a.id) - idx.get(b.id) : S.done[a.id] < S.done[b.id] ? -1 : 1)
      .slice(-3);
  }
  const lessonName = L => L.kind === 'words' ? `המילים של שבוע ${L.unit}` : `שבוע ${L.unit}, שיעור ${L.k}`;
  function startRecent() {
    const ls = recentLessons();
    const ids = [...new Set(ls.flatMap(L => L.cards))].filter(id => CARDS[id]);
    if (!ids.length) { toast('עוד אין שיעורים לחזור עליהם. מתחילים בשיעור הראשון.'); return; }
    // קודם מה שקשה לך ומה שעוד לא נאמר בקול, ואז השאר
    const weak = ids.filter(id => !S.cards[id] || cardState(id) === 'hard' || S.cards[id].say !== 'ok');
    const pick = [...new Set([...shuffle(weak), ...shuffle(ids)])].slice(0, 8);
    const kinds = SR ? ['speak', 'listen', 'speak', 'build'] : ['listen', 'build', 'listen', 'speak'];
    openPlayer({ title: 'חזרה על השיעורים האחרונים', steps: [
      { t: 'intro', html: `<p class="ask">חזרה על השיעורים האחרונים</p><h2 class="he-big">${pick.length} ביטויים מ${ls.length === 1 ? 'השיעור האחרון' : `-${ls.length} השיעורים האחרונים`}</h2><div class="card"><p>${ls.map(lessonName).join(' · ')}</p><p>רק מה שלמדת עכשיו, כדי שזה ייכנס טוב.</p></div>` },
      ...shuffle(pick).map((id, i) => ({ t: 'quiz', id, kind: ((S.cards[id] || {}).box || 0) <= 2 && SR ? 'speak' : kinds[i % kinds.length] })),
      { t: 'done' }], review: true, doneTitle: 'החדש נכנס עוד קצת!', pool: poolFor(ids) });
  }

  // המשפטים שלי: משפטים חדשים נלמדים, ואז תרגול על הכל
  function startMine() {
    const ids = (S.mine || []).map(m => m.id).filter(id => CARDS[id]);
    if (!ids.length) return;
    const fresh = ids.filter(id => !(S.cards[id] && S.cards[id].box)).slice(0, 8);
    const old = shuffle(ids.filter(id => !fresh.includes(id))).slice(0, Math.max(3, 10 - fresh.length));
    const kinds = SR ? ['speak', 'listen', 'build'] : ['listen', 'build', 'speak'];
    const quiz = shuffle([...fresh, ...old]).map((id, i) => ({ t: 'quiz', id, kind: kinds[i % 3] }));
    const steps = [
      { t: 'intro', html: `<p class="ask">המשפטים שלי</p><h2 class="he-big">${fresh.length ? `${fresh.length} משפטים חדשים, ואז תרגול` : 'תרגול על המשפטים שלך'}</h2><div class="card"><p>אלה משפטים שאתה באמת אומר. תגיד כל אחד בקול, כמו שהיית אומר אותו ללקוח או לחבר.</p></div>` },
      ...fresh.map(id => ({ t: 'learn', id })),
      ...quiz,
      { t: 'done' }
    ];
    openPlayer({ title: 'המשפטים שלי', steps, review: true, learnList: fresh, doneTitle: 'תרגלת את המשפטים שלך!', pool: [...new Set([...ids, ...unitCards(curUnit())])] });
  }

  // ---------- ההגייה שלי ----------
  // מילה "קשה" = לא זוהתה לפחות פעמיים, ויותר משליש מהפעמים. כשמצליחים בה כמה פעמים, היא יוצאת מהרשימה
  const hardSay = () => Object.entries(S.pron || {}).filter(([w, [m, ok]]) => m >= 2 && m * 2 > ok)
    .sort((a, b) => (b[1][0] * 2 - b[1][1]) - (a[1][0] * 2 - a[1][1])).slice(0, 12).map(([w, r]) => ({ w, miss: r[0], ok: r[1] }));
  function firstTry(weeksAgo = 0) {
    let t = 0, ok = 0;
    for (let i = 0; i < 7; i++) { const x = (S.pronDays || {})[addDays(today(), -(i + 7 * weeksAgo))]; if (x) { t += x[0]; ok += x[1]; } }
    return { t, ok, pct: t ? Math.round(ok / t * 100) : null };
  }
  const wordHe = w => { const c = Object.values(CARDS).find(c => c.word && c.en.toLowerCase() === w); return c ? c.he : ''; };
  // משפט קצר שיש בו את המילה, עדיף מהשבועות שכבר למדת
  function sentenceFor(w) {
    const lim = curUnit();
    const all = [];
    Object.values(CARDS).forEach(c => {
      if (c.mine) return;
      [[c.en, c.he], c.word ? [c.ex, c.exHe] : null].forEach(x => {
        if (!x || !x[0]) return;
        const T = tokens(x[0]);
        if (T.includes(w) && T.length >= 2 && T.length <= 8) all.push({ en: x[0], he: x[1], n: T.length, old: c.unit && c.unit <= lim });
      });
    });
    const pool = all.filter(x => x.old).length ? all.filter(x => x.old) : all;
    pool.sort((a, b) => a.n - b.n);
    return pick(pool.slice(0, 6)) || null;
  }
  const markWord = (en, w) => en.split(/(\s+)/).map(x => tokens(x).includes(w) ? `<mark>${esc(x)}</mark>` : esc(x)).join('');
  function startPronDrill() {
    const words = hardSay().slice(0, 6);
    const steps = words.map(x => { const sn = sentenceFor(x.w); return sn ? { t: 'sndsay', en: sn.en, he: sn.he, focus: x.w } : null; }).filter(Boolean);
    if (!steps.length) { toast('עוד אין מילים קשות. כל הכבוד!'); return; }
    openPlayer({ title: 'המילים הקשות שלי', steps: [
      { t: 'intro', html: `<p class="ask">2 דקות</p><h2 class="he-big">המילים שהכי קשה לך להגיד</h2><div class="card"><p>כל מילה בתוך משפט קצר. קודם תקשיב, אחר כך תגיד לאט, ותשים לב למילה המודגשת. אם הטלפון לא מבין, הקלט את עצמך והשווה לדובר.</p></div>
        <div class="chips">${words.map(x => `<button class="chip" data-say="${esc(x.w)}"><bdi class="en">${esc(x.w)}</bdi></button>`).join('')}</div>` },
      ...steps, { t: 'done' }
    ], review: true, doneTitle: 'תרגלת את המילים הקשות!' });
  }
  const SHORT_SAY = [
    ['Tell her I said hi.', 'תגיד לה שאמרתי שלום.', 'her'],
    ['I saw him yesterday.', 'ראיתי אותו אתמול.', 'him'],
    ['Give them the keys.', 'תן להם את המפתחות.', 'them'],
    ['Their car is outside.', 'האוטו שלהם בחוץ.', 'their'],
    ['His phone is off.', 'הטלפון שלו כבוי.', 'his'],
    ['They live here.', 'הם גרים פה.', 'they'],
    ['Is this yours?', 'זה שלך?', 'this'],
    ['I like that one.', 'אני אוהב את ההוא.', 'that'],
    ['Come with me.', 'בוא איתי.', 'with'],
    ['Where is she?', 'איפה היא?', 'where'],
    ['I called her and she called them.', 'התקשרתי אליה, והיא התקשרה אליהם.', 'her'],
    ['We will help him.', 'אנחנו נעזור לו.', 'him']
  ];
  function startShortDrill() {
    const list = shuffle(SHORT_SAY).slice(0, 8);
    openPlayer({ title: 'מילים קצרות', steps: [
      { t: 'intro', html: `<p class="ask">מילים קצרות</p><h2 class="he-big">her, him, them, their</h2><div class="card"><p>המילים הקטנות האלה נמצאות כמעט בכל משפט, ויש בהן שני צלילים שקשים לדוברי עברית:</p>
        <p><b>צליל H בהתחלה</b>, כמו ב-<bdi class="en">her, him, his</bdi>: נשיפה ברורה, כמו ה׳ שלא בולעים.</p><p><b>צליל TH</b>, כמו ב-<bdi class="en">them, their, this</bdi>: קצה הלשון בין השיניים.</p>
        <p>אל תגיד מילה אחת לבד. תגיד את כל המשפט, ככה הטלפון מבין הכי טוב.</p></div>` },
      ...list.map(([en, he, w]) => ({ t: 'sndsay', en, he, focus: w })),
      { t: 'done' }
    ], review: true, doneTitle: 'תרגלת מילים קצרות!' });
  }
  function viewSay() {
    const now = firstTry(0), prev = firstTry(1), hard = hardSay();
    const diff = now.pct != null && prev.pct != null ? now.pct - prev.pct : null;
    return `
      <header class="top"><div><small>מה הטלפון מבין, ומה עוד לחזק</small><h1>ההגייה שלי</h1></div><a class="back" href="#/home" aria-label="חזרה">${icon('back')}</a></header>
      <section class="card meter">
        <h3>הטלפון הבין אותך בניסיון הראשון</h3>
        ${now.pct == null ? '<p>עוד אין נתונים. תעשה שיעור עם המיקרופון, והמדד יתחיל להתמלא.</p>' : `
        <div class="meter__row"><b class="meter__pct">${now.pct}%</b><span>${now.ok} מתוך ${now.t} משפטים, ב-7 הימים האחרונים</span></div>
        <div class="bar"><i style="width:${now.pct}%"></i></div>
        <p class="meter__cmp">${diff == null ? 'בשבוע הבא תראה כאן השוואה לשבוע הזה.' : diff > 0 ? `<b>עלייה של ${diff}%</b> מהשבוע שעבר (${prev.pct}%). ההגייה שלך משתפרת!` : diff < 0 ? `ירידה של ${-diff}% מהשבוע שעבר (${prev.pct}%). זה קורה כשהחומר נהיה קשה יותר. תמשיך לתרגל.` : `כמו בשבוע שעבר (${prev.pct}%).`}</p>`}
      </section>
      <section class="card">
        <h3>המילים שהכי קשה לי להגיד</h3>
        ${hard.length ? `<p>מילים שהטלפון לא זיהה כמה פעמים. לחץ על מילה כדי לשמוע אותה לאט.</p>
        <div class="list hardsay">${hard.map(x => `<button class="item" data-say-slow="${esc(x.w)}">
          <span class="badge">${icon('speaker')}</span>
          <span class="item__main"><b class="en">${esc(x.w)}</b><small>${wordHe(x.w) ? `${esc(wordHe(x.w))} · ` : ''}לא זוהתה ${x.miss} מתוך ${x.miss + x.ok}</small></span></button>`).join('')}</div>
        <button class="btn block" data-pron-drill style="margin-top:12px">${icon('mic')} תרגול 2 דקות על המילים</button>`
        : '<p>עוד אין מילים כאלה. כשהטלפון לא יזהה מילה כמה פעמים, היא תופיע כאן, ותוכל לתרגל אותה.</p>'}
      </section>
      <section class="card">
        <h3>מילים קצרות</h3>
        <p>מילים קטנות כמו <bdi class="en">her, him, them</bdi> מופיעות כמעט בכל משפט, ויש בהן צלילים שקשים לדוברי עברית.</p>
        <button class="btn ghost block" data-short-drill style="margin-top:12px">${icon('mic')} תרגול מילים קצרות</button>
      </section>
      <section class="tip"><h3>טיפ</h3><p>בכל תרגול יש כפתור "הקלט ושמע את עצמך מול הדובר". זו הדרך הכי טובה לשמוע מה שונה, גם כשהטלפון לא מבין אותך.</p></section>`;
  }

  // צלילים: הסבר, הבחנה בין זוגות מילים, ומשפטים בקול
  function startSound(key) {
    const x = SOUNDS.find(o => o.key === key);
    if (!x) return;
    const pairsHtml = x.pairs.map(([a, b, ha, hb]) => `<div class="pair"><button class="pair__w" data-say="${esc(a)}"><span class="en">${esc(a)}</span><small>${esc(ha)}</small></button><button class="pair__w" data-say="${esc(b)}"><span class="en">${esc(b)}</span><small>${esc(hb)}</small></button></div>`).join('');
    const rounds = [...shuffle(x.pairs), ...shuffle(x.pairs).slice(0, 2)].map(pr => ({ t: 'snd', pair: pr, pick: Math.random() < 0.5 ? 0 : 1 }));
    const steps = [
      { t: 'intro', html: `<p class="ask">צליל</p><h2 class="he-big">${esc(x.title)}</h2><div class="card"><p>${mix(x.why)}</p></div>
        <div class="card how">${x.how.map(([l, t]) => `<p><b class="en">${esc(l)}</b> ${mix(t)}</p>`).join('')}</div>` },
      { t: 'intro', html: `<p class="ask">מקשיבים</p><h2 class="he-big">לחץ על כל מילה, ושמע את ההבדל</h2><div class="pairs">${pairsHtml}</div><p class="note">אפשר ללחוץ כמה פעמים שרוצים. אחרי זה בוחן קצר.</p>` },
      ...rounds,
      { t: 'intro', html: `<h2 class="he-big">עכשיו אתה</h2><div class="card"><p>3 משפטים עם הצליל. תגיד כל אחד בקול, לאט, ותשים לב לפה.</p></div>` },
      ...x.say.map(([en, he]) => ({ t: 'sndsay', en, he })),
      { t: 'done' }
    ];
    openPlayer({ title: x.title, steps, review: true, snd: key, doneTitle: 'תרגלת את הצליל!' });
  }
  function stepSnd(s) {
    const p = player;
    const [a, b, ha, hb] = s.pair;
    const w = s.pick ? b : a;
    frame(`
      <p class="ask">איזו מילה שמעת?</p>
      <div class="speak-row" style="margin:18px 0 26px">
        <button class="icon-btn big" data-say="${esc(w)}" aria-label="השמע שוב">${icon('speaker')}</button>
        <button class="icon-btn" data-say="${esc(w)}" data-slow aria-label="השמע לאט">${icon('slow')}</button>
      </div>
      <div class="options two" dir="ltr">${[[a, ha], [b, hb]].map(([x, h], i) => `<button class="opt en" data-o="${i}">${esc(x)}<small>${esc(h)}</small></button>`).join('')}</div>
    `, '');
    speak(w);
    p.el.querySelectorAll('[data-o]').forEach(btn => btn.addEventListener('click', () => {
      const ok = +btn.dataset.o === s.pick;
      p.el.querySelectorAll('[data-o]').forEach(o => { o.disabled = true; if (+o.dataset.o === s.pick) o.classList.add('right'); });
      if (!ok) btn.classList.add('wrong');
      p.answered++; if (ok) p.correct++;
      beep(ok);
      const foot = $('.player__foot');
      foot.className = 'player__foot ' + (ok ? 'ok' : 'bad');
      foot.innerHTML = `<div class="fb">${icon(ok ? 'check' : 'x')}<div><b>${ok ? pick(['נכון!', 'בדיוק!', 'אוזן טובה!']) : 'לא נורא, ההבדל עדין.'}</b><span class="en">${esc(w)}</span><small>לחץ כדי לשמוע שוב את שתי המילים:</small>
        <div class="row" style="margin-top:8px"><button class="btn ghost small" data-cmp="${esc(a)}">${esc(a)}</button><button class="btn ghost small" data-cmp="${esc(b)}">${esc(b)}</button></div></div></div>${nextBtn()}`;
      foot.querySelectorAll('[data-cmp]').forEach(c => c.addEventListener('click', () => speak(c.dataset.cmp, { slow: true })));
      wireNext();
      foot.querySelector('[data-next]').focus();
    }));
  }
  function stepSndSay(s) {
    const p = player;
    let first = true;
    frame(`
      <p class="ask">תגיד בקול</p>
      <div class="phrase"><span class="en">${s.focus ? markWord(s.en, s.focus) : esc(s.en)}</span><div class="he">${esc(s.he)}</div></div>
      ${s.focus && wordTip(s.focus) ? `<div class="fix__mouth" style="margin-top:12px"><b>איך אומרים <bdi class="en">${esc(s.focus)}</bdi></b><p>${esc(wordTip(s.focus)[0])}</p></div>` : ''}
      <div class="speak-row">
        <button class="icon-btn big" data-say="${esc(s.en)}" aria-label="השמע">${icon('speaker')}</button>
        <button class="icon-btn" data-say="${esc(s.en)}" data-slow aria-label="השמע לאט">${icon('slow')}</button>
      </div>
      ${SR ? `${micBlock(undefined, s.en)}<div data-result></div>` : '<p class="card center">הקשב, ותגיד את המשפט בקול פעמיים.</p>'}
    `, nextBtn('הבא'));
    wireNext();
    speak(s.en);
    const mic = $('[data-mic]');
    if (mic) mic.addEventListener('click', () => runMic(s.en, res => {
      const ok = passed(res, 0.7);
      if (first) { p.answered++; if (ok) p.correct++; first = false; }
      beep(ok);
      $('[data-result]').innerHTML = resultHtml(s.en, res, 0.7);
      if (!ok) setTimeout(() => speak(s.en, { slow: true }), 600);
    }, 0.7));
  }

  function startDialog(L, hard = false) {
    const d = COURSE[L.unit - 1].dialog;
    const warm = hard ? [] : warmup(4);
    const steps = [
      ...(warm.length ? [warmIntro(warm.length), ...warm] : []),
      { t: 'intro', html: `<p class="ask">שיחה · שבוע ${L.unit}</p><h2 class="he-big">${esc(d.title)}</h2><div class="card"><p>${hard
        ? 'הפעם בלי רמזים באנגלית. רואים רק מה צריך להגיד בעברית, ואומרים את זה באנגלית.'
        : `אתה תשמע את ${esc(d.partner)}, ותענה בקול. אם נתקעת, יש כפתור רמז. לא צריך להיות מושלם, העיקר לדבר.`}</p></div>` },
      ...d.lines.map((_, i) => ({ t: 'line', i })),
      { t: 'done' }
    ];
    openPlayer({ title: lessonTitle(L), steps, lesson: L, dialog: d, hard, pool: warm.length ? poolFor(warm.map(w => w.id)) : [] });
  }

  function frame(body, foot = '', footCls = '') {
    const p = player;
    const total = p.steps.length - 1;
    const pct = Math.min(100, Math.round(p.i / total * 100));
    p.el.innerHTML = `
      <div class="player__top"><button class="x" data-close aria-label="סגירה">${icon('x')}</button><div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div>
      <div class="player__body">${body}</div>
      <div class="player__foot ${footCls}">${foot}</div>`;
    p.el.querySelector('[data-close]').addEventListener('click', () => {
      if (p.answered > 0 && p.steps[p.i].t !== 'done' && !confirm('לצאת מהשיעור? מה שכבר תרגלת נשמר, אבל השיעור לא יסומן כגמור.')) return;
      closePlayer();
    });
    p.el.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say, { slow: b.hasAttribute('data-slow'), partner: b.hasAttribute('data-partner') })));
  }
  const $ = sel => player.el.querySelector(sel);
  function next() { stopListening(); player.i++; step(); }
  function nextBtn(label = 'המשך') { return `<button class="btn block" data-next>${label}</button>`; }
  function wireNext() { const b = $('[data-next]'); if (b) b.addEventListener('click', next); }

  function step() {
    const p = player;
    const s = p.steps[p.i];
    if (!s) return closePlayer();
    p.el.querySelector('.player__body')?.scrollTo?.(0, 0);
    if (s.t === 'intro') { frame(s.html, nextBtn('יאללה')); wireNext(); return; }
    if (s.t === 'learn') return stepLearn(s);
    if (s.t === 'quiz') return ({ listen: stepListen, build: CARDS[s.id].word ? stepPick : stepBuild, pick: stepPick, speak: stepSpeak })[s.kind](s);
    if (s.t === 'ptest') return stepTest();
    if (s.t === 'line') return stepLine(s);
    if (s.t === 'snd') return stepSnd(s);
    if (s.t === 'swap') return stepSwap(s);
    if (s.t === 'sndsay') return stepSndSay(s);
    if (s.t === 'done') return stepDone();
  }

  // כפתור מיקרופון משותף
  const CAN_REC = !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  function micBlock(label = 'לחץ ותגיד בקול', recTarget = '') {
    setTimeout(ear2Warm, 0); // האוזן השנייה מתחילה להיטען כבר עכשיו, כדי שתהיה מוכנה כשתדבר
    return `<button class="mic" data-mic><span class="ring">${icon('mic')}</span><span data-mic-label>${label}</span></button><p class="heard" data-heard aria-live="polite"></p>
      ${recTarget && CAN_REC ? `<button class="rec-btn" data-rec="${esc(recTarget)}">${icon('headphones')}<span data-rec-label>הקלט ושמע את עצמך מול הדובר</span></button>` : ''}`;
  }
  // מקליטים אותך, משמיעים לך את ההקלטה, ומיד אחריה את הדובר. ככה שומעים לבד מה שונה
  let recSelf = null;
  async function recordSelf(b) {
    const lbl = b.querySelector('[data-rec-label]');
    if (recSelf) { recSelf.stop(); return; }
    stopListening();
    if (TTS) ttsStop();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { lbl.textContent = 'צריך לאשר גישה למיקרופון'; return; }
    const mr = new MediaRecorder(stream);
    const chunks = [];
    let cancelled = false;
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const timer = setTimeout(() => recSelf && recSelf.stop(), 8000);
    recSelf = { stop: () => { if (mr.state === 'recording') mr.stop(); }, cancel: () => { cancelled = true; if (mr.state === 'recording') mr.stop(); } };
    b.classList.add('on');
    lbl.textContent = 'מקליט... תגיד את המשפט ולחץ כשסיימת';
    mr.onstop = () => {
      clearTimeout(timer);
      recSelf = null;
      stream.getTracks().forEach(t => t.stop());
      b.classList.remove('on');
      if (cancelled || !b.isConnected) return;
      if (!chunks.length) { lbl.textContent = 'לא הוקלט כלום. לחץ ונסה שוב'; return; }
      const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
      const a = new Audio(url);
      b.classList.add('play');
      lbl.textContent = 'ככה אתה נשמע...';
      let went = false;
      const after = () => {
        if (went) return; went = true;
        URL.revokeObjectURL(url);
        if (!b.isConnected) return;
        lbl.textContent = 'וככה הדובר...';
        setTimeout(() => speak(b.dataset.rec).then(() => { b.classList.remove('play'); if (b.isConnected) lbl.textContent = 'הקלט שוב והשווה'; }), 300);
      };
      a.onended = after;
      a.onerror = after;
      a.play().catch(after);
    };
    mr.start();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-rec]'); if (b) recordSelf(b); });
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-tt-mark]')) return;
    plog('*** סימון: שמעתי חצי משפט ***');
    toast('סימנתי. אחרי כמה סימונים, לחץ "העתק דוח הקראה" ותדביק בצ\'אט.');
    if (!app.querySelector('[data-plog-copy]')) { const b = document.createElement('button'); b.className = 'deck__copy'; b.dataset.plogCopy = ''; b.textContent = 'העתק דוח הקראה בשביל Claude'; e.target.closest('[data-tt-mark]').after(b); }
  });
  document.addEventListener('click', async e => {
    if (!e.target.closest('[data-plog-copy]')) return;
    if (await copyText(ttReport())) toast('הועתק! עכשיו בצ\'אט עם Claude: לחיצה ארוכה בתיבת ההודעה, "הדבק", ושלח.');
    else { location.hash = '#/ttstest'; toast('לא הצלחתי להעתיק לבד. לחץ כאן על "העתק את הדוח מהפודקאסט".'); }
  });

  // אחרי 3 ניסיונות שלא זוהו: אפשר להגיד "אמרתי נכון" ולהמשיך. המשפט נכנס לחזרה של מחר
  function markHard(target) {
    Object.keys(CARDS).filter(id => CARDS[id].en === target || CARDS[id].ex === target).forEach(id => {
      const c = S.cards[id] || (S.cards[id] = { box: 1, right: 0, wrong: 0, due: today(), last: today() });
      if (!c.box) c.box = 1;
      c.wrong = Math.max(2, c.wrong || 0);
      c.due = addDays(today(), 1);
    });
    save();
  }
  const trustHtml = (target, attr) => `<div class="trust"><p>הטלפון לא תמיד מזהה מבטא. שמע את עצמך מול הדוברת, ואם זה נשמע אותו דבר, ממשיכים.</p>
      ${cmpBtn(target)}<button class="btn ghost block" ${attr}>${icon('check')} אמרתי נכון, ממשיכים</button><small>בלי עונש: המשפט לא חוזר ולא נכנס לרשימות.</small></div>`;
  function trustBlock(btn, target, res, mark) {
    if (passed(res, mark)) return;
    const box = $('[data-result]');
    if (!box || box.querySelector('[data-trust]')) return;
    box.insertAdjacentHTML('beforeend', trustHtml(target, 'data-trust'));
    box.querySelector('[data-trust]').addEventListener('click', () => {
      // מבטלים את מה שנרשם כטעות בניסיונות האלה
      (btn._pm || []).forEach(w => { const r = S.pron && S.pron[w]; if (r) { r[0] = Math.max(0, r[0] - 1); r[1]++; } });
      btn._pm = [];
      if (btn._dayFail) { const x = (S.pronDays || {})[today()]; if (x) x[1]++; if (player && player.mic1) player.mic1[1]++; btn._dayFail = false; }
      save();
      toast('סומן כנכון');
      const nb = $('[data-next]');
      if (nb) nb.click();
    });
  }
  // רק כשהמשפט מוצג על המסך (לא בתרגיל "איך אומרים" ולא בשיחה בלי רמזים), כי שם טעות היא בהגייה ולא בזיכרון
  function trackPron(btn, res, mark) {
    S.pron = S.pron || {};
    const missed = new Set(res.ops.filter(o => o.op === 'del' || o.op === 'sub').map(o => o.t));
    if (res.score >= 0.3) res.T.forEach((w, k) => {
      if (IGNORE.has(w) || w === 'a') return;
      if (!res.hit[k] && !missed.has(w)) return;
      const r = S.pron[w] || (S.pron[w] = [0, 0, '']);
      if (res.okW ? res.okW[k] : res.hit[k] && !(res.near && res.near[k])) r[1]++; else { r[0]++; r[2] = today(); (btn._pm = btn._pm || []).push(w); }
    });
    if (!btn.dataset.tried) {
      btn.dataset.tried = '1';
      const ok = passed(res, mark) && (res.ear2 || !nearWords(res).length);
      const d = S.pronDays = S.pronDays || {};
      const x = d[today()] || (d[today()] = [0, 0]);
      x[0]++; if (ok) x[1]++; else btn._dayFail = true;
      if (player) { player.mic1 = player.mic1 || [0, 0]; player.mic1[0]++; if (ok) player.mic1[1]++; }
    }
    save();
  }
  // אמרת את ההתחלה נכון, והסוף חסר לגמרי = כנראה עצרת לחשוב באמצע
  function cutShort(res) {
    const real = res.hit.map((h, k) => IGNORE.has(res.T[k]) ? null : h); // שמות (Netanel...) לא נחשבים
    const last = real.lastIndexOf(true);
    const rest = real.slice(last + 1).filter(x => x !== null);
    return res.T.length >= 3 && last >= 0 && rest.length > 0 && rest.every(x => !x) && res.H.length < res.T.length;
  }
  // ---------- האוזן השנייה ----------
  // כשגוגל לא מבין מבטא, מנוע נוסף בתוך הטלפון (ear2.js) מקשיב להקלטה של אותו ניסיון ומכריע
  const ear2On = () => S.settings.ear2 === true && CAN_REC; // ניסיוני: כבוי עד שמדליקים בהגדרות
  let E2 = null, e2State = '', e2Pct = 0;
  function ear2Load() {
    if (!ear2On()) return Promise.resolve(null);
    if (!E2) {
      e2State = 'loading';
      E2 = import('./ear2.js?v=44').then(m => m.load(p => { e2Pct = p; const el = document.querySelector('[data-e2-status]'); if (el) el.textContent = `מוריד: ${p}%`; }).then(() => {
        e2State = 'ready';
        const el = document.querySelector('[data-e2-status]'); if (el) el.textContent = 'מוכנה, ושמורה בטלפון.';
        return m;
      })).catch(err => { E2 = null; e2State = 'fail'; throw err; });
    }
    return E2;
  }
  // מתחילים להוריד בפעם הראשונה שמשתמשים במיקרופון
  let e2Asked = false;
  function ear2Warm() {
    if (e2Asked || !ear2On()) return;
    e2Asked = true;
    import('./ear2.js?v=44').then(m => m.cached()).then(c => { if (!c) toast('מוריד את האוזן השנייה. פעם אחת, בערך 60 מגה.'); }).catch(() => {});
    ear2Load().catch(() => {});
  }
  const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), ms))]);
  async function ear2Hear(blob) {
    try {
      const m = await within(ear2Load(), e2State === 'ready' ? 15000 : 6000);
      return m ? await within(m.hear(blob), 25000) : [];
    } catch { return e2State === 'loading' ? null : []; }
  }
  // ההקלטה של הניסיון האחרון, בשביל "שמע אותי מול הדוברת"
  let lastRec = null;
  function setLastRec(blob) {
    if (lastRec) URL.revokeObjectURL(lastRec.url);
    lastRec = blob ? { blob, url: URL.createObjectURL(blob) } : null;
  }
  async function capStart() {
    if (!ear2On() || S.settings.micParBad) return null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream), chunks = [];
      mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.start();
      const end = () => stream.getTracks().forEach(t => t.stop());
      return {
        stream,
        stop: () => new Promise(res => {
          if (mr.state !== 'recording') { end(); return res(null); }
          mr.onstop = () => { end(); res(chunks.length ? new Blob(chunks, { type: mr.mimeType || 'audio/webm' }) : null); };
          mr.stop();
        })
      };
    } catch { return null; }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cmp-self]');
    if (!b || !lastRec) return;
    ttsStop();
    const lbl = b.querySelector('span');
    const a = new Audio(lastRec.url);
    b.disabled = true;
    if (lbl) lbl.textContent = 'ככה אתה נשמע...';
    let went = false;
    const after = () => {
      if (went) return; went = true;
      if (lbl) lbl.textContent = 'וככה הדוברת...';
      setTimeout(() => speak(b.dataset.cmpSelf).then(() => { b.disabled = false; if (lbl) lbl.textContent = 'שמע שוב: אני מול הדוברת'; }), 300);
    };
    a.onended = after; a.onerror = after;
    a.play().catch(after);
  });
  const cmpBtn = target => lastRec ? `<button class="btn ghost block" data-cmp-self="${esc(target)}">${icon('headphones')} <span>שמע אותי מול הדוברת</span></button>` : '';

  // מזהה מתי אתה מדבר ומתי שקט, מתוך ההקלטה
  function makeVad(stream) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const an = ctx.createAnalyser();
      an.fftSize = 1024;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Float32Array(an.fftSize), hist = [];
      let spoke = false, last = Date.now(), n = 0;
      const iv = setInterval(() => {
        if (ctx.state !== 'running') return;
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        n++;
        hist.push(rms); if (hist.length > 60) hist.shift();
        // רעש הרקע = מה ששקט ב-3 השניות האחרונות. דיבור = הרבה מעליו
        const floor = [...hist].sort((a, b) => a - b)[Math.floor(hist.length * 0.1)] || 0;
        if (rms > Math.max(0.012, floor * 2.5)) { spoke = true; last = Date.now(); }
      }, 50);
      return { ok: () => ctx.state === 'running' && n > 4, spoke: () => spoke, silentFor: () => Date.now() - last, close: () => { clearInterval(iv); try { ctx.close(); } catch { /* ריק */ } } };
    } catch { return null; }
  }
  // קטע אחד של גוגל: מקשיב עד שהוא עוצר
  function srSeg(onText, onStart) {
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 10;
    r.continuous = false;
    let alts = [], failed = null;
    const seen = new Set();
    const p = new Promise(res => {
      r.onresult = e => {
        const R = Array.from(e.results);
        if (!R.length) return;
        const best = R.map(x => x[0].transcript).join(' ').trim();
        onText(best);
        const last = R[R.length - 1], head = R.slice(0, -1).map(x => x[0].transcript).join(' ');
        alts = [best, ...Array.from(last).slice(1).map(a => (head + ' ' + a.transcript).trim())];
        alts.forEach(a => seen.add(a));
      };
      r.onerror = e => { failed = e.error; };
      r.onstart = () => { if (onStart) onStart(); };
      r.onend = () => res({ alts: [...new Set([...alts, ...seen])].filter(Boolean), failed });
    });
    try { r.start(); } catch (err) { return { r, p: Promise.resolve({ alts: [], failed: 'start' }) }; }
    return { r, p };
  }
  let micSess = null;
  async function listenLong(onText, onStart) {
    if (!SR) throw new Error('unsupported');
    if (TTS) ttsStop();
    stopListening();
    const cap = await capStart();
    const vad = cap && cap.stream ? makeVad(cap.stream) : null;
    const segs = [];
    let finished = false, cur = null, err = null, aborted = false;
    const t0 = Date.now();
    const show = t => onText([...segs.map(x => x.alts[0] || ''), t || ''].join(' ').replace(/\s+/g, ' ').trim());
    let doneRes;
    const done = new Promise(r => { doneRes = r; });
    const finish = () => { if (finished) return; finished = true; try { if (cur) cur.r.stop(); } catch { /* ריק */ } doneRes(); };
    micSess = { finish, abort: () => { aborted = true; try { if (cur) cur.r.abort(); } catch { /* ריק */ } finish(); } };
    const loop = (async () => {
      let first = true;
      while (!finished) {
        cur = srSeg(show, first ? onStart : null);
        first = false;
        rec = cur.r;
        const out = await cur.p;
        rec = null;
        if (out.failed && !['no-speech', 'aborted'].includes(out.failed)) { err = out.failed; finish(); break; }
        if (out.alts.length) segs.push(out);
        if (finished) break;
        // גוגל עצר. בלי הקלטה אי אפשר לדעת אם עוד מדברים, אז מסיימים כמו קודם
        if (!vad || !vad.ok() || (vad.spoke() && vad.silentFor() > 1200) || Date.now() - t0 > 20000) { finish(); break; }
        await new Promise(r => setTimeout(r, 60));
      }
    })();
    // סיימת לדבר = שקט של שנייה וחצי אחרי שדיברת
    const timer = setInterval(() => {
      if (!vad || !vad.ok()) return;
      if ((vad.spoke() && vad.silentFor() > 1500) || (!vad.spoke() && Date.now() - t0 > 9000) || Date.now() - t0 > 20000) finish();
    }, 100);
    await done;
    clearInterval(timer);
    await Promise.race([loop, new Promise(r => setTimeout(r, 2500))]);
    rec = null;
    micSess = null;
    if (vad) vad.close();
    const blob = cap ? await cap.stop() : null;
    if (err) { const e = new Error(err); e.cap = !!cap; throw e; }
    // כל הקטעים ביחד: כמה גרסאות של כל קטע, מחוברות
    let alts = [];
    for (const sg of segs) alts = alts.length ? alts.slice(0, 4).flatMap(a => sg.alts.slice(0, 4).map(b => a + ' ' + b)) : sg.alts.slice(0, 10);
    return { alts, blob: aborted ? null : blob, aborted };
  }

  async function runMic(target, onDone, trustMark = 0) {
    const btn = $('[data-mic]');
    const heardEl = $('[data-heard]');
    const lbl = $('[data-mic-label]');
    if (recSelf) recSelf.cancel();
    // לחיצה בזמן שמקשיבים = סיימתי לדבר
    if (micSess) { micSess.finish(); return; }
    if (rec) { stopListening(); return; }
    ear2Warm();
    const mark = trustMark || 0.75;
    btn.classList.add('on');
    lbl.textContent = 'רגע...';
    heardEl.textContent = '';
    try {
      const L = await listenLong(t => { heardEl.textContent = t; }, () => { lbl.textContent = 'דבר עכשיו. לחץ כשסיימת'; });
      if (L.aborted || !btn.isConnected) return;
      const alts = L.alts, blob = L.blob;
      setLastRec(blob);
      btn.classList.remove('on');
      lbl.textContent = 'לחץ ונסה שוב';
      let res = alts.length ? scoreSpeech(target, alts) : null;
      // בלי הקלטה (בטלפון שלא מאפשר): עצרת באמצע, והטלפון סגר? ממשיכים להקשיב להמשך, ומחברים
      if (!blob && res && !passed(res, mark) && cutShort(res)) {
        const said = res.heard;
        btn.classList.add('on');
        lbl.textContent = 'ממשיך להקשיב, תגיד את ההמשך';
        const more = await listen(t => { heardEl.textContent = said + ' ' + t; }).catch(() => []);
        btn.classList.remove('on');
        lbl.textContent = 'לחץ ונסה שוב';
        if (more.length) {
          const r2 = scoreSpeech(target, alts.slice(0, 4).flatMap(a => more.slice(0, 4).map(b => a + ' ' + b)));
          if (r2.score > res.score) res = r2;
        }
      }
      // גוגל לא הבין? האוזן השנייה מקשיבה לאותה הקלטה ומכריעה
      // גם כשהמשפט עבר, אבל מילה אחת אדומה או צהובה: אולי גוגל טעה דווקא בה
      const unsure = r => !r || !passed(r, mark) || r.hit.some((h, k) => !h && !IGNORE.has(r.T[k])) || nearWords(r).length;
      if (unsure(res) && blob && ear2On()) {
        lbl.textContent = 'האוזן השנייה בודקת...';
        const t2 = await ear2Hear(blob);
        lbl.textContent = 'לחץ ונסה שוב';
        const t2s = t2 || [];
        if (t2 === null) setTimeout(() => { if (heardEl.isConnected) heardEl.textContent = `האוזן השנייה עוד נטענת (${e2Pct}%). מהפעם הבאה היא תבדוק גם.`; }, 50);
        if (t2s.length) {
          const r2 = scoreSpeech(target, t2s), g = res, t2top = r2.heard;
          const clean = k => !!(g && g.hit[k] && !g.near[k]);
          const gained = r2.T.some((w, k) => r2.hit[k] && !clean(k) && !IGNORE.has(w));
          if (gained) {
            // מילה נחשבת נכונה אם אחת מהאוזניים שמעה אותה בבירור
            const hit = r2.T.map((w, k) => r2.hit[k] || clean(k) || IGNORE.has(w));
            res = { ...(g && g.score > r2.score ? g : r2), T: r2.T, hit, ear2: true, top: t2top, gTop: g ? g.top : '' };
            res.score = hit.filter(Boolean).length / Math.max(1, hit.length);
            res.okW = hit;
            res.near = r2.T.map((w, k) => hit[k] && !clean(k) && !IGNORE.has(w));
            res.ops = res.ops.filter(o => !(o.t && r2.T.includes(o.t) && hit[r2.T.indexOf(o.t)]));
          } else if (!g) res = { ...r2, ear2Top: t2top, top: t2top };
          else res.ear2Top = t2top;
        }
      }
      if (!res) { heardEl.textContent = 'לא שמעתי כלום. לחץ ודבר קרוב יותר לטלפון.'; return; }
      if (trustMark && !(player && player.hard)) trackPron(btn, res, trustMark);
      onDone(res);
      if (trustMark) trustBlock(btn, target, res, trustMark);
    } catch (err) {
      btn.classList.remove('on');
      lbl.textContent = 'לחץ ונסה שוב';
      // בטלפון הזה אי אפשר להקליט ולזהות ביחד: מוותרים על ההקלטה, ומנסים שוב
      if (err && err.cap && /audio-capture/.test(String(err.message)) && !S.settings.micParBad) {
        S.settings.micParBad = true; save();
        return runMic(target, onDone, trustMark);
      }
      heardEl.textContent = micError(err);
    }
  }
  const nearWords = res => (res.near || []).map((x, k) => x ? res.T[k] : null).filter(Boolean);
  const scoreNote = (res, mark) => res.ear2 && passed(res, mark) && res.score >= 0.95 ? 'גוגל לא הבין הכל, אבל האוזן השנייה שמעה נכון. זה נחשב נכון, והמילים בצהוב לא נרשמות כטעות.' : passed(res, mark) ? (res.score < 0.95 ? 'עבר, אבל את המילה באדום הטלפון לא שמע. לחץ עליה כדי לשמוע איך אומרים, ונסה שוב.' : nearWords(res).length ? 'עבר, אבל הטלפון לא היה בטוח במה שבצהוב. לחץ על המילה כדי לשמוע אותה, ונסה שוב.' : 'מושלם! הטלפון הבין כל מילה.') : res.score >= 0.5 ? 'כמעט! תקן את מה שאדום.' : 'עוד לא. הקשב ונסה שוב.';

  // שלב 1: לומדים ביטוי
  function stepLearn(s) {
    const c = CARDS[s.id];
    const list = player.learnList || player.lesson.cards;
    const n = list.indexOf(s.id) + 1;
    const target = c.word ? c.ex : c.en;
    frame(`
      <p class="ask">${c.word ? 'מילה חדשה' : 'ביטוי חדש'} ${n} מתוך ${list.length}</p>
      <div class="phrase">
        <span class="en">${esc(c.en)}</span>
        ${S.settings.say && c.say ? `<div class="say">${esc(c.say)}</div>` : ''}
        ${c.word ? stressLine(c.en) : ''}
        <div class="he">${esc(c.he)}</div>
        ${c.word ? `<div class="example"><button class="en" data-say="${esc(c.ex)}">${esc(c.ex)}</button><small>${esc(c.exHe)}</small></div>` : ''}
      </div>
      <div class="speak-row">
        <button class="icon-btn big" data-say="${esc(c.en)}" aria-label="השמע">${icon('speaker')}</button>
        <button class="icon-btn" data-say="${esc(c.en)}" data-slow aria-label="השמע לאט">${icon('slow')}</button>
      </div>
      ${SR ? `<p class="ask center" style="margin-top:14px">${c.word ? 'עכשיו אתה, תגיד את המשפט:' : 'עכשיו אתה:'}</p>${micBlock(undefined, target)}<div data-result></div>` : '<p class="card center">תגיד את המשפט בקול, פעמיים. זה הכי חשוב.</p>'}
      ${gramBlock(target)}
    `, nextBtn('הבא'));
    wireNext();
    const here = player.steps[player.i];
    speak(c.en).then(() => { if (c.word && player && player.steps[player.i] === here && !rec) setTimeout(() => { if (player && player.steps[player.i] === here && !rec) speak(c.ex); }, 350); });
    const mic = $('[data-mic]');
    if (mic) mic.addEventListener('click', () => runMic(target, res => {
      $('[data-result]').innerHTML = resultHtml(target, res);
      if (passed(res)) beep(true);
      else setTimeout(() => speak(target, { slow: true }), 600);
    }, 0.75));
  }

  // תוצאה של תרגיל
  function answer(id, ok, extraHtml = '') {
    const p = player;
    // רק הניסיון הראשון בכל ביטוי נספר (לציון ולחזרות). ביטוי שטעית בו חוזר פעם אחת בסוף השיעור.
    const first = !p.wrongIds.has(id);
    const kind = (p.steps[p.i] || {}).kind;
    const how = ok && p.hintFor === id ? 'hint' : kind && kind !== 'speak' ? 'passive' : '';
    if (first) { p.answered++; if (ok) p.correct++; grade(id, ok, how); }
    if (first && kind === 'speak' && S.cards[id]) { S.cards[id].say = how === 'hint' ? 'hint' : ok ? 'ok' : 'fail'; save(); }
    if (first && !p.exam && CARDS[id]) {
      if (!ok || how === 'hint') { if (p.trustFor !== id) missAdd(id, p.missIds ? 'miss' : p.review ? 'review' : 'lesson'); }
      else if (kind === 'speak' && missFix(id) && p.missIds) p.missDone = (p.missDone || 0) + 1;
      save();
    }
    if (p.exam && first) { const b = p.exam.by[CARDS[id].unit] || (p.exam.by[CARDS[id].unit] = [0, 0]); b[1]++; if (ok) b[0]++; }
    const retry = !ok && first && !p.exam;
    if (!ok) p.wrongIds.add(id);
    if (retry) {
      const s = p.steps[p.i];
      p.steps.splice(p.steps.length - 1, 0, { t: 'quiz', id, kind: s.kind === 'speak' ? 'build' : 'speak' });
    }
    beep(ok);
    const c = CARDS[id];
    const praise = pick(['מצוין!', 'יפה מאוד!', 'בדיוק!', 'כל הכבוד!']);
    const foot = $('.player__foot');
    foot.className = 'player__foot ' + (ok ? 'ok' : 'bad');
    foot.innerHTML = `<div class="fb">${icon(ok ? 'check' : 'x')}<div><b>${ok ? praise : 'כמעט. ככה אומרים:'}</b><span class="en">${esc(c.en)}</span><small>${esc(c.he)}</small>${extraHtml}</div></div>${nextBtn(retry ? 'המשך (הביטוי יחזור בסוף)' : 'המשך')}`;
    wireNext();
    const body = player.el.querySelector('.player__body');
    if (body && !body.querySelector('[data-gram]')) body.insertAdjacentHTML('beforeend', gramBlock(c.word ? c.ex : c.en, !ok));
    foot.querySelector('[data-next]').focus();
    if (!ok) speak(c.en);
  }

  // תרגיל: שומעים ובוחרים
  function stepListen(s) {
    const c = CARDS[s.id];
    const sameKind = x => !CARDS[x].word === !c.word;
    const pool = (player.pool || []).filter(x => x !== s.id && CARDS[x].he !== c.he && sameKind(x));
    const others = shuffle(pool.length >= 3 ? pool : Object.keys(CARDS).filter(x => x !== s.id && CARDS[x].unit === (c.unit || curUnit()) && sameKind(x))).slice(0, 3);
    const opts = shuffle([s.id, ...others]);
    frame(`
      <p class="ask">מה שמעת?</p>
      <div class="speak-row" style="margin:18px 0 26px">
        <button class="icon-btn big" data-say="${esc(c.en)}" aria-label="השמע שוב">${icon('speaker')}</button>
        <button class="icon-btn" data-say="${esc(c.en)}" data-slow aria-label="השמע לאט">${icon('slow')}</button>
      </div>
      <div class="options">${opts.map(id => `<button class="opt" data-opt="${id}">${esc(CARDS[id].he)}</button>`).join('')}</div>
    `, '');
    speak(c.en);
    player.el.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      const ok = b.dataset.opt === s.id;
      player.el.querySelectorAll('[data-opt]').forEach(x => { x.disabled = true; if (x.dataset.opt === s.id) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      answer(s.id, ok);
    }));
  }

  // תרגיל: רואים בעברית ובוחרים את המילה באנגלית
  function stepPick(s) {
    const c = CARDS[s.id];
    const sameKind = x => !CARDS[x].word === !c.word;
    const pool = (player.pool || []).filter(x => x !== s.id && sameKind(x) && CARDS[x].en !== c.en);
    const others = shuffle(pool.length >= 3 ? pool : Object.keys(CARDS).filter(x => x !== s.id && CARDS[x].unit === (c.unit || curUnit()) && sameKind(x))).slice(0, 3);
    const opts = shuffle([s.id, ...others]);
    frame(`
      <p class="ask">איך אומרים באנגלית?</p>
      <h2 class="he-big">${esc(c.he)}</h2>
      <div class="options" dir="ltr">${opts.map(id => `<button class="opt en" data-opt="${id}">${esc(CARDS[id].en)}</button>`).join('')}</div>
    `, '');
    player.el.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      const ok = b.dataset.opt === s.id;
      player.el.querySelectorAll('[data-opt]').forEach(x => { x.disabled = true; if (x.dataset.opt === s.id) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      speak(c.word ? `${c.en}. ${c.ex}` : c.en);
      answer(s.id, ok, c.word ? `<small class="en" dir="ltr">${esc(c.ex)}</small>` : '');
    }));
  }

  // תרגיל: מסדרים מילים
  function stepBuild(s) {
    const c = CARDS[s.id];
    const clean = w => w.replace(/[.,!?]/g, '');
    const words = c.en.split(/\s+/).map(clean).filter(Boolean);
    // מילות הסחה רק מביטויים שכבר נלמדו בשיעור או בחזרה הזו
    const src = (player.pool || []).filter(x => x !== c.id).map(x => CARDS[x]);
    const extra = shuffle([...new Set(src.flatMap(x => x.en.split(/\s+/).map(clean)))]
      .filter(w => w && !words.some(x => x.toLowerCase() === w.toLowerCase()))).slice(0, Math.min(3, Math.max(2, 8 - words.length)));
    const bank = shuffle([...words, ...extra]).map((w, i) => ({ w, i }));
    const chosen = [];
    frame(`
      <p class="ask">תרגם לאנגלית</p>
      <h2 class="he-big">${esc(c.he)}</h2>
      <div class="answer" data-answer aria-label="התשובה שלך"></div>
      <div class="bank" data-bank>${bank.map(b => `<button class="word" data-w="${b.i}">${esc(b.w)}</button>`).join('')}</div>
    `, `<button class="btn block" data-check disabled>בדיקה</button>`);
    const ans = $('[data-answer]');
    const check = $('[data-check]');
    const draw = () => {
      ans.innerHTML = chosen.map((i, k) => `<button class="word" data-a="${k}">${esc(bank[i].w)}</button>`).join('');
      player.el.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.w)));
      check.disabled = !chosen.length;
      ans.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { chosen.splice(+b.dataset.a, 1); draw(); }));
    };
    player.el.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.w;
      if (chosen.includes(i)) return;
      chosen.push(i);
      speak(bank[i].w);
      draw();
    }));
    check.addEventListener('click', () => {
      const said = chosen.map(i => bank[i].w).join(' ');
      const ok = tokens(said).join(' ') === tokens(c.en).join(' ');
      player.el.querySelectorAll('.word').forEach(b => { b.disabled = true; });
      if (ok) speak(c.en);
      answer(s.id, ok);
    });
  }

  // תרגיל: אומרים בקול
  // רמז: המילה הראשונה, ובמקום כל השאר קווים (במילה אחת: האות הראשונה)
  function hintLine(en) {
    const w = en.split(/\s+/);
    const blank = x => x.replace(/[A-Za-z]/g, '_');
    return w.length === 1 ? w[0][0] + blank(w[0].slice(1)) : [w[0], ...w.slice(1).map(blank)].join(' ');
  }
  function stepSpeak(s) {
    const c = CARDS[s.id];
    let tries = 0;
    player.hintFor = null;
    const canHint = !player.exam;
    frame(`
      <p class="ask">איך אומרים באנגלית?</p>
      <h2 class="he-big">${esc(c.he)}</h2>
      ${SR ? `${micBlock('לחץ ותגיד באנגלית')}<div data-result></div>` : '<div class="card center"><p>תגיד את זה בקול באנגלית, ואז לחץ "הצג תשובה".</p></div>'}
      <div data-reveal></div>
    `, SR ? `${canHint ? `<button class="btn ghost block" data-hint>${icon('slow')} רמז</button>` : ''}<button class="link-btn" data-giveup style="width:100%">לא יודע, תראה לי</button>`
      : `${canHint ? `<button class="btn ghost block" data-hint>${icon('slow')} רמז</button>` : ''}<button class="btn block" data-show>הצג תשובה</button>`);
    const hb = $('[data-hint]');
    let hints = 0;
    if (hb) hb.addEventListener('click', () => {
      hints++;
      player.hintFor = s.id;
      const line = `<p class="hint-line" dir="ltr">${esc(hintLine(c.en))}</p>`;
      if (hints === 1) {
        $('[data-reveal]').innerHTML = `${line}<small class="hint-note">רמז: המילה הראשונה. נסה להשלים לבד.</small>`;
        hb.innerHTML = `${icon('speaker')} רמז נוסף: שמע את המשפט`;
      } else {
        $('[data-reveal]').innerHTML = `${line}<small class="hint-note">עכשיו שמעת. תגיד את המשפט בעצמך.</small>`;
        hb.innerHTML = `${icon('speaker')} שמע שוב`;
        speak(c.en, { slow: true });
      }
    });
    const hintMsg = () => player.hintFor === s.id ? '<small>נזכרת עם רמז. הביטוי יחזור מחר, כדי שתגיד אותו לבד.</small>' : '';
    if (SR) {
      $('[data-mic]').addEventListener('click', () => runMic(c.en, res => {
        tries++;
        $('[data-result]').innerHTML = resultHtml(c.en, res);
        if (passed(res)) { answer(s.id, true, hintMsg() || (res.score < 0.95 ? '<small>כמעט מושלם. הקשב לגרסה המלאה.</small>' : '')); speak(c.en); }
        else if (tries >= 3) answer(s.id, false, '<small>תגיד את זה בקול עכשיו, יחד עם ההקראה. הביטוי יחזור בסוף.</small>');
        else {
          $('[data-mic-label]').textContent = `נסה שוב (ניסיון ${tries + 1} מתוך 3)`;
          setTimeout(() => speak(c.en, { slow: true }), 600);
          if (tries >= 1) {
            $('[data-result]').insertAdjacentHTML('beforeend', trustHtml(c.en, 'data-trust-say'));
            $('[data-trust-say]').addEventListener('click', () => {
              // אמרת נכון והטלפון לא קלט: נחשב נכון, בלי עונש ובלי חזרה
              player.trustFor = s.id;
              answer(s.id, true, '<small>סומן כנכון.</small>');
              speak(c.en);
            });
          }
        }
      }));
      $('[data-giveup]').addEventListener('click', () => answer(s.id, false));
    } else {
      $('[data-show]').addEventListener('click', () => {
        speak(c.en);
        $('[data-reveal]').innerHTML = `<div class="phrase"><span class="en">${esc(c.en)}</span>${S.settings.say ? `<div class="say">${esc(c.say)}</div>` : ''}</div>`;
        $('.player__foot').innerHTML = `<div class="row"><button class="btn" data-self="1">${icon('check')} ${player.hintFor === s.id ? 'נזכרתי עם הרמז' : 'ידעתי'}</button><button class="btn ghost" data-self="0">לא ידעתי</button></div>`;
        player.el.querySelectorAll('[data-self]').forEach(b => b.addEventListener('click', () => answer(s.id, b.dataset.self === '1', b.dataset.self === '1' ? hintMsg() : '')));
      });
    }
  }

  // שיחה: שורה אחרי שורה
  function stepLine(s) {
    const p = player;
    const d = p.dialog;
    const line = d.lines[s.i];
    const hist = d.lines.slice(0, s.i).map(l => bubble(l, false, true)).join('');
    const isMe = line[0] === 'me';
    frame(`
      <div class="chat">${hist}${isMe ? '' : bubble(line, true, true)}</div>
      ${isMe ? `
        <div class="card"><p class="ask" style="margin-top:0">תורך. תגיד באנגלית:</p><h3>${esc(line[2])}</h3>
          <div data-hint>${p.hard ? '' : `<p class="en" style="color:var(--muted);text-align:left;margin-top:6px">${esc(line[1])}</p>`}</div>
        </div>
        ${p.hard ? '' : gramBlock(line[1], false)}
        ${SR ? `${micBlock(undefined, p.hard ? '' : line[1])}<div data-result></div>` : ''}
      ` : ''}
    `, isMe
      ? `<div class="row">${p.hard ? '<button class="btn ghost" data-hint-btn>רמז</button>' : ''}<button class="btn" data-next>${SR ? 'דלג' : 'אמרתי, הבא'}</button></div>`
      : `<div class="row"><button class="btn ghost" data-say="${esc(line[1])}" data-partner>${icon('speaker')} שוב</button><button class="btn" data-next>הבא</button></div>`);
    wireNext();
    const body = $('.player__body');
    body.scrollTop = body.scrollHeight;
    if (!isMe) { speak(line[1], { partner: true }); return; }
    const hb = $('[data-hint-btn]');
    if (hb) hb.addEventListener('click', () => { $('[data-hint]').innerHTML = `<p class="en" style="color:var(--muted);text-align:left;margin-top:6px">${esc(line[1])}</p>`; speak(line[1]); });
    const mic = $('[data-mic]');
    if (mic) mic.addEventListener('click', () => runMic(line[1], res => {
      p.answered++;
      const ok = passed(res, 0.7);
      if (ok) p.correct++;
      beep(ok);
      $('[data-result]').innerHTML = resultHtml(line[1], res, 0.7);
      const nb = $('[data-next]');
      nb.textContent = ok ? 'הבא' : 'המשך בכל זאת';
      if (!ok) speak(line[1], { slow: true });
    }, 0.7));
  }
  function bubble(l, current, showHe) {
    const who = l[0] === 'me' ? S.settings.name : player.dialog.partner;
    return `<div class="bubble ${l[0]} ${current ? 'current' : ''}"><div class="who">${esc(who)}</div><span class="en">${esc(l[1])}</span>${showHe ? `<small>${esc(l[2])}</small>` : ''}</div>`;
  }

  // סיום
  function stepDone() {
    const p = player;
    const sec = (Date.now() - p.start) / 1000;
    if (!p.logged) {
      if (p.lesson && !S.done[p.lesson.id]) S.done[p.lesson.id] = today();
      if (p.yday) S.yday = today();
      if (p.daily) (S.days[today()] || (S.days[today()] = { sec: 0, xp: 0, sessions: 0 })).rev = 1;
      if (p.snd) { S.sounds = S.sounds || {}; S.sounds[p.snd] = Math.max(p.answered ? Math.round(p.correct / p.answered * 100) : 0, S.sounds[p.snd] || 0); }
      logDay(sec, p.correct);
      p.logged = true;
    }
    const mins = Math.max(1, Math.round(sec / 60));
    const total = p.answered;
    const nl = nextLesson();
    if (p.exam) return examDone(mins);
    const title = p.doneTitle ? p.doneTitle : p.review ? 'החזרה הושלמה!' : p.dialog ? 'ניהלת שיחה שלמה באנגלית!' : 'השיעור הושלם!';
    frame(`
      <div class="done-hero">
        <div class="seal">${icon('check')}</div>
        <h2>${title}</h2>
        <p>${total ? `${p.correct} מתוך ${total} נכון · ` : ''}${mins === 1 ? 'דקה אחת' : `${mins} דקות`} · ${streak()} ${streak() === 1 ? 'יום' : 'ימים'} ברצף</p>
      </div>
      <div class="tiles" style="margin-top:22px">
        <div class="tile t3">${icon('book')}<div><b>${learnedCount()}</b><br><span>ביטויים שלמדת</span></div></div>
        <div class="tile t2">${icon('clock')}<div><b>${minutesToday()}</b><br><span>דקות היום</span></div></div>
      </div>
      ${p.missIds ? (() => { const left = missIds().length; const stay = p.missIds.filter(id => S.miss && S.miss[id]); const half = stay.filter(id => S.miss[id].fix === 1).length; return `<a class="card meter-done" href="#/mistakes" data-finish-miss><b>${p.missDone ? (p.missDone === 1 ? 'משפט אחד תוקן ויצא מהרשימה!' : `${p.missDone} משפטים תוקנו ויצאו מהרשימה!`) : half ? `${half === 1 ? 'משפט אחד' : `${half} משפטים`} בדרך החוצה` : 'עוד קצת תרגול, וזה ישב'}</b><small>${half ? 'מה שאמרת נכון היום יוצא מהרשימה אם תגיד אותו נכון שוב ביום אחר. ' : ''}${left ? `${left === 1 ? 'נשאר משפט אחד' : `נשארו ${left} משפטים`} לתקן.` : 'הרשימה ריקה. מעולה!'}</small></a>`; })() : ''}
      ${p.getIds ? (() => { const n = p.getIds.filter(id => sayState(id) === 'say').length; return `<div class="card meter-done"><b>${n} מתוך ${p.getIds.length} עברו ל"יודע להגיד"</b><small>${n === p.getIds.length ? 'כולם! מעולה.' : 'מה שלא עבר יחכה לתרגול הבא.'}${getIds().length ? ` ${getIds().length === 1 ? 'נשאר ביטוי אחד' : `נשארו ${getIds().length} ביטויים`} שאתה רק מבין.` : ''}</small></div>`; })() : ''}
      ${p.mic1 && p.mic1[0] >= 2 ? `<a class="card meter-done" href="#/say" data-finish-say><b>הטלפון הבין אותך בניסיון הראשון: ${p.mic1[1]} מתוך ${p.mic1[0]}</b><small>${p.mic1[1] === p.mic1[0] ? 'הגייה מצוינת!' : 'לחץ כדי לראות אילו מילים כדאי לחזק'}</small></a>` : ''}
      ${p.dialog ? `<div class="card"><h3>רוצה להתאמן עוד?</h3><p>${p.hard ? 'עשית את זה בלי רמזים. זו שליטה אמיתית!' : 'נסה את אותה שיחה שוב, הפעם בלי לראות את האנגלית.'}</p>${p.hard ? '' : '<div class="row" style="margin-top:12px"><button class="btn accent" data-hard>שוב, בלי רמזים</button></div>'}</div>` : ''}
      ${!p.review && nl && nl.unit !== (p.lesson && p.lesson.unit) ? `<div class="tip"><h3>סיימת את שבוע ${p.lesson.unit}!</h3><p>בשבוע הבא: ${esc(COURSE[nl.unit - 1].title)}.</p></div>` : ''}
    `, `<button class="btn block" data-finish>סיום</button>`);
    beep(true);
    $('[data-finish]').addEventListener('click', closePlayer);
    const fm = $('[data-finish-miss]');
    if (fm) fm.addEventListener('click', e => { e.preventDefault(); closePlayer(); location.hash = '#/mistakes'; });
    const fs = $('[data-finish-say]');
    if (fs) fs.addEventListener('click', e => { e.preventDefault(); closePlayer(); location.hash = '#/say'; });
    const h = $('[data-hard]');
    if (h) h.addEventListener('click', () => { const L = p.lesson; closePlayer(); startDialog(L, true); });
  }

  function examDone(mins) {
    const p = player;
    const score = p.answered ? Math.round(p.correct / p.answered * 100) : 0;
    S.exams = S.exams || {};
    const prev = S.exams[p.exam.m];
    S.exams[p.exam.m] = { score: Math.max(score, prev ? prev.score : 0), last: score, date: today() };
    save();
    const verdict = score >= 85 ? ['מעולה!', 'אתה שולט בחודש הזה. ממשיכים קדימה.']
      : score >= 65 ? ['יפה מאוד!', 'רוב החומר כבר אצלך. מה שטעית בו ייכנס לחזרות של הימים הקרובים.']
        : ['כדאי עוד חיזוק', 'זה בסדר גמור. לפני שממשיכים, כדאי לעשות שוב את החזרות השבועיות של הנושאים החלשים, ואז לנסות את המבחן שוב.'];
    const rows = Object.entries(p.exam.by).sort((a, b) => a[0] - b[0]).map(([un, [ok, n]]) => {
      const pct = Math.round(ok / n * 100);
      return `<div class="exam-row"><span>שבוע ${un}: ${esc(COURSE[un - 1].title)}</span><b class="${pct >= 75 ? 'good' : pct >= 50 ? 'mid' : 'weak'}">${ok}/${n}</b></div>`;
    }).join('');
    frame(`
      <div class="done-hero">
        <div class="seal">${icon('star')}</div>
        <p class="ask">הציון שלך</p>
        <h2 class="exam-score">${score}%</h2>
        <p><b>${verdict[0]}</b> ${verdict[1]}</p>
      </div>
      <section class="card" style="margin-top:18px"><h3>לפי נושא</h3><div class="exam-rows">${rows}</div></section>
      <p class="center" style="color:var(--muted)">${p.correct} מתוך ${p.answered} נכון · ${mins === 1 ? 'דקה אחת' : `${mins} דקות`}. אפשר לעשות את המבחן שוב מתי שתרצה, מתוך המסלול.</p>
    `, `<button class="btn block" data-finish>סיום</button>`);
    beep(true);
    $('[data-finish]').addEventListener('click', closePlayer);
  }

  document.addEventListener('keydown', e => {
    if (!player) return;
    if (e.key === 'Escape') player.el.querySelector('[data-close]')?.click();
    if (e.key === 'Enter' && !e.target.closest('button,input')) player.el.querySelector('[data-next],[data-check]:not([disabled]),[data-finish]')?.click();
  });

  // ---------- הפעלה ----------
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
