/* Copyright(c) 2025 Philip Mulcahy. */

const webpack = require("webpack");
const [config] = require("../webpack.config");

// Build the Chrome extension only.
delete config.entry.alltests;

// Use the browser's native DOMParser.
config.resolve.alias = {
    ...config.resolve.alias,
    jsdom: false
};

// Match the TypeScript lint configuration.
for (const rule of config.module.rules) {
    if (Array.isArray(rule.use)) {
        for (const loader of rule.use) {
            if (loader.loader === "ts-loader") {
                loader.options.compilerOptions.strict = true;
            }
        }
    }
}

// Build and report compilation errors.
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
