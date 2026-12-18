'use strict';
const path = require('path');

const build = require('@microsoft/sp-build-web');

const extendWebpackConfigPath = path.resolve(__dirname, 'webpack.extend.js');
const customWebpackConfig = require(extendWebpackConfigPath);

// Apply the custom Webpack configuration
build.configureWebpack.mergeConfig({
  additionalConfiguration: customWebpackConfig
});

build.addSuppression(`Warning - [sass] The local CSS class 'ms-Grid' is not camelCase and will not be type-safe.`);

const envCheck = build.subTask('environmentCheck', (gulp, config, done) => {
  if (!config.production) {
    build.tslintCmd.enabled = false;
  }

  build.configureWebpack.mergeConfig({
    additionalConfiguration: (generatedConfiguration) => {
      generatedConfiguration.node = {
        fs: 'empty'
      };
      generatedConfiguration.optimization.splitChunks.cacheGroups = { vendors: false };
      return generatedConfiguration;
    }
  });

  done();
});

build.rig.addPreBuildTask(envCheck);

var getTasks = build.rig.getTasks;
build.rig.getTasks = function () {
  var result = getTasks.call(build.rig);
  result.set('serve', result.get('serve-deprecated'));
  return result;
};

/* fast-serve */
const { addFastServe } = require('spfx-fast-serve-helpers');
addFastServe(build);
/* end of fast-serve */

build.initialize(require('gulp'));
