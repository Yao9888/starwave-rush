function drawShop() {
  let html = "";
  if (!tab)
    html =
      "<h3>装修　<small>舞池 " +
      tiles() +
      " / 30 块 · 每砖多容纳 1 人</small></h3>" +
      [3, 1, 0, 2, 4]
        .map((i) => {
          let l = s.lv[i],
            done = l === max(i),
            title = i === 3 ? "铺第 " + (tiles() + 1) + " 块地砖" : items[i][l],
            hint = [
              "每客 +¥1",
              "客源 +1",
              "每客 +¥2",
              "舞池容量 +1",
              "基础收入 +6%",
            ][i];
          return (
            '<button onclick="buy(' +
            i +
            ')" ' +
            (done ? "disabled" : "") +
            "><i>" +
            (done ? "满级" : "¥ " + fmt(cost(i))) +
            "</i>" +
            (done ? names[i] : title) +
            " <em>" +
            (i === 3 ? "" : l + "/8") +
            '</em><br><small id="hint' +
            i +
            '">' +
            hint +
            "</small></button>"
          );
        })
        .join("");
  if (tab === 4)
    html =
      "<h3>巡回路线 · " + grades[s.lv[4]] + '</h3><div id="journey"></div>';
  if (tab === 5) html = '<div id="street"></div>';
  if (tab === 1)
    html =
      "<h3>明星驻场 · 每场 " +
      (has(3) ? 90 : 60) +
      " 秒</h3>" +
      stars
        .map(
          (n, i) =>
            "<button " +
            (s.star >= 0 || tiles() < [9, 17, 25][i] ? "disabled" : "") +
            ' onclick="hire(' +
            i +
            ')"><i>¥ ' +
            fee(i) +
            "</i>" +
            n +
            "<br><small>需 " +
            [9, 17, 25][i] +
            " 砖 · 吸引 " +
            [4, 8, 14][i] +
            " 人 · 每客 +¥" +
            [4, 9, 15][i] +
            "</small></button>",
        )
        .join("") +
      '<small>演出费即时扣除。满场也有消费加成。<br><em id="concert"></em></small>';
  if (tab === 2)
    html =
      "<h3>今日想听　<em>" +
      genres[wish()] +
      "</em></h3>" +
      genres
        .map(
          (n, i) =>
            '<button class="' +
            (i === s.style ? "on" : "") +
            '" onclick="choose(' +
            i +
            ')">' +
            n +
            " · " +
            titles[i] +
            "　" +
            (i === wish() ? "★ 7 砖起 +2 人" : "") +
            "</button>",
        )
        .join("") +
      "<h3>票价策略</h3><nav>" +
      ["亲民", "标准", "高端"]
        .map(
          (n, i) =>
            '<button class="' +
            (i === s.price ? "on" : "") +
            '" onclick="s.price=' +
            i +
            ';render()">' +
            n +
            "</button>",
        )
        .join("") +
      " </nav><p><small>亲民 +2 人，每客 −¥" +
      (has(11) ? 0 : 2) +
      "<br>高端 −4 人，每客 +¥" +
      (has(15) ? 6 : 2) +
      "</small></p>";
  if (tab === 2)
    html +=
      '<button id="bank" onclick="changeBank()">' +
      (classic
        ? "返回城市原声 · " + cityTitles[s.loc]
        : "当前城市原声 · 点此切经典曲库") +
      "</button>";
  if (tab === 3)
    html =
      '<h3>营业记录</h3><div id="logs"></div><p><small>每分钟一天，关页最多按 10 分钟的 5% 净利结算，不推进赛季。<br>换电脑或移动文件前请导出存档。</small></p><nav><button onclick="backup()">导出</button><button onclick="$(\'importer\').click()">读档</button><button onclick="resetGame()">重开</button></nav>';
  $("shop").innerHTML = html;
  if (tab === 3) $("logs").innerText = s.logs.join("\n") || "首日营业中…";
}
function render() {
  $("tabs").innerHTML = ["装修", "明星", "策划", "档案", "品牌", "街区"]
    .map(
      (n, i) =>
        '<button onclick="tab=' +
        i +
        ';render()" class="' +
        (tab === i ? "on" : "") +
        '">' +
        n +
        "</button>",
    )
    .join("");
  drawShop();
  hud();
}
function requestSong() {
  return (
    (s.night + s.branch + 1 + (s.night === 1 ? 0 : rand(330 + s.night) % 3)) % 3
  );
}
function need() {
  return [3, 5, 4, 6][(s.night - 1) % 4];
}
function hud() {
  if (s.loc >= 0) updateMixer();
  if (tab === 5 && !$("street").matches(":active")) showStreet();
  if (tab === 1 && $("concert"))
    $("concert").innerText =
      s.star < 0
        ? "空台 · 按游戏时间计费"
        : stars[s.star] +
          " 还剩 " +
          Math.ceil(s.left) +
          " 秒 · 每客 +¥" +
          [4, 9, 15][s.star];
  $("cash").textContent =
    "¥ " +
    (s.money < 100
      ? (Math.floor(s.money * 100) / 100).toFixed(2)
      : fmt(s.money));
  $("day").textContent = "第 " + s.night + " 天";
  $("fans").innerHTML = "★ 粉丝 <b>" + fmt(s.fans) + "</b>";
  $("crowd").innerHTML = "客人 <em>" + count() + " / " + cap() + "</em>";
  $("notice").innerHTML =
    "<b>◆ " +
    grades[s.lv[4]] +
    "</b>　" +
    genres[s.style] +
    "<br><small>" +
    (s.star >= 0
      ? stars[s.star] + " 驻场 " + Math.ceil(s.left) + " 秒"
      : s.lv[1] >= 4
        ? "驻场 DJ · 小浪"
        : "自助点唱 · " + places[Math.max(0, s.loc)][1]) +
    "</small><br><small>" +
    (s.done
      ? "★ 点歌完成 · 累计 " + s.orders + " 单"
      : "点歌 · " + genres[requestSong()] + "　命中 " + s.hits + "/" + need()) +
    "</small>";
  $("clock").textContent = timeText();
  $("fill").style.width = s.t / 0.6 + "%";
  $("report").innerHTML =
    "今日净赚 <b>¥ " +
    (s.earned - s.out).toFixed(1) +
    "</b>　<em>¥ " +
    income().toFixed(1) +
    " / 分钟</em><br><small>" +
    (tiles() >= 7 && s.style !== wish()
      ? "客人想听" + genres[wish()] + "，去策划换歌吧"
      : count() === cap()
        ? "满场 · 铺地砖扩大舞池"
        : "点左下看客群 · 满热度按 F 爆发") +
    "</small>";
  if (
    $("person").style.display === "block" &&
    s.history[chosen] &&
    !$("person").matches(":active")
  )
    card();
  if (!tab)
    for (let i = 0; i < 5; i++) {
      let a = $("hint" + i),
        l = s.lv[i];
      if (l === max(i)) a.textContent = "已完成全部升级";
      else {
        let left = Math.ceil(cost(i) - s.money - 1e-7);
        a.textContent =
          ["每客 +¥1", "客源 +1", "每客 +¥2", "容量 +1", "基础收入 +6%"][i] +
          " · " +
          (gate(i) || (left > 0 ? "还差 ¥" + fmt(left) : "可购买"));
        a.style.color = !gate(i) && left <= 0 ? "#83ffd6" : "#bfcfd2";
      }
    }
  $("mix").classList.toggle("wide", has(21));
  routeHUD();
}
