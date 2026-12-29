let pos = 0;
function tip(n) {
  s.money += n;
  s.earned += n;
  hud();
  tone(880, 0.09);
}
let lastBeat = -1;
function hit() {
  if (stop) return;
  let mark = $("mark");
  mark.style.left = pos * 100 + "%";
  mark.style.opacity = 1;
  clearTimeout(mark.timer);
  mark.timer = setTimeout(() => (mark.style.opacity = 0), 420);
  let good = Math.abs(pos - 0.5) <= (has(21) ? 0.16 : 0.11) + 1e-9;
  mark.style.background = good ? "#ffdd65" : "#ff5e87";
  if (good) {
    let b = T;
    if (lastBeat >= 0 && b - lastBeat < 0.55) {
      $("combo").innerText = "命中 · 本拍已计分";
      return;
    }
    lastBeat = b;
    soloHit();
    if (!s.done && s.style === requestSong() && ++s.hits >= need()) {
      s.done = 1;
      s.orders++;
      let reward =
        1 + (has(22) ? 8 : 0) + (s.k === 0 ? 1 : 0) + Math.floor(sum() / 4);
      s.money += reward;
      s.earned += reward;
      s.fans += has(19) ? 4 : 1;
      say("点歌完成 · +¥" + reward + " · 粉丝 +" + (has(19) ? 4 : 1));
      if (tab === 4) drawShop();
    }
    streak = Math.min(99, streak + 1);
    charge(9 + (streak % 5 === 0 ? 10 : 0));
    cheers(2);
    let n =
      (has(4) ? 2 : 1) *
      (0.05 + Math.min(2, Math.floor(streak / 5)) * 0.05) *
      (1 + Math.floor(sum() / 8));
    tip(n);
    $("combo").innerText = "命中 ×" + streak + "　+¥" + n.toFixed(2);
  } else {
    streak = 0;
    s.strike = 0;
    $("combo").innerText = "错拍 · 看白线进绿区";
  }
}
document.addEventListener("keydown", (e) => {
  if (
    e.code === "KeyF" &&
    !e.repeat &&
    s.loc >= 0 &&
    e.target.tagName !== "INPUT"
  ) {
    unleash();
    liveHud();
  }
  if (
    e.code === "Space" &&
    s.loc >= 0 &&
    ($("modal").hidden || $("modal").classList.contains("side")) &&
    e.target.tagName !== "INPUT"
  ) {
    e.preventDefault();
    if (!e.repeat) {
      if (!started && !muted) startAudio();
      hit();
    }
  }
});
$("scratch").onpointerdown = (e) => {
  if (e.button === 0) hit();
};
C.onpointerdown = (e) => {
  if (stop || e.button !== 0) return;
  let r = C.getBoundingClientRect(),
    x = ((e.clientX - r.left) * 910) / r.width,
    y = ((e.clientY - r.top) * 578) / r.height;
  if (coin && Math.hypot(x - coin.x, y - coin.y) < 35) {
    let n =
      1 + Math.floor(sum() / 9) + (has(17) ? 3 : 0) + (s.k === 3 ? 0.5 : 0);
    tip(n);
    coin = null;
    say("客人小费 +¥" + n);
  } else {
    let pick = [...targets]
      .reverse()
      .find((p) => Math.abs(x - p.x) < 19 && y > p.y - 76 && y < p.y + 5);
    if (pick) {
      chosen = pick.i;
      card();
    } else if (Math.hypot(x - catX, y - 456) < 36) {
      if (s.extra) return say("橘子在打呼噜…");
      s.extra = 1;
      tip(1);
      say("橘子从沙发底下扒出 ¥1！");
    } else hit();
  }
};
$("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    say("请按 F11 切换全屏");
  }
};
document.onfullscreenchange = () =>
  ($("full").innerText = document.fullscreenElement ? "退出全屏" : "全屏");
$("speed").onclick = () => {
  $("speed").innerText = (rate = rate === 1 ? 3 : 1) + "×";
};
$("pause").onclick = () => {
  stop = !stop;
  sync();
  $("pause").innerText = stop ? "▶ 继续" : "暂停";
  save();
};
function backup() {
  save();
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ run: s, meta })], { type: "application/json" }),
  );
  a.download = "Starwave-" + s.night + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
$("importer").onchange = async (e) => {
  try {
    let file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    let o = JSON.parse(await file.text());
    let mm = o.meta;
    o = o.run;
    if (
      !valid(o) ||
      !mm ||
      !Array.isArray(mm.album) ||
      !mm.album.every((i) => Number.isInteger(i) && i >= 0 && i < 12) ||
      ![mm.wins, mm.best, mm.played].every(Number.isSafeInteger)
    ) {
      alert("请选择世界巡回版存档。旧版请继续在原文件游玩。");
      return;
    }
    if (confirm("载入此局并保留已解锁的纪念物与手账？")) {
      s = { local: [], ...o };
      meta = {
        wins: Math.max(meta.wins, mm.wins),
        played: Math.max(meta.played, mm.played),
        best: Math.max(meta.best, mm.best),
        album: [...new Set([...meta.album, ...mm.album])],
      };
      persist();
      location.reload();
    }
  } catch {
    alert("存档格式不正确，原进度未改变");
  }
  e.target.value = "";
};
function resetGame() {
  if (confirm("放弃本局重新开店？保留手账和纪念物。")) {
    startMenu(s.loc);
  }
}
