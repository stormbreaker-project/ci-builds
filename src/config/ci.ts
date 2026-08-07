// CI dashboard config.
export const CI = {
  name: 'StormBreaker CI',
  site: 'https://stormbreaker.squadri.me',
  // Maintained kernel trees table (the main view).
  treesUrl: 'https://raw.githubusercontent.com/stormbreaker-project/ci-data/main/trees.json',
  // ROM/individual build feed (secondary /builds view).
  dataUrl: 'https://raw.githubusercontent.com/stormbreaker-project/ci-data/main/builds.json',
  refreshMs: 60000,
};
