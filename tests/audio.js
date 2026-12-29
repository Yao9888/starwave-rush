async () => {
  let tested = [],
    ok = 0;
  function check(v) {
    if (!v) throw Error([ok, v, s.loc, playing?.i, s.star, s.left]);
    ok++;
  }
  stop = true;
  sync();
  for (let j = 0; j < 12; j++) {
    s = { ...fresh(), money: 5000, loc: j, lv: [1, 2, 3, 26, 2] };
    classic = false;
    await play();
    check(playing.i === 3 + j * 2);
    check(playing.src.loop && playing.src.buffer.duration > 31.9);
    let star = j % 3;
    hire(star);
    await play();
    check(playing.i === 4 + j * 2 && s.left === 60);
    check(playing.src.buffer.duration > 31.9);
    let start = s.money;
    hire(0);
    check(start === s.money);
    step(59);
    check(s.left === 1 && s.star === star);
    step(1);
    await play();
    check(playing.i === 3 + j * 2 && s.star === -1);
    tested.push(trackName(playing.i));
    if (j % 4 === 0) {
      stop = false;
      sync();
      await new Promise((r) => setTimeout(r, 180));
      stop = true;
      sync();
    }
  }
  s.deck = [3];
  choose(2);
  await play();
  hire(2);
  await play();
  check(s.left === 90);
  choose(1);
  await play();
  check(playing.i === 26);
  step(90);
  await play();
  check(playing.i === 1);
  $("music").click();
  check(!enabled);
  choose(2);
  check(!enabled);
  $("music").click();
  await play();
  check(playing.i === 2);
  changeBank();
  await play();
  check(playing.i === 25);
  for (let k = 0; k < 15; k++) choose(k % 3);
  await play();
  check(playing.i === 2);
  check(cache.size <= 4);
  stop = false;
  sync();
  return [tested, ok];
};
