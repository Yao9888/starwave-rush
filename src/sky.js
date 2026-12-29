function daylight() {
  const south = [8, 10, 11].includes(s.loc),
    cycle = (((s.night - 1) % 16) + s.t / 60) / 4,
    season = (Math.floor(cycle) + (south ? 2 : 0)) % 4,
    hour = (7 + s.t * 0.4) % 24;
  const sun = Math.sin(((hour - 6) * Math.PI) / 12),
    day = Math.max(0, Math.min(1, 0.43 + sun * 1.38)),
    gold = Math.max(0, 1 - Math.abs(sun) * 2.35);
  return { season, hour, sun, day, gold };
}
function mixRGB(a, b, f) {
  return a.map((v, i) => v + (b[i] - v) * f);
}
function haze(a, b, f, c, d) {
  return (
    "rgb(" +
    mixRGB(mixRGB(a, b, f), c, d)
      .map(Math.round)
      .join(",") +
    ")"
  );
}
function sky() {
  let { season, hour, sun, day, gold } = daylight(),
    km = s.loc === 0,
    tint = [
      [126, 201, 240],
      [63, 183, 228],
      [122, 188, 220],
      [151, 199, 224],
    ][season];
  let grad = g.createLinearGradient(0, 0, 0, 390);
  grad.addColorStop(
    0,
    haze([13, 25, 65], tint, day, [194, 133, 179], gold * 0.78),
  );
  grad.addColorStop(
    0.59,
    haze([63, 60, 113], [244, 246, 224], day, [255, 172, 112], gold),
  );
  grad.addColorStop(
    1,
    haze([35, 53, 93], [176, 218, 232], day, [255, 207, 154], gold),
  );
  rect(grad, 0, 0, 910, 578);
  for (let i = 0; i < 77; i++)
    oval(
      "rgba(255,255,245," + (1 - day) * (0.52 + 0.33 * Math.sin(i + T)) + ")",
      rand(i + 554) % 910,
      rand(i + 102) % 215,
      1 + (i % 2) * 0.45,
    );
  let angle = ((hour - 6) * Math.PI) / 12,
    x = 455 - 358 * Math.cos(angle) * (sun > 0 ? 1 : -1),
    y = 176 - 146 * Math.abs(sun);
  light(sun > 0 ? "#fff4cdda" : "#b5cfff8a", x, y, 82);
  oval(sun > 0 ? "#fff6c2" : "#e0edff", x, y, sun > 0 ? 27 : 20);
  for (let i = 0; i < 8; i++) {
    let a = ((i * 213 + T * (3 + (i % 4))) % 1120) - 108,
      b = 45 + (rand(i + 216) % 110);
    for (let j = 0; j < 4; j++)
      oval(
        "rgba(255,255,255," + (0.035 + day * 0.26) + ")",
        a + 20 * j,
        b - Math.sin(j) * 7,
        28,
        8 + (j % 3) * 5,
      );
  }
  for (let k = 0; k < 3; k++) {
    let p = [0, 310];
    for (let i = 0; i <= 930; i += 10)
      p.push(
        i,
        140 +
          41 * k +
          Math.sin(i * 0.013 + 2 * k) * 22 +
          Math.cos(i * 0.034 + k) * 6 +
          Math.sin(i * 0.004) * 20,
      );
    poly(
      haze(
        [32 - k * 6, 46 - k * 7, 84 - k * 10],
        [130 - 29 * k, 181 - 19 * k, 188 - 19 * k],
        day,
        [173 - 25 * k, 109 - 9 * k, 123 - 9 * k],
        gold * 0.67,
      ),
      ...p,
      930,
      320,
    );
  }
  let lake = g.createLinearGradient(0, 232, 0, 578);
  lake.addColorStop(
    0,
    haze([31, 57, 102], [114, 192, 219], day, [251, 177, 118], gold * 0.8),
  );
  lake.addColorStop(
    1,
    haze([11, 21, 42], [47, 111, 137], day, [83, 88, 122], gold * 0.8),
  );
  rect(lake, 0, 232, 910, 350);
  for (let i = 0; i < 180; i++) {
    let a = (rand(i + 1) % 910) + Math.sin(T + i) * 7,
      b = 233 + (rand(i + 995) % 306);
    rect(
      Math.abs(a - x) < 25 + (i % 29) ? "#fff3cc91" : "#efffff25",
      a,
      b,
      6 + (i % 26),
      1.5,
    );
  }
  for (let i = 0; i < 58; i++) {
    let x = i * 16,
      r = rand(i + s.loc * 77),
      h = km ? 9 + (r % 32) : 18 + (r % 62);
    rect(
      haze([24, 34, 63], [79, 127, 148], day, [98, 79, 103], gold * 0.58),
      x,
      238 - h,
      14,
      h,
    );
    for (let j = 4; j < h; j += 7)
      rect(
        day < 0.65 && r % 3 ? "#ffdf8a" : "#b3dcf341",
        x + 3,
        238 - h + j,
        6,
        2,
      );
  }
  for (let side of [0, 1]) {
    g.save();
    if (side) {
      g.translate(910, 0);
      g.scale(-1, 1);
    }
    let b =
      km && season === 0
        ? ["#896ac8", "#b494ee", "#d4b8ff"]
        : [
            ["#529e7e", "#fdc4ce", "#ffdfdf"],
            ["#197761", "#379c71", "#82c171"],
            ["#a55c34", "#e99745", "#ffd274"],
            ["#467a7b", "#7da6a0", "#bed2be"],
          ][season];
    g.globalAlpha = 0.64 + day * 0.36;
    line("#544052", 12, 0, 410, 31, 285, 22, 194);
    line("#493549", 6, 27, 286, 65, 216, 94, 200);
    for (let j = 0; j < 78; j++) {
      let cx = (rand(300 + j) % 119) - 26,
        cy = 198 + (rand(910 + j) % 62) + Math.sin(T * 0.7 + j) * 1.7;
      oval(b[j % 3], cx, cy, 8 + (j % 14), 7 + (j % 11));
    }
    g.restore();
  }
  let birds = km && season === 3 ? 15 : 4;
  for (let i = 0; i < birds; i++) {
    let a = ((T * 26 + i * 39) % 1190) - 118,
      b = 124 + Math.sin(i * 4.4) * 27 + 9 * Math.sin(T * 0.4 + i),
      w = Math.cos(T * 5 + i) * 5;
    line(
      km && season === 3 ? "#fffef5" : "#354c62",
      2,
      a - 8,
      b - w,
      a - 4,
      b - w * 0.8,
      a,
      b,
      a + 5,
      b - w * 0.8,
      a + 8,
      b - w,
    );
  }
  rect("#0c243ee0", 10, 9, 212, 98);
}
function roomLight() {
  let { season, day, gold, hour } = daylight();
  g.save();
  g.globalAlpha = day * 0.21 + gold * 0.09;
  poly(
    gold > 0.45 ? "#ffb071" : "#fff5bd",
    35,
    342,
    455,
    142,
    875,
    342,
    455,
    542,
  );
  g.globalAlpha = day * 0.095;
  for (let i = 0; i < 4; i++) {
    let a = i * 50,
      m = 110 * Math.sin(hour * 0.27);
    poly(
      "#fffbd2",
      89 + a,
      260 - a * 0.46,
      121 + a,
      245 - a * 0.46,
      475 + a + m,
      407 - a * 0.46,
      443 + a + m,
      422 - a * 0.46,
    );
  }
  g.restore();
}
function seasonAir() {
  let { season } = daylight();
  if (season === 0 || season === 2)
    for (let i = 0; i < 22; i++) {
      let x = (i * 181 + T * 11) % 910,
        y = (i * 151 + T * (16 + (i % 5))) % 562;
      if (y > 145 && x > 160 && x < 750) continue;
      g.save();
      g.translate(x + Math.sin(T + i) * 11, y);
      g.rotate(i + T);
      oval(
        season === 2 ? "#fbba5b" : s.loc === 0 ? "#e0baff" : "#ffe4ec",
        0,
        0,
        4,
        1.9,
      );
      g.restore();
    }
}
function timeText() {
  let { season, hour } = daylight(),
    m = Math.floor(hour * 60);
  return (
    "店内 " +
    ["春", "夏", "秋", "冬"][season] +
    " · " +
    (hour < 5
      ? "深夜"
      : hour < 9
        ? "清晨"
        : hour < 16
          ? "白天"
          : hour < 19
            ? "黄昏"
            : "夜晚") +
    " " +
    String(Math.floor(m / 60)).padStart(2, "0") +
    ":" +
    String(m % 60).padStart(2, "0")
  );
}
