() => {
  let saved = { save, render, say, finish, hud, closePanel, play, tone },
    out = { ok: 0, wins: 0, loss: 0 };
  save = render = say = finish = hud = closePanel = play = tone = () => {};
  for (let seed = 1; seed <= 72; seed++) {
    s = { ...fresh(), loc: seed % 12, seed, k: (seed % 9) - 1 };
    let fail = seed % 4 === 0;
    for (let n = 1; n <= 60; n++) {
      s.path = seed % 3;
      if (pending()) {
        let ids = pool();
        if (ids.length !== 3) throw Error("draft");
        s.deck.push(ids[seed % 3]);
      }
      if (
        !fail &&
        [16, 29, 40, 53].includes(n) &&
        s.money >= fee(0) &&
        tiles() >= 9
      )
        hire(0);
      if (!fail && [21, 43].includes(n) && s.money >= partyCost())
        host(seed % 4);
      s.price = n % 3;
      s.style = wish();
      for (let tick = 0; tick < 6; tick++) {
        let orders = [3, 1, 0, 2, 4]
          .filter((j) => s.lv[j] < max(j) && !gate(j) && cost(j) <= s.money)
          .sort((a, b) => cost(a) - cost(b));
        if (orders.length) buy(orders[0]);
        step(10);
      }
      if (!valid(s) || s.money < 0 || count() > cap() || s.night !== n + 1)
        throw Error([seed, n, s.money, s.t]);
    }
    if (
      !s.ended ||
      s.records.length !== 6 ||
      s.deck.length !== 12 ||
      (fail && s.won)
    )
      throw Error("end");
    if (s.won) out.wins++;
    else out.loss++;
    out.ok++;
  }
  Object.assign(window, saved);
  return out;
};
