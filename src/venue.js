function scene() {
  targets = [];
  g.clearRect(0, 0, 910, 578);
  let v = s.lv,
    phase = Math.floor(T * 4),
    accent = pal[(v[0] + Math.max(0, s.loc)) % 5],
    room = v[4],
    sound = v[1],
    bar = v[2],
    lamp = v[0];
  if (s.loc >= 0) sky();
  box(0, 0, 10, 10, 18, "#203457", "#122439", "#0d152a", -18);
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 10; j++) {
      box(
        i,
        j,
        0.986,
        0.986,
        0,
        room < 2
          ? (i + j) % 2
            ? "#514742"
            : "#493f3e"
          : room < 5
            ? (i + j) % 2
              ? "#1e3550"
              : "#1a3049"
            : (i + j) % 2
              ? "#372556"
              : "#291f42",
      );
      let id = grid.findIndex((p) => p[0] === i && p[1] === j);
      if (id === tiles()) {
        let [x, y] = P(i + 0.5, j + 0.5);
        line(
          "#ffdf8199",
          1,
          x - 38,
          y,
          x,
          y - 18,
          x + 38,
          y,
          x,
          y + 18,
          x - 38,
          y,
        );
        label("+", x, y + 5, "#ffdf81", 19);
      }
      if (id >= 0 && id < tiles()) {
        let k = (i + j + phase) % 5;
        box(
          i + 0.045,
          j + 0.045,
          0.91,
          0.91,
          0,
          k === 0
            ? pal[(v[3] + i + s.style) % 5]
            : ["#1474c8", "#2358c2", "#353aa5", "#342178"][k - 1],
          0,
          0,
          1,
        );
        box(i + 0.18, j + 0.18, 0.64, 0.64, 0, "#ffffff23", 0, 0, 2);
      }
    }
  for (let j of [-1, 1]) {
    g.save();
    g.translate(455, 142);
    g.transform(j, -0 + 20 / 42, 0, 1, 0, 0);
    if (room < 2) {
      rect(room ? "#3d3440" : "#4a4140", 0, -112, 420, 112);
      for (let y = -110; y < -5; y += 14)
        for (let x = y % 28 === -12 ? 0 : 18; x < 400; x += 36)
          rect(room ? "#5d4761" : "#695552", x, y, 34, 12);
      rect("#352b30", 0, -9, 420, 9);
      for (let x of [32, 216, 398]) {
        rect("#302b31", x, -112, 10, 110);
        rect("#8e7872", x, -112, 3, 110);
      }
      if (j === 1) {
        rect("#ceb897", 66, -88, 123, 47);
        label("星 夜 舞 厅", 127, -58, "#433137", 18);
      }
      if (room) rect("#ffc064", 0, -106, 420, 4);
      g.restore();
      continue;
    }
    rect("#101830", 0, -112, 420, 112);
    for (let x = 0; x < 420; x += 30) {
      rect("#24324a", x, -108, 28, 100);
      line("#485975", 1, x, -105, x + 28, -55, x, -6);
      line("#485975", 1, x + 28, -105, x, -55, x + 28, -6);
    }
    for (let y of [-111, -102, -6])
      rect(y === -102 ? accent : "#718599", 0, y, 420, 3);
    for (let x of [20, 145, 270, 400]) {
      rect("#091327", x - 10, -110, 20, 110);
      for (let y = -105; y < 0; y += 7)
        rect(x === 145 ? "#ffba55" : "#5e88ae", x - 9, y, 18, 4);
      rect("#fffd", x - 4, -106, 3, 103);
    }
    if (j === 1) {
      rect("#09172c", 39, -88, 201, 53);
      g.shadowBlur = 12;
      g.shadowColor = accent;
      label("星 夜 ★ 舞 厅", 139, -54, accent, 24);
      g.shadowBlur = 0;
    }
    if (room >= 5) {
      rect("#ffcf72", 0, -8, 420, 5);
      rect("#ffe59a", 0, -112, 420, 4);
    }
    if (j < 0 && room >= 3)
      for (let i = 0; i < 24; i++) {
        let h = 10 + Math.abs(Math.sin(T * 3 + i)) * (16 + room * 4);
        rect(pal[(i + s.branch) % 5], 45 + 13 * i, -17 - h, 9, h);
      }
    g.restore();
  }
  for (let j of [-1, 1])
    for (let i = 0; i < Math.floor(lamp / 2); i++) {
      let x = 455 + j * (70 + i * 98),
        y = 49 + i * 47,
        d = 455 + Math.sin(T * 1.7 + i + j) * 170;
      poly(
        i % 2 ? "#f689fe1a" : "#45ddff21",
        x - 5,
        y,
        x + 5,
        y,
        d + 55,
        330 + i * 37,
        d - 55,
        330 + i * 37,
      );
      oval("#0a1327", x, y, 12, 10);
      oval("#fffcce", x, y + 4, 8, 4);
      light(accent, x, y, 26);
    }
  if (sound < 3) {
    box(1.2, 2.1, 0.8, 1.5, 25, "#bc9360", "#926242", "#694632");
    box(1.3, 2.35, 0.54, 1, 14, "#acb7ba", "#55525b", "#181d26", 25);
    let [x, y] = P(1.74, 3.27);
    oval("#111a24", x, y - 31, 6);
    oval("#999", x, y - 31, 3);
    rect("#fac960", x + 9, y - 35, 12, 3);
    label("♫", x + 38, y - 51 + Math.sin(T * 4) * 6, "#fae594", 18);
  } else {
    box(0.3, 1, 2.1, 3.7, 19, "#596687");
    box(0.4, 1.05, 2, 3.6, 3, "#2552a0", "#9beeff", "#63ebff", 19);
    if (sound >= 4)
      dancer(...P(1.45, 2.75).map((n, i) => n - i * 22), 100, 1.17);
    box(1.7, 2, 0.53, 1.65, 27, "#a1cbee", "#19223b", "#121932", 22);
    for (let j of [2.4, 3.2]) {
      let [x, y] = P(2, j);
      oval("#101224", x, y - 49, 13, 7);
      oval("#fc7", x, y - 49, 4, 2);
    }
  }
  if (sound >= 1) speaker(2, 4.45);
  if (sound >= 2) speaker(2, 1.32);
  if (sound >= 5) speaker(0.72, 1.1);
  if (sound >= 6) speaker(0.72, 4.4);
  if (sound >= 7) {
    speaker(8.8, 3.3);
    if (sound === 8) speaker(2.1, 9);
  }
  if (room < 2) {
    for (let j of [6, 7.3])
      box(0.7, j, 0.85, 0.85, 20, "#96704d", "#68452d", "#442e23");
  }

  for (let j = 0; j < Math.min(3, room - 1); j++) {
    box(
      0.4,
      5.3 + j * 1.4,
      1.6,
      1.3,
      19,
      room >= 6 ? "#e74772" : "#aab9d2",
      "#67768f",
    );
    box(
      0.4,
      5.3 + j * 1.4,
      0.35,
      1.3,
      38,
      room >= 6 ? "#ff95b3" : "#ddedff",
      room >= 6 ? "#af244f" : "#919ab7",
      "#727faa",
    );
    box(1, 5.5 + j * 1.4, 0.8, 0.95, 3, "#e1f4ff", "#afbada", "#adb4cd", 19);
  }
  if (bar > 0 && bar < 3) {
    box(5, 0.9, bar, 1, 23, "#f1cb84", "#a56b44", "#623734");
    for (let k = 0; k < bar * 3; k++) {
      let [x, y] = P(5.2 + 0.3 * k, 1.4);
      rect(pal[k % 5], x, y - 37, 6, 13);
    }
  }
  if (bar >= 3) {
    if (bar >= 4) dancer(...P(6.5, 0.78), 103);
    box(
      4.4,
      1.15,
      4.4,
      0.9,
      40,
      bar >= 7 ? "#ffda88" : bar === 3 ? "#c99c6d" : "#c9d9eb",
      pal[(v[2] + 3) % 5],
      "#606589",
    );
    box(4.4, 1.15, 4.4, 0.9, 28, "#0000", "#19233b", "#0d1523");
    for (let i = 0; i < 7 + v[2]; i++) {
      let [x, y] = P(4.6 + i * 0.27, 1.44);
      rect(pal[i % 5], x, y - 55, 6, 14);
      rect(pal[i % 5], x + 1, y - 60, 3, 6);
      rect("#fff", x, y - 50, 6, 5);
    }
    for (let i = 0; i < Math.min(4, bar - 3); i++) {
      let [x, y] = P(5 + i, 2.43);
      rect("#bcdde9", x, y - 16, 4, 16);
      oval("#ea518e", x, y - 16, 14, 7);
    }
    if (bar === 8)
      for (let i = 0; i < 8; i++) {
        let [x, y] = P(5 + i * 0.45, 1.8);
        light("#fff19499", x, y - 43, 22);
      }
  }
  if (s.loc >= 0) roomLight();
  if (s.star >= 0) {
    let [x, y] = P(3.5, 1.65);
    light("#ffd359bb", x, y - 35, 70);
    dancer(x, y, 106 + s.star, 1.38);
    label("★ " + stars[s.star], x, y - 86, "#ffe997");
  }
  let list = [];
  let ids = roster();
  for (let k = 0; k < ids.length; k++) {
    let i = ids[k],
      p = profile(i),
      [a, b] = grid[k],
      [x, y] = P(a + 0.5, b + 0.5),
      m = remember(i),
      u = (T + i * 2.7) % 32,
      mode = (p.dance + Math.floor(T / 8) + s.style) % 8,
      face = 0;
    if (s.style === p.like && T % 10 < 5) mode = p.dance;
    let pair = k ^ 1,
      friend = ids[pair],
      talk = friend && (T + Math.floor(k / 2) * 5) % 24 < 5;
    if (talk) {
      let [a1, b1] = grid[pair],
        [xx, yy] = P(a1 + 0.5, b1 + 0.5);
      face = xx > x ? 1 : -1;
      x = x * 0.76 + xx * 0.24 + face * -6;
      y = y * 0.76 + yy * 0.24;
      mode = 11;
      m.pal = friend;
      if (m.chat !== s.night) {
        m.chat = s.night;
        m.bonds = (m.bonds || 0) + 1;
      }
    } else if (u < 9) {
      let drink = bar && i % 3 !== 0,
        [xx, yy] = drink ? P(5 + (i % 4), 2.85) : P(2.2, 5.8 + (i % 3) * 1.32),
        r = Math.min(1, u / 2, (9 - u) / 2);
      x += (xx - x) * r;
      y += (yy - y) * r;
      mode = r < 1 ? 13 : drink ? 12 : 8;
      if (drink && r === 1 && m.drink !== s.night && !stop) {
        m.drink = s.night;
        s.earned += 0.5;
        s.money += 0.35;
        s.out += 0.15;
      }
    }
    if (!talk && u >= 9 && T % 27 > 23) mode = 7;
    if (s.rush > 0) {
      mode = [7, 5, 4, 6][Math.floor(T * 2) % 4];
      face = 1;
    }
    list.push([x + Math.sin(T + i) * 4, y, i, 1, mode, face]);
  }
  list.sort((a, b) => a[1] - b[1]).forEach((p) => dancer(...p));
  for (let i = 0; i < room + 1 && room >= 2; i++) {
    let [x, y] = P(9.6, i + 0.8);
    oval("#071223", x, y, 8, 4);
    rect("#9bacc1", x - 2, y - 18, 4, 18);
    oval(i <= v[4] ? "#ffdc65" : "#64728b", x, y - 18, 6);
  }
  if (lamp < 2) {
    line("#252329", 3, 450, 12, 450, 98);
    oval("#27212b", 450, 96, 14, 6);
    oval(lamp ? pal[phase % 5] : "#ffdc95", 450, 106, 10);
    light(lamp ? pal[phase % 5] : "#ffcb7077", 450, 110, lamp ? 65 : 36);
  } else {
    if (lamp >= 6)
      for (let j of [-1, 1]) {
        line("#bcb6e0", 2, 450 + j * 122, 35, 450 + j * 122, 112);
        oval(accent, 450 + j * 122, 116, 15);
        light("#fffa", 445 + j * 122, 112, 16);
      }
    if (lamp === 8)
      for (let i = 0; i < 32; i++)
        oval(
          pal[i % 5],
          450 + 194 * Math.sin(i * 0.19635 + T * 0.3),
          96 + 49 * Math.cos(i * 0.19635 + T * 0.3),
          3,
        );
    let R = 9 + v[0] * 3;
    g.save();
    g.translate(450, 89);
    line("#8298b3", 3, 0, -82, 0, 0);
    light(accent, 0, 0, R * 2);
    oval("#18254c", 0, 0, R + 2);
    g.beginPath();
    g.arc(0, 0, R, 0, 7);
    g.clip();
    for (let j = -R; j < R; j += 6)
      for (let i = -R - 6; i < R; i += 6)
        rect(
          (i + j + R * 2) % 18 === 0
            ? "#fffdff"
            : (i - j) % 12 === 0
              ? accent
              : "#5779b5",
          i + ((T * 10) % 6),
          j,
          5,
          5,
        );
    g.restore();
    light("#fffffff0", 438, 79, 15);
    for (let i = 0; i < 30 + v[0] * 6; i++) {
      let a = i * 73 + T * 0.55;
      oval(
        accent,
        450 + Math.cos(a) * (160 + (i % 6) * 34),
        295 + Math.sin(a) * 120,
        2.5,
        1.3,
      );
    }
  }
  cityArt();
  seasonAir();
  frenzy();
  if (coin) {
    let { x, y } = coin;
    light("#ffdc5c99", x, y, 40);
    oval("#ff9b32", x, y, 19);
    oval("#ffe079", x, y - 2, 16);
    label("¥", x, y + 5, "#8d4811", 20);
  }
  if (flash > 0) {
    for (let i = 0; i < 68; i++)
      rect(
        pal[i % 5],
        ((i * 139) % 800) + 50,
        ((1 - flash) * 370 + i * 73) % 510,
        5,
        8,
      );
  }
}
