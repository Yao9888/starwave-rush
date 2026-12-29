const $ = (s) => document.getElementById(s),
  C = $("club"),
  g = C.getContext("2d"),
  key = "starwaveTour4",
  fresh = () => ({
    ...extras(),
    money: 2,
    local: [],
    loc: -1,
    k: -1,
    seed: 1,
    path: 0,
    routed: -1,
    deck: [],
    acts: [],
    met: [],
    records: [],
    medals: 0,
    guests: 0,
    promo: 0,
    ended: 0,
    won: 0,
    award: -1,
    points: 0,
    history: {},
    out: 0,
    extra: 0,
    event: 0,
    party: 0,
    live: 0,
    good: 0,
    festival: 0,
    visitors: 0,
    orders: 0,
    hits: 0,
    done: 0,
    worked: 0,
    branch: 1,
    chain: 0,
    night: 1,
    t: 0,
    fans: 0,
    lv: [0, 0, 0, 0, 0],
    star: -1,
    style: 0,
    price: 1,
    earned: 0,
    visits: 0,
    left: 0,
    quest: 0,
    logs: [],
    last: Date.now(),
    daily: "",
  });
let s = fresh(),
  tab = 0,
  rate = 1,
  stop = false,
  streak = 0,
  flash = 0,
  timer,
  ac,
  beat = 0,
  coin = null,
  locked = false,
  broken = false;
function say(t) {
  $("toast").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").textContent = ""), 3300);
}
function valid(o) {
  if (o && typeof o === "object")
    for (let k of Object.keys(extras())) if (!(k in o)) o[k] = 0;
  return (
    o &&
    Number.isInteger(o.manager) &&
    o.manager <= 3 &&
    o.rush <= 18 &&
    o.meter <= 100 &&
    (!("local" in o) || Array.isArray(o.local)) &&
    Array.isArray(o.deck) &&
    Array.isArray(o.acts) &&
    Array.isArray(o.met) &&
    (!o.ended ? o.night <= 60 : o.night >= 61) &&
    o.deck.length <= 12 &&
    o.acts.every((i) => i < 10) &&
    o.met.every((i) => i < 12) &&
    new Set(o.deck).size === o.deck.length &&
    o.star >= -1 &&
    o.left <= 90 &&
    Number.isInteger(o.k) &&
    o.k <= 7 &&
    Number.isInteger(o.award) &&
    o.award <= 7 &&
    Number.isInteger(o.visitors) &&
    o.visitors < 4 &&
    Number.isInteger(o.loc) &&
    o.loc >= 0 &&
    o.loc < 12 &&
    Number.isInteger(o.path) &&
    o.path <= 2 &&
    [o.deck, o.acts, o.met].every(
      (a) =>
        Array.isArray(a) &&
        a.every((i) => Number.isInteger(i) && i >= 0 && i < 24),
    ) &&
    Array.isArray(o.records) &&
    o.records.every((v) => typeof v === "string" && !/[<>]/.test(v)) &&
    o.history &&
    Object.values(o.history).every(
      (m) => m && typeof m === "object" && (!m.pal || Number.isInteger(m.pal)),
    ) &&
    typeof o.history === "object" &&
    Array.isArray(o.lv) &&
    o.lv.length === 5 &&
    o.lv.every(
      (v, i) => Number.isInteger(v) && v >= 0 && v <= (i === 3 ? 26 : 8),
    ) &&
    Array.isArray(o.logs) &&
    o.logs.every((l) => typeof l === "string") &&
    typeof o.daily === "string" &&
    Object.keys(fresh()).every(
      (k) =>
        typeof fresh()[k] !== "number" ||
        (Number.isFinite(o[k]) &&
          o[k] >=
            (["star", "award", "k", "routed", "loc"].includes(k) ? -1 : 0) &&
          o[k] < 1e15),
    ) &&
    [o.star, o.style, o.price, o.night, o.quest].every(Number.isInteger) &&
    o.star <= 2 &&
    o.style <= 2 &&
    o.price <= 2 &&
    o.t < 60 &&
    o.night >= 1 &&
    Number.isSafeInteger(o.branch) &&
    o.branch >= 1 &&
    Number.isInteger(o.lv[3]) &&
    o.lv[3] <= 26
  );
}
try {
  let v = JSON.parse(localStorage[key] || "null");
  if (valid(v)) s = { local: [], ...v };
} catch {}
function save() {
  if (s.loc < 0) return;
  s.last = Date.now();
  try {
    localStorage[key] = JSON.stringify(s);
  } catch {
    if (!broken) say("无法自动保存，请到「档案」导出存档");
    broken = true;
  }
}
const names = ["镜面灯球", "立体音响", "霓虹吧台", "彩光舞池", "扩建场地"],
  info = [
    "每位客人多赚 2 元",
    "吸引 4 位新客",
    "每位客人多赚 3 元",
    "吸引 3 人，提升口碑",
    "容量增加 10 人",
  ],
  genres = ["迪斯科", "电子", "放克"],
  stars = ["阿桃", "蓝电双子", "星河天后"],
  fees = [24, 110, 280],
  moods = ["千禧舞会", "午夜电流", "复古派对"],
  pal = ["#55eaff", "#ff62ac", "#ffe283", "#9f8aff", "#71ffbb"],
  fmt = (v) => Math.floor(v).toLocaleString("en-US"),
  sum = () => s.lv.reduce((a, b) => a + b),
  wish = () => (Math.floor((s.night - 1) / 3) + (rand(302) % 3)) % 3,
  tiles = () => 4 + s.lv[3],
  cap = () => 1 + s.lv[3] + (has(20) && tiles() >= 7 ? 3 : 0),
  max = (i) => (i === 3 ? 26 : 8);
const times = [
    0, 0, 1, 2, 4, 7, 11, 17, 25, 36, 50, 70, 95, 125, 165, 215, 275, 350, 435,
    530, 635, 750, 880, 1030, 1200, 1380,
  ],
  grades = [
    "旧仓库",
    "街角舞室",
    "周末舞吧",
    "霓虹会所",
    "城市热场",
    "星光剧院",
    "云端派对",
    "水晶宫",
    "银河旗舰",
  ],
  items = [
    [
      "彩色灯泡",
      "银镜球",
      "蓝钻灯球",
      "紫晶球",
      "金曜球",
      "双星灯阵",
      "极光灯阵",
      "星轨穹顶",
    ],
    [
      "二手音箱",
      "双声道",
      "唱片台",
      "驻场 DJ",
      "低音炮",
      "舞台返听",
      "阵列音墙",
      "环绕舞台",
    ],
    [
      "饮料箱",
      "柠檬摊",
      "木吧台",
      "霓虹吧台",
      "鸡尾酒吧",
      "香槟吧",
      "水晶酒廊",
      "金箔酒廊",
    ],
    [],
    grades.slice(1),
  ];
const waitAt = (i) =>
  i === 3
    ? Math.max(0, (s.lv[3] - 2) * 1.85) * 60
    : [0, 2, 5, 10, 17, 26, 37, 48][s.lv[i]] * 60;
function cost(i) {
  let l = s.lv[i];
  let n =
    i === 3
      ? 6 * 1.268 ** l
      : [10, 7, 13, 0, 20][i] * [1, 3, 7, 14, 32, 63, 112, 181][l];
  return Math.max(
    1,
    Math.round(
      n *
        (s.path === 2 ? 0.85 : 1) *
        (i === 3
          ? (has(0) ? 0.8 : 1) * (s.k === 6 ? 0.96 : 1)
          : (activeBlock() === 3 ? 0.88 : 1) *
            (has(9) && i < 2 ? 0.82 : 1) *
            (has(18) && i === 4 ? 0.75 : 1)),
    ),
  );
}
function fee(i) {
  return Math.ceil(fees[i] * (has(8) ? 0.75 : 1) * (s.k === 2 ? 0.95 : 1));
}
function count() {
  let v = s.lv;
  return Math.max(
    1,
    Math.min(
      cap(),
      1 +
        streetFlow() +
        (party(0) && s.style === wish() ? 4 : 0) +
        (s.night < s.guests ? 2 : 0) +
        (s.night < s.promo ? 1 : 0) +
        (has(1) ? Math.floor(tiles() / 5) : 0) +
        (has(5) ? 3 : 0) +
        (s.k === 5 && s.style === wish() ? 1 : 0) +
        (has(10) && s.t >= 50 ? 5 : 0) +
        (activeBlock() === 0 ? (s.t < 40 ? 2 : s.t >= 50 ? -3 : 0) : 0) +
        [2, -2, 0][s.path] +
        Math.ceil(v[3] / 3) +
        v[1] +
        Math.floor(v[4] / 4) +
        Math.min(6, Math.floor(Math.sqrt(s.fans / 18))) +
        (v[3] >= 3 && s.style === wish() ? 2 : 0) +
        [2, 0, -4][s.price] +
        [0, 4, 8, 14][s.star + 1],
    ),
  );
}
const royalty = () =>
  Math.min(0.5, Math.log2(s.branch) * 0.06 + Math.log2(1 + s.orders) * 0.006);
function gross() {
  let v = s.lv;
  return (
    mult() *
    (party(3) && s.star >= 0 ? 1.35 : 1) *
    count() *
    ((party(1) ? v[0] : 0) +
      (party(2) ? v[2] : 0) +
      [has(11) ? 6 : 4, 6, has(15) ? 12 : 8][s.price] +
      v[0] * (has(13) ? 1.7 : 1) +
      (2 + (has(2) ? 1 : 0) + (activeBlock() === 2 ? 0.6 : 0)) * v[2] +
      [0, 4, 9, 15][s.star + 1]) *
    (1 + v[4] * 0.06 + royalty()) *
    [0.95, 1.18, 1][s.path] *
    (activeBlock() === 1 ? (s.style === wish() ? 1.15 : 0.92) : 1) *
    (has(12) && s.style === wish() ? 1.18 : 1) *
    (has(16) && s.star >= 0 ? 1.25 : 1) *
    (has(23) ? 1.1 : 1)
  );
}
function clock(x) {
  x = Math.max(0, Math.ceil(x));
  return (
    (x >= 3600 ? Math.floor(x / 3600) + "时" : "") +
    (x >= 60 ? (Math.floor(x / 60) % 60) + "分" : "") +
    (x < 3600 ? (x % 60) + "秒" : "")
  );
}
function gate(i) {
  if (i !== 3 && tiles() < 5 + s.lv[i] * 2)
    return "需 " + (5 + s.lv[i] * 2) + " 块砖";
  return "";
}
function bills() {
  let [l, d, b, t, r] = s.lv;
  return [
    (0.5 + 0.23 * l + 0.07 * t + 0.3 * r) *
      (activeBlock() === 3 ? 1.5 : 1) *
      (has(6) ? 0.5 : 1) *
      (s.k === 4 ? 0.92 : 1) +
      (s.path === 2 ? chapter() + 1 : 0),
    ((d >= 4 ? 5 + d : 0) + (b >= 4 ? 6 + b : 0)) * (has(23) ? 1.2 : 1),
    count() * b * 0.55 * (activeBlock() === 2 ? 2 : 1) * (has(7) ? 0.5 : 1),
  ];
}
function income() {
  return gross() - bills().reduce((a, b) => a + b, 0);
}
function streetFlow() {
  return (
    (s.night % 7 === 5 || s.night % 7 === 6 ? 2 : 0) +
    (s.t >= 50 && s.night % 7 !== 6 ? (s.k === 1 ? -1 : -2) : 0) +
    (s.event === 1 ? 3 : 0) +
    (s.night % 5 === 0 ? 1 : 0)
  );
}
function log(t) {
  s.logs.unshift(t);
  s.logs = s.logs.slice(0, 5);
}
function spend(n) {
  if (s.money + 1e-7 < n) {
    say("还差 ¥" + Math.ceil(n - s.money) + "，再营业一会儿");
    return false;
  }
  s.money = Math.max(0, s.money - n);
  return true;
}
function buy(i) {
  if (s.lv[i] >= max(i)) return;
  if (gate(i)) return say(gate(i));
  if (spend(cost(i))) {
    s.lv[i]++;
    charge(5);
    flash = 1;
    say(
      i === 3
        ? "铺好了第 " + tiles() + " 块地砖，容量 +1"
        : "已换装 · " + items[i][s.lv[i] - 1],
    );
    tone(660, 0.22);
    render();
    save();
  }
}
function hire(i) {
  if (tiles() >= [9, 17, 25][i] && s.star < 0 && spend(fee(i))) {
    s.out += fee(i);
    s.live++;
    s.star = i;
    charge(18);
    say(stars[i] + " 登台！");
    s.left = has(3) ? 90 : 60;
    play();
    flash = 1;
    render();
    save();
  }
}
