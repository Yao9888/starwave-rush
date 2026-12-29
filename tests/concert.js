() => {
  muted = true;
  startMenu(0, 888);
  beginRun(0);
  selectRoute(0);
  take(pool()[0]);
  closePanel();
  s.money = 500;
  s.lv[3] = 8;
  s.meter = 100;
  // Sign before applause reaches the 50% eligibility cutoff.
  const fee = offer();
  let cash = s.money;
  gamble(sequence(), fee);
  if (Math.abs(s.money - cash + fee) > 1e-6) throw Error("deposit");
  hire(0);
  unleash();
  for (let i = 0; i < 4; i++) {
    pos = 0.5;
    T += 1;
    hit();
  }
  if (s.solos !== 1 || s.extraScore !== 100 || !s.tipPool)
    throw Error("rush bonus");
  step(18);
  if (s.rush > 0) throw Error("rush timeout");
  cheers(target());
  cash = s.money;
  cheers(target());
  if (s.money !== cash || s.encores !== 1) throw Error("duplicate reward");
  save();
  return valid(s);
};
