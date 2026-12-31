/* Copyright(c) 2025 Philip Mulcahy. */

const webpack = require("webpack");
const config = require("../webpack.config");

delete config.chromeExtensionBoilerplate;

webpack(config, function (err, stats) {
    if (err) {
        console.error(err);
        process.exitCode = 1;
        return;
    }

    console.log(stats.toString({
        colors: false,
        modules: false,
        chunks: false,
        errorDetails: true
    }));

    if (stats.hasErrors()) {
        console.error("Webpack compilation failed.");
        process.exitCode = 1;
    }
});
