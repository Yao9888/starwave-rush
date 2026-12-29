let last = Date.now(),
  offline = 0;
function away() {
  let dt = Math.max(0, Math.min(14400, (Date.now() - s.last) / 1000));
  if (dt > 60 && s.loc >= 0) {
    let a = s.star,
      rush = s.rush;
    s.rush = 0;
    s.star = -1;
    offline = Math.max(
      0,
      Math.floor((income() * Math.min(600, dt) * 0.05) / 60),
    );
    s.star = a;
    s.rush = rush;
    s.money += offline;
    log("离线收入 ¥" + offline);
  }
}
away();
let msg = offline ? "离线收入 ¥" + offline + "　" : "";
if (s.daily !== new Date().toDateString()) {
  s.daily = new Date().toDateString();
  msg += "从四块地砖开始 · 点击人物看故事";
}
render();
if (s.loc < 0) startMenu();
else {
  realTime();
  save();
  say(msg || "欢迎回来 · 点击舞厅继续音乐");
}
let spawn = 6,
  frame = 0;
function animate() {
  let now = Date.now(),
    dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  if (s.loc >= 0 && !stop && !document.hidden) {
    T += dt;
    flash = Math.max(0, flash - dt);
    s.worked += dt;
    step(dt * rate);
    $("clock").textContent = timeText();
    $("fill").style.width = s.t / 0.6 + "%";
    spawn -= dt;
    if (spawn < 0) {
      spawn = 28;
      coin = { x: 220 + Math.random() * 422, y: 245 + Math.random() * 164 };
    }
    pos =
      0.5 + 0.48 * Math.sin((playing ? ac.currentTime - epoch : T) * Math.PI);
    $("needle").style.left = pos * 100 + "%";
  }
  if (((s.loc >= 0 && !stop) || frame === 0) && now - frame >= 32) {
    scene();
    frame = now;
  }
  requestAnimationFrame(animate);
}
setInterval(() => {
  if (!document.hidden && s.loc >= 0) {
    hud();
    save();
  }
}, 750);
let hiddenAt = 0;
function background(now) {
  if (!hiddenAt || stop || s.loc < 0) return;
  let elapsed = Math.min(3600, Math.max(0, (now - hiddenAt) / 1000));
  hiddenAt = now;
  step(elapsed * rate);
  s.worked += elapsed;
  save();
}
setInterval(() => {
  if (document.hidden) background(Date.now());
}, 1000);
document.onvisibilitychange = () => {
  let now = Date.now();
  if (document.hidden) {
    hiddenAt = now;
    save();
  } else {
    background(now);
    hiddenAt = 0;
    last = now;
    render();
    save();
  }
};
onpagehide = () => {
  if (!document.hidden) save();
};
animate();
