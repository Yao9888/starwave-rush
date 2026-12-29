function extras() {
  return {
    strike: 0,
    solos: 0,
    encores: 0,
    extraScore: 0,
    spot: 0,
    tipPool: 0,
    meter: 0,
    rush: 0,
    bursts: 0,
    auto: 0,
    manager: 0,
    applause: 0,
    sets: 0,
    wonSet: 0,
    combo: 0,
    tourStars: 0,
    high: 0,
    bid: 0,
    contract: 0,
    branchBonus: 0,
    spent: 0,
    bank: 0,
  };
}
const crowds = [
  ["放学后的舞社", 0, 0, 3, "约了十几个老同学，越多人一起跳越好。"],
  ["黑胶收藏家", 2, 1, 1, "别把低音开到失真，我们想听清贝斯。"],
  ["摄影俱乐部", 1, 2, 0, "我们来拍长曝光，灯球就是今晚的主角。"],
  ["夜班同事", 2, 0, 2, "终于一起下班了，想喝杯冰果汁再回家。"],
  ["巡演后援会", 0, 2, 4, "上次没抢到票，今晚想近距离看演出。"],
  ["电音玩家", 1, 1, 1, "听说这家店的重拍能让地板震起来。"],
];
const tierLabels = ["亲民", "标准", "高端"],
  gear = ["灯球", "音响", "吧台", "舞池", "场地"];
function slot() {
  return Math.min(2, Math.floor(((s.night - 1) % 10) / 3));
}
function sequence() {
  return Math.floor((s.night - 1) / 10) * 3 + slot();
}
let recentKey = "",
  recentList = [];
function booking(j = sequence()) {
  let block = Math.floor(j / 6),
    key = s.seed + "-" + block;
  if (recentKey === key) return crowds[recentList[j % 6]];
  let list = [0, 1, 2, 3, 4, 5].sort(
    (a, b) => rand(8500 + block * 30 + a) - rand(8500 + block * 30 + b),
  );
  recentKey = key;
  recentList = list;
  return crowds[list[j % 6]];
}
function endDay() {
  return Math.floor((s.night - 1) / 10) * 10 + [3, 6, 10][slot()];
}
function demand() {
  let i = booking()[3];
  return i === 3 ? 6 + 3 * chapter() : 1 + chapter();
}
function fitted() {
  let i = booking()[3];
  return (i === 3 ? tiles() : s.lv[i]) >= demand();
}
function fit() {
  let c = booking();
  return +(s.style === c[1]) + (s.price === c[2]) + (fitted() ? 1 : 0);
}
function target() {
  return Math.round(
    ([86, 94, 109][slot()] + chapter() * 8) * (s.bid ? 1.32 : 1),
  );
}
function power() {
  let match = fit(),
    flow = count() / cap();
  return (
    0.06 +
    [0, 0.13, 0.4, 0.68][match] +
    0.17 * flow +
    (s.star >= 0 ? 0.55 : 0) +
    (s.festival > s.night ? 0.16 : 0) +
    (s.rush > 0 ? 0.85 : 0) +
    (s.event === 1 ? 0.08 : 0) +
    (s.deck.includes(14) ? 0.04 : 0)
  );
}
function perk() {
  return [
    s.lv[2] >= 2 && s.lv[4] >= 2 && s.price === 2,
    s.lv[1] >= 2 && s.lv[0] >= 2 && s.star >= 0,
    s.lv[3] >= 5 && s.price === 0 && count() >= cap() * 0.8,
  ];
}
function mult() {
  let p = perk();
  return (
    (s.rush > 0 ? 2.5 : 1) *
    (1 + s.combo * 0.04) *
    (1 + (p[0] ? 0.27 : 0) + (p[1] ? 0.35 : 0) + (p[2] ? 0.3 : 0))
  );
}
function soloHit() {
  if (s.rush <= 0) return;
  s.strike++;
  if (s.strike % 4) return;
  let stage = s.strike / 4;
  let value = Math.round(
    (2 + count() + s.lv[1]) * (1 + stage * 0.4) * (s.star >= 0 ? 2 : 1),
  );
  s.solos++;
  s.extraScore += Math.round(50 * stage) * (s.star >= 0 ? 2 : 1);
  s.money += value;
  s.earned += value;
  s.tipPool += value;
  cheers(4 + 2 * stage);
  flash = 1;
  tone(660 + 55 * stage, 0.26);
  say(
    "★ 爆发连击 " +
      s.strike +
      " · " +
      (s.star >= 0 ? "明星合奏 ×2 · " : "") +
      "全场打赏 ¥" +
      value,
  );
}
function cheers(v) {
  if (s.wonSet) return;
  s.applause = Math.min(target(), s.applause + v);
  if (s.applause + 1e-6 >= target()) {
    s.wonSet = 1;
    if (s.bid) {
      s.encores++;
      s.extraScore += 300;
    }
    s.sets++;
    s.tourStars++;
    s.combo = Math.min(6, s.combo + 1);
    s.high = Math.max(s.combo, s.high);
    let cash =
      Math.round(
        (4 + count() * 1.6 + chapter() * 6) *
          (s.bid ? 2.6 : 1) *
          (1 + s.combo * 0.1),
      ) + s.bid;
    s.money += cash;
    s.earned += cash;
    s.fans += s.bid ? 8 : 3;
    s.meter = Math.min(100, s.meter + 30);
    flash = 1;
    say(
      "★ " + booking()[0] + " 全场叫好！连胜 " + s.combo + " · 奖金 ¥" + cash,
    );
    tone(988, 0.45, "triangle", 0.14);
  }
}
function charge(n) {
  if (!s.rush) {
    let old = s.meter;
    s.meter = Math.min(100, s.meter + n);
    if (old < 100 && s.meter === 100 && !s.auto)
      say("热度满了！按 F 爆发，或留给明星登台");
  }
}
function unleash() {
  if (stop || s.rush > 0) return;
  if (s.meter < 100) {
    say(
      "热度 " + Math.floor(s.meter) + " / 100 · 空格命中 +9，升级 +5，驻场 +18",
    );
    return;
  }
  s.rush = 18;
  s.strike = 0;
  s.tipPool = 0;
  s.meter = 0;
  s.bursts++;
  flash = 1;
  tone(392, 0.55);
  tone(587, 0.6);
  tone(784, 0.7);
  say("全场沸腾！18 秒流水 ×2.5 · 连中 4 拍有打赏！");
  save();
}
function advance(d) {
  let n = fit();
  cheers(d * power());
  if (s.rush > 0) {
    s.rush = Math.max(0, s.rush - d);
    if (s.rush <= 1e-6) {
      s.rush = 0;
      if (s.tipPool > 0) say("演出谢幕 · 连击打赏共 ¥" + s.tipPool);
    }
  } else charge(d * (0.19 + 0.16 * n + (s.star >= 0 ? 0.55 : 0)));
  if (s.auto && s.meter >= 100) unleash();
}
function storeTeam() {
  if (!s.manager || s.ended) return;
  let plan = [
    [3, 2, 1, 0, 4],
    [1, 0, 3, 4, 2],
    [2, 4, 3, 1, 0],
  ][s.manager - 1];
  let eligible = plan.filter(
    (i) => s.lv[i] < max(i) && !gate(i) && cost(i) <= s.money * 0.65,
  );
  if (!eligible.length) return;
  let i = eligible[0];
  for (let j of eligible) if (cost(j) < cost(i) * 0.46) i = j;
  s.spent += cost(i);
  buy(i);
}
function nextSet() {
  if (!s.wonSet) {
    s.combo = 0;
    log("未签下 " + booking()[0] + " · " + Math.floor(s.applause) + " 掌声");
  }
  s.applause = 0;
  s.wonSet = 0;
  s.bid = 0;
}
function offer() {
  return Math.ceil(3 + chapter() * 9 + count() * 0.85);
}
function gamble(seq, f) {
  if (sequence() !== seq || s.wonSet || s.bid || s.applause > target() * 0.5) {
    $("warning").textContent = "已过签约期，请等下场。";
    return;
  }
  if (!spend(f)) {
    $("warning").textContent = "现金不足，普通场仍可继续。";
    return;
  }
  s.bid = f;
  s.out += f;
  closePanel();
  say("加演已签 · 掌声目标提高 32%，成功返还订金并加奖");
}
function setRate(i) {
  s.price = i;
  save();
  render();
  showBill();
}
function setGenre(i) {
  choose(i);
  showBill();
}
function showBill() {
  let c = booking(),
    i = c[3],
    next = booking(sequence() + 1),
    price = offer(),
    p = perk();
  panel(
    "第 " + (slot() + 1) + " 场 · " + c[0],
    "<small>截至第 " +
      endDay() +
      " 天 · 本章三场赢两场</small><article>" +
      c[4] +
      "<br><b>" +
      genres[c[1]] +
      " / " +
      tierLabels[c[2]] +
      "票 / " +
      gear[i] +
      demand() +
      (i === 3 ? "块" : "级") +
      '</b><br><span id="applive"></span></article><nav>' +
      genres
        .map((n, i) =>
          btn((s.style === i ? "✓ " : "") + n, "setGenre(" + i + ")"),
        )
        .join("") +
      "</nav><nav>" +
      tierLabels
        .map((n, i) =>
          btn((s.price === i ? "✓ " : "") + n, "setRate(" + i + ")"),
        )
        .join("") +
      "</nav><small>选曲会切至经典曲库，点舞厅上方曲名可换回城市配乐。票价影响客流与消费。</small>" +
      (s.bid
        ? "<p>已签加演 · 订金 ¥" + s.bid + "</p>"
        : s.applause <= target() * 0.5
          ? btn(
              "挑战加演 · 押 ¥" + price + "，奖金 ×2.6",
              "gamble(" + sequence() + "," + price + ")",
            ) +
            "<small>目标提高 32%，成功返还订金并额外加 300 分，失败损失订金。</small>"
          : "") +
      "<h3>下一场 · " +
      next[0] +
      "</h3><small>" +
      genres[next[1]] +
      " / " +
      tierLabels[next[2]] +
      "票 / 偏爱" +
      gear[next[3]] +
      "</small>" +
      btn("组合加成与托管 →", "team()"),
  );
  billLive();
}
function billLive() {
  if ($("applive")) {
    let need = (target() - s.applause) / power(),
      left = (endDay() - s.night + 1) * 60 - s.t;
    $("applive").textContent = s.wonSet
      ? "★ 已拿下，连胜 " + s.combo + " 场"
      : Math.floor(s.applause) +
        " / " +
        target() +
        " 掌声 · 每秒 +" +
        power().toFixed(2) +
        " · " +
        (need > left
          ? "进度落后，建议打碟"
          : "照此速度约 " + Math.ceil(need) + " 秒达标");
  }
}
function team() {
  let list = [
    "吧台和场地均 2 级，卖高端票 +27%",
    "音响和灯球均 2 级，驻场时 +35%",
    "至少 9 砖，亲民票且上座八成 +30%",
  ];
  panel(
    "组合与托管",
    "<small>触发组合可增加流水，多套同时生效。</small>" +
      list
        .map((n, i) => "<p>" + (perk()[i] ? "★ 生效　" : "◇ ") + n + "</p>")
        .join("") +
      "<h3>赛季内代购 · 已花 ¥" +
      fmt(s.spent) +
      "</h3><small>每天结算后最多买一件，每件最多花当前现金的 65%。只买装修，永不代签加演或请明星。</small>" +
      ["手动管理", "舞池优先", "演出优先", "吧台优先"]
        .map((n, i) =>
          btn(
            (s.manager === i ? "✓ " : "") + n,
            "s.manager=" + i + ";save();team()",
          ),
        )
        .join("") +
      btn(
        (s.auto ? "✓ 自动爆发" : "手动爆发") + " · 点此切换",
        "s.auto=1-s.auto;save();team()",
      ) +
      btn("回到本场", "showBill()"),
  );
}
function liveHud() {
  if (s.loc < 0) return;
  let c = booking(),
    i = c[3];
  $("setinfo").innerHTML =
    "<b>" +
    c[0] +
    "　" +
    (s.wonSet
      ? "★ 已拿下"
      : Math.floor(s.applause) + " / " + target() + " 掌声") +
    "</b><br><small>" +
    [genres[c[1]], tierLabels[c[2]], gear[i] + demand()]
      .map((v, j) =>
        [s.style === c[1], s.price === c[2], fitted()][j]
          ? "<em>✓" + v + "</em>"
          : v,
      )
      .join(" · ") +
    "　›</small>";
  $("heat").innerHTML =
    s.rush > 0
      ? "🔥 ×2.5　" + Math.ceil(s.rush) + " 秒"
      : s.meter >= 100
        ? "全场爆发！"
        : "热度 " + Math.floor(s.meter) + "%";
  $("heat").style.background =
    "linear-gradient(90deg,#b2456c " +
    (s.rush > 0 ? (s.rush / 18) * 100 : s.meter) +
    "%,#203148 0)";
  $("heat").classList.toggle("lit", s.meter >= 100 || s.rush > 0);
  $("crew").textContent = s.manager ? "店长代购中" : "组合 / 托管";
  billLive();
}
function frenzy() {
  if (!s.rush) return;
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 5; i++) {
    let x = 155 + i * 150;
    let y = 83 + Math.abs(i - 2) * 63,
      dx = 430 + Math.sin(T * 2 + i) * 232;
    poly(
      i % 2 ? "#fb358522" : "#29caff25",
      x,
      y,
      x + 6,
      y,
      dx + 50,
      442,
      dx - 50,
      442,
    );
    light(pal[i] + "88", dx, 401, 67);
  }
  for (let i = 0; i < 60; i++)
    oval(
      pal[i % 5],
      90 + (rand(i) % 715),
      480 - ((T * 92 + i * 251) % 396),
      1.7,
    );
  g.restore();
  rect("#240d37ec", 312, 20, 277, 57);
  label("★  全场沸腾  ×2.5  ★", 450, 44, "#fff297", 20);
  label(
    "空格连中 4 拍领赏　" + (s.strike % 4) + " / 4　¥" + s.tipPool,
    450,
    65,
    "#f3ddff",
    14,
  );
}
