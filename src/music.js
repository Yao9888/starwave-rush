function tone(freq, len, type = "sine", vol = 0.065) {
  if (!enabled || stop) return;
  let a = ac.createOscillator(),
    v = ac.createGain(),
    t = ac.currentTime;
  a.type = type;
  a.frequency.value = freq;
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0001, t + len);
  a.connect(v);
  v.connect(master);
  a.start();
  a.stop(t + len);
}
const titles = ["玻璃星球", "零点列车", "霓虹汽水"];
const cityTitles = [
  "滇池晚风",
  "道顿堀夜航",
  "海湾柠檬糖",
  "塞纳河来信",
  "河口的鼓点",
  "高原铜色月",
  "广场小号手",
  "旧唱机与海",
  "巴伊亚海岸",
  "花车过街",
  "港湾回声",
  "珊瑚星光",
];
let master,
  playing,
  epoch = 0,
  version = 0,
  enabled = false,
  started = false,
  muted = false,
  classic = false,
  cache = new Map(),
  lastCity = -1;
try {
  muted = localStorage.swMute === "1";
  classic = localStorage.swClassic === "1";
  $("vol").value = localStorage.swVol || 48;
} catch {}
function pref() {
  try {
    localStorage.swMute = +muted;
    localStorage.swClassic = +classic;
    localStorage.swVol = $("vol").value;
  } catch {}
}
function volume() {
  if (master)
    master.gain.setTargetAtTime(+$("vol").value / 100, ac.currentTime, 0.03);
}
$("vol").oninput = () => {
  pref();
  volume();
};
function track() {
  return s.loc < 0
    ? 0
    : s.star >= 0
      ? 4 + s.loc * 2
      : classic
        ? s.style
        : 3 + s.loc * 2;
}
function trackName(i) {
  return i < 3
    ? titles[i]
    : cityTitles[Math.floor((i - 3) / 2)] + (i % 2 ? "" : " · 现场");
}
function updateMixer() {
  $("music").textContent = enabled ? "♫ 音乐开" : "♫ 音乐关";
  $("now").textContent =
    (enabled ? "♫ " : "▷ ") +
    (s.star >= 0 ? stars[s.star] + " · " : "") +
    trackName(track());
  $("now").title = "点此切换城市原声和经典曲库";
}
function fade() {
  if (!playing) return;
  let t = ac.currentTime;
  playing.gain.gain.cancelScheduledValues(t);
  playing.gain.gain.setTargetAtTime(0, t, 0.12);
  playing.src.stop(t + 0.65);
  playing = null;
}
async function play() {
  let i = track(),
    k = ++version;
  updateMixer();
  if (!enabled) {
    fade();
    return;
  }
  if (playing?.i === i) return;
  try {
    if (!cache.has(i)) {
      let data = atob(tracks[i]),
        u = new Uint8Array(data.length);
      for (let j = 0; j < data.length; j++) u[j] = data.charCodeAt(j);
      cache.set(i, ac.decodeAudioData(u.buffer));
    }
    let buf = await cache.get(i);
    if (k !== version) return;
    while (cache.size > 4) {
      let a = cache.keys().next().value;
      if (a === i) {
        cache.delete(a);
        cache.set(i, Promise.resolve(buf));
      } else cache.delete(a);
    }
    fade();
    let src = ac.createBufferSource(),
      gain = ac.createGain();
    src.buffer = buf;
    src.loop = true;
    src.loopEnd = Math.min(32, buf.duration);
    src.connect(gain);
    gain.connect(master);
    epoch = ac.currentTime + 0.018;
    gain.gain.setValueAtTime(0, epoch);
    gain.gain.linearRampToValueAtTime(0.9, epoch + 0.28);
    src.start(epoch);
    playing = { src, gain, i };
    updateMixer();
  } catch (e) {
    cache.delete(i);
    if (k === version) {
      enabled = false;
      fade();
      updateMixer();
      say("音乐加载失败，可点音乐重试");
    }
  }
}
function sync() {
  if (ac) {
    if (stop) ac.suspend().catch(() => {});
    else ac.resume().catch(() => {});
  }
}
function startAudio() {
  if (muted || s.loc < 0) return;
  try {
    if (!ac) {
      ac = new AudioContext();
      master = ac.createGain();
      master.connect(ac.destination);
      volume();
    }
    started = true;
    enabled = true;
    sync();
    play();
  } catch {
    enabled = false;
    say("此浏览器不支持音频，仍可经营");
  }
}

$("music").onclick = () => {
  muted = enabled;
  pref();
  if (muted) {
    enabled = false;
    play();
  } else startAudio();
};
function changeBank() {
  classic = !classic;
  pref();
  if (enabled) play();
  else updateMixer();
  if (tab === 2) drawShop();
  say(
    (classic
      ? "经典曲库 · " + titles[s.style]
      : "城市原声 · " + cityTitles[s.loc]) +
      (s.star >= 0 ? "，驻场结束后生效" : ""),
  );
}
$("now").onclick = changeBank;
function choose(i) {
  s.style = i;
  classic = true;
  pref();
  render();
  save();
  if (!muted) startAudio();
  else updateMixer();
  if (s.star >= 0) say("选曲已更新 · 驻场结束后播放");
}
document.addEventListener(
  "pointerdown",
  (e) => {
    if (
      !started &&
      !muted &&
      s.loc >= 0 &&
      e.target !== $("music") &&
      e.target !== $("vol") &&
      !stop
    )
      startAudio();
  },
  { capture: true },
);
