let T = 0;
function resize() {
  let z = Math.min(innerWidth / 1280, innerHeight / 720);
  $("app").style.cssText =
    "transform:scale(" +
    z +
    ");left:" +
    (innerWidth - 1280 * z) / 2 +
    "px;top:" +
    (innerHeight - 720 * z) / 2 +
    "px";
  let r = z * devicePixelRatio;
  C.width = Math.ceil(910 * r);
  C.height = Math.ceil(578 * r);
  C.style.width = "910px";
  C.style.height = "578px";
  g.setTransform(r, 0, 0, r, 0, 0);
  g.lineJoin = g.lineCap = "round";
}
onresize = () => {
  resize();
  scene();
};
resize();
function poly(c, ...p) {
  g.fillStyle = c;
  g.beginPath();
  for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
  g.closePath();
  g.fill();
}
function line(c, w, ...p) {
  g.strokeStyle = c;
  g.lineWidth = w;
  g.beginPath();
  for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
  g.stroke();
}
function oval(c, x, y, w, h = w) {
  g.fillStyle = c;
  g.beginPath();
  g.ellipse(x, y, w, h, 0, 0, 7);
  g.fill();
}
function rect(c, x, y, w, h) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function light(c, x, y, r) {
  let a = g.createRadialGradient(x, y, 0, x, y, r);
  a.addColorStop(0, c);
  a.addColorStop(1, "transparent");
  rect(a, x - r, y - r, r * 2, r * 2);
}
function label(t, x, y, c = "#fff", size = 16) {
  g.fillStyle = c;
  g.font = "bold " + size + "px Arial, sans-serif";
  g.textAlign = "center";
  g.fillText(t, x, y);
}
function P(a, b) {
  return [455 + 42 * (a - b), 142 + 20 * (a + b)];
}
function box(a, b, w, d, h, c, l = "#25344d", r = "#111c34", z = 0) {
  let [x, y] = P(a, b);
  y -= z;
  let A = x + 42 * w,
    B = x - 42 * d,
    D = A - 42 * d,
    U = y + 20 * w,
    V = y + 20 * d,
    W = U + 20 * d;
  poly(l, B, V, D, W, D, W - h, B, V - h);
  poly(r, A, U, D, W, D, W - h, A, U - h);
  poly(c, x, y - h, A, U - h, D, W - h, B, V - h);
}
function dancer(x, y, i, scale = 1, mode = -1, facing = 0) {
  remember(i);
  if (mode < 0)
    mode = i === 103 ? 10 : i === 100 ? 9 : (i + Math.floor(T / 5)) % 8;
  targets.push({ x, y, i, mode });
  let clockT = mode === 8 ? T * 0.45 : T,
    ph = clockT * 6.28 + (mode === 7 || s.rush > 0 ? 0 : i * 5);
  g.save();
  g.translate(x, y);
  g.scale(scale * (facing || (i % 2 ? 1 : -1)), scale);
  let a = Math.sin(ph),
    b = Math.cos(ph),
    skin = [
      "#ffbd87",
      "#ffdaac",
      "#ae6647",
      "#e49663",
      "#82462e",
      "#714032",
      "#f4c78f",
    ][rand(i * 17 + s.loc * 103) % 7],
    shirt = pal[i % 5],
    hair = ["#352139", "#ffb235", "#26182b", "#b22c55", "#302a50"][i % 5],
    pants = i % 3 ? "#233058" : "#dce7f9",
    h = -23 + Math.abs(a) * (mode === 4 ? 7 : mode === 8 ? 1 : 3);
  if (mode === 5) g.translate(0, -Math.max(0, a) * 11);
  if (mode === 2) g.rotate(0.15 * a);
  if (mode === 7) g.translate(b * 6, 0);
  oval("#0007", 0, 0, 16, 5);
  function limb(c, w, ...p) {
    line("#090f23", w + 2, ...p);
    line(c, w, ...p);
  }
  for (let j of [-1, 1]) {
    let f = j * (mode === 4 ? 12 : 8) + b * (mode === 3 ? 7 : 3),
      u = -2 - Math.max(0, j * a) * (mode === 1 ? 13 : mode === 8 ? 0 : 4);
    limb(pants, 5, 3 * j, h, j * 4 + a * 5, -12, f, u);
    line("#fff9db", 3, f - 2, u, f + 3, u);
  }
  g.translate(a * 2, h);
  if (i % 2) oval(hair, -3, -21, 10, 13);
  for (let j of [-1, 1]) {
    let u = j * a,
      [dx, dy] = [
        [j * 15 + b * 3, -18 + u * 13],
        [j * 14, -6 + u * 5],
        [j * 19, -22 + a * 5],
        [j * 6, -8 + b * 6],
        [j * 9, -1],
        [j * 9, -32 - a * 5],
        [j * (7 + 6 * a), -19],
        [j * 12 + b * 8, -19 + a * 12],
        [j * 8, -5],
        [j * 8, -9 + a * 3],
        [j * 6, -17 + 6 * u],
        [j * 10, j === 1 ? -27 + b * 5 : -5],
        [j * 6, -21],
        [j * 8, -4 + u * 7],
      ][mode];
    limb(skin, 4, j * 5, -13, j * 12, mode === 5 ? -22 : -11 + u * 4, dx, dy);
    if (j === 1 && (mode === 10 || mode === 12)) {
      rect("#ffdb91", dx - 3, dy - 7, 7, 9);
      rect("#fff", dx - 3, dy - 8, 7, 2);
    }
  }
  poly("#0a1329", -9, -16, 8, -16, 6, 2, -6, 2);
  poly(shirt, -8, -15, 7, -15, 4, 0, -5, 0);
  line("#fff9", 2, -4, -13, -2, -6);
  rect("#16162a", -6, 0, 12, 3);
  rect("#ffd76c", -1, 0, 3, 2);
  oval("#0b1022", 1, -23, 8.5, 9);
  oval(skin, 2, -23, 7, 8);
  oval(hair, 0, -28, 8, 5);
  rect(hair, -7, -28, 4, 9);
  rect("#281b35", 2, -24, 1.7, 2.8);
  rect("#281b35", 7, -24, 1.6, 2.8);
  line("#ad4847", 1, 4, -19, 6, -19);
  if (i >= 100 && i < 200) {
    line("#faf4c5", 3, -8, -25, -7, -32, 5, -33, 9, -25);
    oval("#393055", -6, -23, 4);
    oval("#ffda71", -6, -23, 2);
  }
  g.restore();
}
function speaker(a, b) {
  let [x, y] = P(a, b),
    h = 54 + s.lv[1] * 4;
  box(a - 0.32, b - 0.32, 0.64, 0.64, h, "#455674", "#212738", "#0d1221");
  for (let j of [14, h - 15]) {
    oval("#91b1cd", x - 12, y + 5 - j, 10, 11);
    oval("#101425", x - 12, y + 5 - j, 9, 10);
    oval(pal[s.lv[1] % 5], x - 12, y + 5 - j, 4 + Math.sin(T * 12), 5);
  }
}
const grid = [];
for (let j = 3; j < 9; j++) for (let i = 3; i < 8; i++) grid.push([i, j]);
grid.sort(
  ([a, b], [c, d]) =>
    (a - 5.48) ** 2 + (b - 5.49) ** 2 - (c - 5.48) ** 2 - (d - 5.49) ** 2,
);
