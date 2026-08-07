// CI dashboard config.
export const CI = {
  name: 'StormBreaker CI',
  site: 'https://stormbreaker.squadri.me',
  // Live build data your scripts push to the ci-data repo.
  // Falls back to /sample-builds.json locally or before the repo exists.
  dataUrl: 'https://raw.githubusercontent.com/stormbreaker-project/ci-data/reikon/builds.json',
  refreshMs: 60000,
};
