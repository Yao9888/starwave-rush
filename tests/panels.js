() => {
  let cnt = 0;
  muted = true;
  for (let i = 0; i < 12; i++) {
    startMenu(i, 789);
    beginRun(i);
    selectRoute(i % 3);
    take(pool()[0]);
    if (s.loc !== i || !valid(s)) throw Error("location " + i);
    for (let panelFn of [
      manual,
      objective,
      partyPage,
      collection,
      route,
      draft,
      journal,
      () => culture(i, true),
    ]) {
      panelFn();
      closePanel();
      cnt++;
    }
    for (let j = 0; j < 6; j++) {
      tab = j;
      render();
      scene();
      cnt++;
    }
    for (let j = 0; j < 10; j++) {
      archive(j);
      closePanel();
      cnt++;
    }
  }
  return cnt;
};
