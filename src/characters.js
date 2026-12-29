let targets = [],
  chosen = 1,
  catX = 0;
const namesPool =
  "小满 阿川 夏禾 林澈 朵拉 麦子 安娜 阿杰 南希 小乔 阿伦 沙米 晴子 诺拉 凯文 阿雅 艾米 小柚 玛雅 阿德 阿明 里奥 苏菲 圆圆 柚木 卡洛 安迪 安琪 艾达 艾文 悠悠 小北 小海 阿塔 丹尼 阿布 米娅 艾迪 尼娜 洛伊 阿泽 花花 吉姆 阿黛 蓝蓝 文森 小朴 阿宁".split(
    " ",
  );
const stories = [
  "修表师｜跟外公学了十年修表，最爱找鼓点最准的唱片。",
  "面包师｜凌晨四点就得起床，跳完一支歌还要回去揉面。",
  "护士｜刚调到白班，想把以前错过的周末补回来。",
  "公交司机｜开过三条夜班线，闭着眼也知道几点该走。",
  "花店店主｜以前学过芭蕾，如今在街角卖自己种的花。",
  "裁缝｜给乐队改过演出服，攒钱想开工作室。",
  "录音师｜把雨声录进磁带，正在做第一张独立专辑。",
  "厨师｜小时候在后厨用锅盖打节奏，现在还是乐队鼓手。",
  "摄影师｜从拍证件照起步，喜欢记录老街消失前的样子。",
  "木匠｜第一次做的椅子还在家里，想给舞厅修张长凳。",
  "教师｜带过合唱团，每周留一个晚上给自己。",
  "邮递员｜骑车穿过半座城，下班后总爱找个角落歇脚。",
  "画师｜白天画电影海报，晚上来观察不同人的舞姿。",
  "图书管理员｜整理旧唱片时听到了放克，从此迷上跳舞。",
  "汽修工｜和同事组过舞团，最近终于凑齐排练时间。",
  "车站售票员｜听过上千个离别故事，喜欢热闹的地方。",
];
const staff = {
  100: [
    "小浪",
    "驻场 DJ｜从修收音机起步，第一次替人救场时带错了唱片箱，靠观众点歌撑完了整晚。",
  ],
  103: ["阿梨", "调饮师｜以前在果园工作，拿手的是薄荷橙汁。"],
  106: ["阿桃", "歌手｜从车站旁的小舞台唱起，第一笔演出费拿来租了间排练室。"],
  107: ["蓝电双子", "组合｜兄妹俩从商场巡演起家，哥哥混音，妹妹领舞。"],
  108: ["星河天后", "歌手｜从和声歌手成长为巡演主唱，每年都会回小店演出。"],
};
const moves =
  "摆臂摇摆 踢踏步 侧身滑翔 交叉步 低位弹跳 举手跃动 拍手律动 同步排舞 靠墙歇脚 接歌打碟 调制饮料 跟朋友聊天 喝果汁 走动".split(
    " ",
  );
function profile(i) {
  if (i >= 201 && i <= 212) {
    let j = i - 201,
      p = places[j];
    return { name: p[2], bio: p[3] + "｜" + p[4], like: j % 3, dance: j % 8 };
  }
  let entry = staff[i] || [namesPool[i - 1], stories[(i - 1) % 16]];
  return {
    name: entry[0],
    bio: entry[1],
    like: rand(i + 701) % 3,
    dance: rand(i + 121) % 8,
  };
}
function remember(i) {
  let m = (s.history[i] ??= { first: s.night, n: 0, branch: s.branch });
  if (m.last !== s.night || m.shop !== s.branch) {
    m.n++;
    m.last = s.night;
    m.shop = s.branch;
    m.chat = 0;
    m.drink = 0;
  }
  return m;
}
function roster() {
  let a = [201 + ((Math.max(0, s.loc) + Math.floor((s.night - 1) / 5)) % 12)],
    start = (Math.floor((s.night - 1) / 3) * 7 + rand(124)) % 48;
  for (let k = 1; k < count(); k++) a.push(((start + k) % 48) + 1);
  return a;
}
function card() {
  let p = profile(chosen),
    m = s.history[chosen],
    q = targets.find((t) => t.i === chosen);
  $("person").style.display = "block";
  $("person").innerHTML =
    "<button style=\"float:right\" onclick=\"$('person').style.display='none'\">×</button><b>" +
    p.name +
    "　·　" +
    (q ? moves[q.mode] : "已离场") +
    "</b><p>" +
    p.bio +
    "</p><small>爱听" +
    genres[p.like] +
    " · 拿手动作 " +
    moves[p.dance] +
    "<br>初遇于 " +
    places[s.loc][1] +
    "第 " +
    Number(m.first) +
    " 天 · 出现 " +
    Number(m.n) +
    " 天<br>" +
    (m.pal
      ? "最近聊过天的人 · " +
        profile(Number(m.pal)).name +
        "　社交 " +
        Number(m.bonds) +
        " 次"
      : "还没在这里交到新朋友") +
    "</small>" +
    (chosen >= 201
      ? "<p>" +
        btn("听当地故事 →", "culture(" + (chosen - 201) + ",true)") +
        "</p>"
      : "");
}
const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
function showStreet() {
  let [power, wage, stock] = bills();
  $("street").innerHTML =
    "<h3>" +
    days[s.night % 7] +
    " · " +
    (s.night % 5 === 0
      ? "骤雨 · 避雨客 +1"
      : s.night % 7 === 5 || s.night % 7 === 6
        ? "周末乐队 · 客源 +2"
        : "街坊的夜晚") +
    "</h3><p>每分钟流水 ¥" +
    gross().toFixed(1) +
    "　净利 ¥" +
    income().toFixed(1) +
    "</p><small>电费含摊位 " +
    power.toFixed(2) +
    " · 工资 " +
    wage +
    " · 饮料 " +
    stock.toFixed(2) +
    " / 分<br>今日营业支出 ¥" +
    s.out.toFixed(2) +
    "（含演出费）</small><p>点歌单 · " +
    genres[requestSong()] +
    "　" +
    s.hits +
    "/" +
    need() +
    "</p><small>去策划换歌，命中送小费与口碑。除周六，清晨交班前十秒客源 −2。</small><h3>街坊计划 · 今日选一次</h3>" +
    (s.event
      ? "<em>" +
        (s.event === 1 ? "乐队正在街口招揽客人" : "送街坊回家，收获了好评") +
        "</em>"
      : '<button onclick="action(1)">¥3 请乐队揽客 · 今日客源 +3</button><button onclick="action(2)">¥6 补贴夜班车 · 粉丝 +3</button>');
}
function action(n) {
  if (!s.event && spend(n * 3)) {
    s.out += n * 3;
    s.event = n;
    if (n === 2) s.fans += 3;
    save();
    hud();
  }
}
function cityArt() {
  let guide = targets.find((q) => q.i >= 201);
  if (guide) {
    if (s.met.includes(guide.i - 201))
      light("#50ffce77", guide.x, guide.y - 62, 16);
    label("★", guide.x, guide.y - 59 + Math.sin(T * 4) * 3, "#ffdf75", 22);
  }

  if (s.night >= 56 && s.night <= 60) {
    for (let j = 0; j < 4; j++) {
      let age = (T * 0.52 + j * 0.25) % 1;
      for (let n = 0; n < 14; n++) {
        let theta = n * 0.449;
        oval(
          pal[(j + n) % 5],
          90 + j * 238 + Math.cos(theta) * age * 54,
          44 + age * age * 55 + Math.sin(theta) * age * 56,
          2.8 * (1 - age),
        );
      }
    }
  }
  if (s.night < s.festival) {
    for (let z = 0; z < 25; z++) {
      let x = 60 + z * 33,
        y = 35 + Math.sin(z * 0.5) * 12;
      line("#d2a548", 1, x, y, x + 33, 35 + Math.sin((z + 1) * 0.5) * 12);
      poly(
        pal[(z + s.visitors) % 5],
        x,
        y,
        x + 16,
        y + 3,
        x + 7 + Math.sin(T * 3) * 5,
        y + 19,
      );
    }
  }
  if (s.night % 5 === 0)
    for (let i = 0; i < 64; i++) {
      let x = (i * 93) % 910,
        y = (i * 33 + T * 240) % 550;
      if (Math.abs(x - 455) > 385 || y < 32)
        line("#699cc6", 1, x, y, x - 3, y + 9);
    }
  catX = 170 + Math.sin(T * 0.32) * 64;
  let x = catX,
    y = 460 + Math.sin(10 * T) * 2;
  oval("#0006", x, 469, 24, 5);
  line(
    "#ef9e41",
    5,
    x - 9,
    y,
    x - 23,
    y - 5,
    x - 21,
    y - 17 + Math.sin(T * 4) * 6,
  );
  oval("#fb9b36", x, y, 14, 8);
  oval("#ffbe68", x + 10, y - 10, 10, 9);
  for (let k of [4, 14]) {
    poly("#ffb355", x + k - 3, y - 15, x + k, y - 24, x + k + 4, y - 14);
    line("#22142a", 2, x + k + 1, y - 10, x + k + 3, y - 10);
  }
  if (T % 16 < 4) label(s.extra ? "呼噜…" : "喵 ♪", x, 423, "#ffe398", 13);
  let q = targets.filter((t) => t.i < 100 && t.mode !== 13)[
    Math.floor(T / 8) %
      Math.max(1, targets.filter((t) => t.i < 100 && t.mode !== 13).length)
  ];
  if (guide && T % 20 > 15) {
    let tx = guide.x,
      ty = guide.y - 108;
    rect("#153447", tx - 74, ty, 148, 23);
    label(
      places[guide.i - 201][2] + " · " + places[guide.i - 201][3],
      tx,
      ty + 16,
      "#ffe699",
      13,
    );
  } else if (q && T % 8 < 3.8) {
    let msg =
      q.mode === 11
        ? s.history[q.i]?.bonds > 1
          ? "老地方见！"
          : "你也常来吗？"
        : q.mode === 12
          ? "多加冰！"
          : q.mode === 8
            ? "让我喘口气…"
            : q.mode === 7
              ? "左！另一边！"
              : s.t > 50 && s.night % 7 !== 6
                ? "早班车快到了！"
                : s.night % 5 === 0
                  ? "谁拿了我的伞？"
                  : [
                      "这首我会跳。",
                      "慢半拍，跟着我。",
                      "周末还来吗？",
                      "帮我留个座。",
                      "下首我来点！",
                      "再来一首！",
                    ][Math.floor(T / 8) % 6];
    rect("#fff3cc", q.x - 53, q.y - 91, 106, 22);
    poly("#fff3cc", q.x - 4, q.y - 70, q.x + 6, q.y - 70, q.x, q.y - 63);
    label(msg, q.x, q.y - 75, "#252338", 13);
  }
}
