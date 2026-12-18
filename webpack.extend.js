const { StatsWriterPlugin } = require('webpack-stats-plugin');
const path = require('path');

module.exports = (config) => {
  config.plugins.push(
    new StatsWriterPlugin({
      filename: path.resolve(__dirname, 'temp/stats.json'),
      fields: [
        'assets',
        'chunks',
        'modules',
        'errors',
        'warnings',
        'performance',
        'version',
        'hash',
        'time',
        'filteredModules'
      ]
    })
  );

  return config;
};
