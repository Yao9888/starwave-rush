const keeps = [
  ["陶瓷茶杯", "每天第一张点歌单额外赚 ¥1"],
  ["旧车票", "交班只流失 1 位潜在客人"],
  ["后台证", "邀请明星便宜 5%"],
  ["小铜铃", "每次拾取小费多 ¥0.50"],
  ["节能灯芯", "电费减少 8%"],
  ["签名黑胶", "选对曲风时多 1 个客源"],
  ["折叠尺", "新地砖便宜 4%"],
  ["友谊徽章", "每次接待文化人物多 1 粉丝"],
];
const blocks = [
  ["车站街", "前 40 秒客源 +2，末 10 秒再减 3"],
  ["艺术巷", "选曲对味流水 +15%，否则 −8%"],
  ["夜市街", "饮料收入每级 +¥0.6，进货成本翻倍"],
  ["老厂房", "设备便宜 12%，电费增加一半"],
];
const perks = [
  ["地砖余料", "地砖价格 −20%"],
  ["舞团招新", "每 5 块地砖增加 1 客源"],
  ["吧台特调", "每级吧台每客多赚 ¥1"],
  ["巡演合约", "驻场延长 30 秒"],
  ["节拍达人", "打碟小费翻倍"],
  ["老街熟客", "长期客源 +3"],
  ["节能改造", "电费减半"],
  ["进货联盟", "饮料成本减半"],
  ["舞台赞助", "明星出场费 −25%"],
  ["师傅带徒", "音响和灯球便宜 18%"],
  ["零点专车", "最后 10 秒客源 +5"],
  ["街口传单", "亲民票每客多赚 ¥2"],
  ["乐迷专场", "曲风对味流水 +18%"],
  ["魅力灯球", "每级灯球每客多赚 ¥0.7"],
  ["回头客", "每天额外 +2 粉丝"],
  ["豪华包厢", "高端票每客多赚 ¥4"],
  ["人气直播", "驻场时流水 +25%"],
  ["露天夜市", "拾取小费额外 +¥3"],
  ["翻新补助", "会所升级价格 −25%"],
  ["乐评专栏", "每张点歌单额外 +3 粉丝"],
  ["拼桌派对", "容量 +3，最多 30 人"],
  ["甜蜜拍点", "绿色命中区扩大到 32%"],
  ["乐迷打赏", "每张点歌单额外 +¥8"],
  ["员工持股", "工资增加 20%，流水 +10%"],
];
const challenges = [
  "街坊试营业",
  "午夜招牌",
  "电台直播",
  "跨城巡演",
  "城市嘉年华",
  "星夜总决演",
];
const mk = "starwaveMuseum1";
let meta = { wins: 0, album: [], best: 0, played: 0 },
  continent = 0,
  before = false;
try {
  let m = JSON.parse(localStorage[mk]);
  if (m && Array.isArray(m.album)) meta = m;
} catch {}
function persist() {
  try {
    localStorage[mk] = JSON.stringify(meta);
  } catch {}
  save();
}
function btn(t, f) {
  return '<button onclick="' + f + '">' + t + "</button>";
}
function panel(title, html, can = true) {
  let side = can && s.loc >= 0;
  $("modal").classList.toggle("side", side);
  $("modal").hidden = false;
  $("paper").innerHTML =
    (side
      ? '<button class="exit" aria-label="关闭面板" onclick="closePanel()">关闭 ×</button>'
      : "") +
    "<h2>" +
    title +
    "</h2>" +
    html +
    '<div id="warning"></div>';
  $("paper").scrollTop = 0;
}
function closePanel() {
  realTime();
  $("modal").hidden = true;
  render();
  save();
}
function rand(x) {
  let t = (s.seed ^ Math.imul(x + 43, 2654435761)) >>> 0;
  t = Math.imul(t ^ (t >>> 16), 0x7feb352d);
  t = Math.imul(t ^ (t >>> 15), 0x846ca68b);
  return (t ^ (t >>> 16)) >>> 0;
}
function has(i) {
  return s.deck.includes(i);
}
function activeBlock() {
  return rand(0) % 4;
}
function startMenu(
  loc = 0,
  seed = Math.floor(Math.random() * 999999) + 1,
  k = -1,
) {
  continent = Math.floor(loc / 2);
  panel(
    '星夜舞厅　<span style="color:#f6d27b">沸点之夜</span>',
    "<small>一局 60 天 · 默认约一小时 · 第 60 天后可继续经营　｜　通关 " +
      meta.wins +
      " 次</small><p>" +
      continents
        .map((n, i) =>
          btn(
            (i === continent ? "★ " : "") + n,
            "startMenu(" + i * 2 + ",getSeed(),getK())",
          ),
        )
        .join("") +
      "</p>" +
      places
        .map((a, i) =>
          Math.floor(i / 2) === continent
            ? btn(
                (loc === i ? "◆ " : "") + a[0] + " · " + a[1],
                "startMenu(" + i + ",getSeed(),getK())",
              )
            : "",
        )
        .join("") +
      "<article>首位街坊　<b>" +
      places[loc][2] +
      " · " +
      places[loc][3] +
      "</b>　 /　 " +
      places[loc][5] +
      '<br><small>场地与角色均为虚构，历史及人文资料可查来源。角色外观由虚构演员表搭配，不表示当地人口比例。</small></article><p>局号　<input id="seed" type="number" min="1" max="999999" value="' +
      seed +
      '"> ' +
      btn("换一局", "startMenu(" + loc + ",undefined,getK())") +
      '　纪念物 <select id="keeps" onchange="showK()"><option value="-1">空手出发</option>' +
      keeps
        .slice(0, meta.wins)
        .map(
          (a, i) =>
            '<option value="' +
            i +
            '" ' +
            (k === i ? "selected" : "") +
            ">" +
            a[0] +
            "</option>",
        )
        .join("") +
      '</select></p><small id="kinfo">' +
      (k < 0
        ? "每局最多一件。新店只有 ¥2、4 块地砖和一位客人。"
        : keeps[k][1]) +
      "</small><p>" +
      btn("开门营业 →", "beginRun(" + loc + ")") +
      " " +
      btn("导入本版备份", "$('importer').click()") +
      "</p>",
    false,
  );
}
function getSeed() {
  return Math.max(1, Math.min(999999, Math.floor(+$("seed").value) || 1));
}
function getK() {
  return +$("keeps").value;
}
function showK() {
  $("kinfo").innerText = getK() < 0 ? "不带纪念物" : keeps[getK()][1];
}
function beginRun(loc) {
  classic = false;
  pref();
  flash = 0;
  $("combo").innerText = "白线进绿区 · 按空格";
  spawn = 6;
  flash = 0;
  s = { ...fresh(), loc, seed: getSeed(), k: getK() };
  stop = false;
  last = Date.now();
  rate = 1;
  $("speed").innerText = "1×";
  $("pause").innerText = "暂停";
  tab = 0;
  chosen = 1;
  coin = null;
  T = 0;
  lastBeat = -1;
  streak = 0;
  $("person").style.display = "none";
  closePanel();
  startAudio();
  route();
}
function route() {
  let a = blocks[activeBlock()],
    ch = chapter();
  panel(
    challenges[ch] + " · 选择路线",
    "<article>" +
      places[s.loc][1] +
      " / " +
      a[0] +
      "　" +
      a[1] +
      "<br><small>三场赢两场，另需" +
      side()[0] +
      "。点左下客群名查看喜好。</small></article>" +
      [
        ["社区舞会", "客源 +2，流水 −5%，适合走量"],
        ["精品现场", "客源 −2，流水 +18%，过章粉丝翻倍"],
        ["器材市集", "装修便宜 15%，每日摊位费 ¥" + (ch + 1)],
      ]
        .map((p, i) =>
          btn(
            "<b>" + p[0] + "</b><br>" + p[1],
            "selectRoute(" + i + "," + ch + ")",
          ),
        )
        .join("<br>") +
      "<p><small>默认社区舞会。营业不中断，左下可暂停。</small></p>",
  );
}
const goals = [12, 24, 33, 40, 46, 52];
function side(c = chapter()) {
  let a = [
    ["接待 1 位星标街坊，或爆发 1 次", s.met.length >= 1 || s.bursts >= 1],
    ["累计 4 天对味，或接 2 张点歌单", s.good >= 4 || s.orders >= 2],
    ["累计请 1 场明星，或接待 4 位街坊", s.live >= 1 || s.met.length >= 4],
    [
      "累计接待 350 人，或完成 4 次年鉴互动",
      s.visits >= 350 || s.acts.length + s.local.length >= 4,
    ],
    ["累计办 1 次主题夜，或连胜 3 场", s.party >= 1 || s.high >= 3],
    [
      "累计办 2 次主题夜、请 3 场明星或完成 8 张点歌单",
      s.party >= 2 || s.live >= 3 || s.orders >= 8,
    ],
  ];
  return a[c];
}
function objective() {
  let ch = chapter();
  panel(
    challenges[ch] + " · 收官计划",
    "<p>本章在第 " +
      (ch + 1) * 10 +
      " 天结束时结算，两项同时达标获得奖章。最后一章必须拿到奖章，总计至少四枚即通关。</p><article>本章赢下 " +
      s.sets +
      " / 3 场，至少 2 场　" +
      (s.sets >= 2 ? "✓" : "") +
      "<br>" +
      side()[0] +
      "　" +
      (side()[1] ? "✓" : "进行中") +
      "</article><small>对味 " +
      s.good +
      " 天 · 点歌 " +
      s.orders +
      " · 街坊 " +
      s.met.length +
      " · 演出 " +
      s.live +
      " · 主题夜 " +
      s.party +
      " · 接待 " +
      s.visits +
      " 人</small><p>" +
      btn("主题夜企划", "partyPage()") +
      btn("营业手册", "manual()") +
      "</p>" +
      s.records.map((t) => "<div>" + t + "</div>").join(""),
  );
}
function manual() {
  panel(
    "营业手册",
    "<article>点左下客群名。每章 3 场，依次持续 3、3、4 天。满足曲风、票价、设备偏好会持续积攒掌声，满场、请明星或举办主题夜也有帮助。进度达到目标即拿下这一场。</article><article>空格或鼠标打碟。准点 +9 热度、+2 掌声，连中 5 拍另加 10 热度。热度满后点爆发或按 F，18 秒内流水 ×2.5。爆发期间每连中 4 拍，额外获得打赏、掌声和积分。明星同台时打赏和积分再翻倍。</article><article>每章赢 2 场且达成附加目标可得奖章。第 60 天必须赢下末章，至少 4 枚奖章通关。每次连胜流水再加 4%，上限 24%。</article><article>组合 / 托管里可选店长代购。默认一天一分钟，四天一季，阅读不中断营业。只想听歌可放着不管。</article>",
  );
}
const parties = [
  ["露台唱片会", "对味时客源 +4"],
  ["玻璃花房", "灯球每级每客 +¥1"],
  ["果汁擂台", "吧台每级每客 +¥1"],
  ["返场合唱", "驻场时流水 +35%"],
];
function partyPage() {
  let price = partyCost();
  panel(
    "街区主题夜 · 累计 " + s.party + " 场",
    "<p>营业满 10 天开放。每场持续 3 个营业日（含当天），不可重叠。已举办的场次计入收官。费用 ¥" +
      fmt(price) +
      "</p>" +
      (s.festival > s.night
        ? "<article>正在举办 " +
          parties[s.visitors][0] +
          "，还有 " +
          (s.festival - s.night) +
          " 天</article>"
        : parties
            .map((a, i) =>
              btn(
                "<b>" + a[0] + "</b>　" + a[1],
                "host(" + i + "," + price + ")",
              ),
            )
            .join("<br>")) +
      "<p>可用现金 ¥" +
      fmt(s.money) +
      "</p>",
  );
}
function partyCost() {
  return Math.round(18 + s.night * s.night * 0.17);
}
function host(i, quoted = partyCost()) {
  if (quoted !== partyCost()) {
    partyPage();
    $("warning").textContent = "跨日后费用已更新，请按新价格确认。";
    return;
  }
  if (s.night < 11 || s.festival > s.night || s.money < partyCost()) {
    $("warning").innerText =
      s.night < 11 ? "第 11 天开放" : "现金不足或已经开场";
    return;
  }
  s.money -= partyCost();
  s.out += partyCost();
  s.party++;
  s.festival = s.night + 3;
  s.visitors = i;
  closePanel();
  say(parties[i][0] + " 开场！");
  flash = 1;
}
function party(i) {
  return s.festival > s.night && s.visitors === i;
}

function selectRoute(i, ch = chapter()) {
  if (s.ended) {
    finish();
    return;
  }
  if (ch !== chapter()) {
    route();
    return;
  }
  s.path = i;
  s.routed = chapter();
  closePanel();
  draft();
}
function chapter() {
  return Math.min(5, Math.floor((s.night - 1) / 10));
}
function goal() {
  return goals[chapter()] + [0, 2, 1][s.path];
}
function pool() {
  return Array.from({ length: perks.length }, (_, i) => i)
    .filter((i) => !has(i))
    .sort(
      (a, b) =>
        rand(1000 + s.deck.length * 50 + a) -
        rand(1000 + s.deck.length * 50 + b),
    )
    .slice(0, 3);
}
function pending() {
  return Math.min(12, Math.ceil(s.night / 5)) - s.deck.length;
}
function draft() {
  if (!pending()) return collection();
  panel(
    "经营卡 · 三选一",
    '<small>本局永久有效 · 可叠加不同卡 · 每五天获得一次选择，共十二次</small><div class="cards">' +
      pool()
        .map((i) =>
          btn(
            "<strong>✦</strong><h2>" + perks[i][0] + "</h2>" + perks[i][1],
            "take(" + i + ")",
          ),
        )
        .join("") +
      "</div><p>可以先返回，未选次数会保留。</p>",
  );
}
function take(i) {
  if (!pending() || !pool().includes(i)) return;
  s.deck.push(i);
  closePanel();
  flash = 1;
  say("获得「" + perks[i][0] + "」");
  if (s.deck.length === 1 && s.night === 1) showBill();
}
function collection() {
  panel(
    "本局收藏 · " + s.deck.length + " 张",
    "<p>纪念物　" +
      (s.k < 0 ? "未携带" : keeps[s.k].join(" · ")) +
      "</p>" +
      s.deck
        .map(
          (i) =>
            "<article><b>" +
            perks[i][0] +
            "</b>　" +
            perks[i][1] +
            "</article>",
        )
        .join("") +
      "<p>通关收藏　" +
      meta.wins +
      " 次</p>" +
      keeps
        .map(
          (a, i) =>
            "<p>" +
            (i < meta.wins ? "★ " : "第 " + (i + 1) + " 次通关　") +
            a.join(" / ") +
            "</p>",
        )
        .join(""),
  );
}
function mapBtn() {
  if (!s.ended && s.routed !== chapter()) route();
  else draft();
}
function settle() {
  if (s.ended || s.night % 10) return;
  let pass = s.sets >= 2 && side()[1],
    ch = chapter();
  if (pass) {
    s.medals++;
    s.fans += (ch + 1) * (s.path === 1 ? 20 : 10);
  }
  s.records.push(
    challenges[ch] +
      "　" +
      s.sets +
      " / 3 场" +
      (pass ? "　★ 达成" : "　未达成" + (side()[1] ? "" : " · 附加目标未完成")),
  );
  if (s.night === 60) {
    s.ended = 1;
    meta.played++;
    s.won = pass && s.medals >= 4 ? 1 : 0;
    if (s.won) meta.wins++;
    s.points =
      s.extraScore +
      s.tourStars * 400 +
      s.high * 150 +
      s.bursts * 25 +
      s.fans +
      s.medals * 500 +
      s.orders * 20 +
      s.met.length * 50;
    meta.best = Math.max(meta.best, s.points);
    s.award = s.won && meta.wins <= 8 ? meta.wins - 1 : -1;
    try {
      localStorage[mk] = JSON.stringify(meta);
    } catch {}
  }
  s.path = 0;
}
function finish() {
  panel(
    s.won ? "★ 星夜巡演成功" : "巡演落幕 · 再来一次",
    "<p>局号 " +
      s.seed +
      "　·　" +
      s.points +
      " 分　·　最高 " +
      meta.best +
      " 分</p><article>赢下 " +
      s.tourStars +
      " 场 · 最长连胜 " +
      s.high +
      "<br>加演 " +
      s.encores +
      " 场 / 爆发打赏 " +
      s.solos +
      " 次<br>高难奖励 +" +
      s.extraScore +
      " 分</article>" +
      s.records.map((t) => "<div>" + t + "</div>").join("") +
      "<article>" +
      (s.award >= 0
        ? "解锁纪念物　" + keeps[s.award].join("　")
        : s.won
          ? "通关成功，已收集全部纪念物。"
          : "通关要求为收官章达标，且累计取得至少四枚奖章。") +
      "</article>" +
      btn("继续自由经营", "closePanel()") +
      btn("新一局", "startMenu(s.loc)") +
      btn("看本局收藏", "collection()"),
  );
}
function routeHUD() {
  if (s.loc < 0) return;
  liveHud();
  $("task").innerText = s.ended ? "结局" : "目标 " + (side()[1] ? "✓" : "…");
  $("fest").innerText =
    s.night < s.festival
      ? parties[s.visitors][0] + " " + (s.festival - s.night) + "天"
      : "主题夜";
  $("year").innerText = places[s.loc][1] + " · 城市年鉴";
  $("arc").style.width =
    Math.min(100, ((s.night - 1 + s.t / 60) * 100) / 60) + "%";
  $("selectCard").innerText =
    (!s.ended && s.routed !== chapter() ? "选路线 · " : "") +
    (pending() ? "选卡 ×" + pending() : "收藏");
  $("goal").innerHTML =
    "<b>★ " +
    (s.ended
      ? "自由经营 · " + s.points + " 分"
      : challenges[chapter()] +
        "　胜 " +
        s.sets +
        "/3 场 · 第 " +
        endDay() +
        " 天末换客") +
    "</b><br><small>奖章 " +
    s.medals +
    "/6 · 连胜 " +
    s.combo +
    " · 附加目标" +
    (side()[1] ? " ✓" : "未完成") +
    "</small>";
  if (
    tab === 4 &&
    $("journey").dataset.rev !== [s.orders, s.medals, s.path, s.ended].join()
  ) {
    $("journey").dataset.rev = [s.orders, s.medals, s.path, s.ended].join();
    $("journey").innerHTML =
      "<p>" +
      blocks[activeBlock()][0] +
      " · " +
      ["社区舞会", "精品现场", "器材市集"][s.path] +
      "</p><small>" +
      blocks[activeBlock()][1] +
      "<br>末章达标且至少四枚奖章通关。详见左下角「目标」。</small><p>局号 " +
      s.seed +
      " · 奖章 " +
      s.medals +
      " · 点歌 " +
      s.orders +
      "</p>" +
      btn("经营卡与纪念物", "collection()") +
      btn("街区年鉴", "journal()") +
      (s.ended ? btn("查看结局", "finish()") : "");
  }
}
