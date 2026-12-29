function step(dt) {
  while (dt > 1e-8) {
    let d = Math.min(
        dt,
        1,
        60 - s.t,
        s.star >= 0 ? s.left : 60,
        s.rush > 0 ? s.rush : 60,
      ),
      a = (gross() * d) / 60,
      loss = ((gross() - income()) * d) / 60;
    s.money = Math.max(0, s.money + a - loss);
    s.earned += a;
    s.out += loss;
    advance(d);
    s.t += d;
    dt -= d;
    if (s.star >= 0 && (s.left -= d) <= 1e-7) {
      s.star = -1;
      s.left = 0;
      play();
      render();
    }
    if (s.t >= 60 - 1e-7) {
      let n = count();
      s.t = 0;
      let f = Math.ceil(n / 4) + (s.style === wish() && tiles() >= 7 ? 1 : 0);
      if (has(14)) f += 2;
      if (s.style === wish()) s.good++;
      s.fans += f;
      s.visits += n;
      let msg =
        "第 " +
        s.night +
        " 日　净赚 ¥" +
        (s.earned - s.out).toFixed(1) +
        "　粉丝 +" +
        f;
      log(msg);
      say(msg);
      s.out = 0;
      s.event = 0;
      s.extra = 0;
      s.earned = 0;
      s.hits = 0;
      s.done = 0;
      let closing = s.night === 60,
        change = s.night === endDay();
      settle();
      if (change) nextSet();
      if (s.night % 10 === 0) s.sets = 0;
      s.night++;
      if (!closing) storeTeam();
      render();
      save();
      if (change && !$("modal").hidden && $("applive")) showBill();
      if (closing) {
        if ($("modal").hidden) finish();
        else say("本局已结算 · 点击左下角「结局」查看");
        return;
      }
      if (s.night <= 60 && (s.night - 1) % 5 === 0)
        say("新经营卡可选！点左下金色按钮");
      else if (readingList().some(([v]) => v[1] === s.night))
        say(
          "本城年鉴更新 · " +
            readingList().find(([v]) => v[1] === s.night)[0][3],
        );
    }
  }
}
