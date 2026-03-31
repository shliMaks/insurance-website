const path = require("path");
const webpack = require("webpack");

module.exports = (env, argv) => {
    const mode = argv.mode || "development"; // Fallback to development mode if not provided

    return {
        entry: "./src/index.js",
        output: {
            path: path.resolve(__dirname, "./static/frontend"),
            filename: "[name].js",
        },
        module: {
            rules: [
                {
                    test: /\.js$/,
                    exclude: /node_modules/,
                    use: {
                        loader: "babel-loader",
                    },
                },
            ],
        },
        optimization: {
            minimize: true,
        },
        plugins: [
            new webpack.DefinePlugin({
                "process.env": {
                    NODE_ENV: JSON.stringify(mode), // Set based on the mode
                },
            }),
        ],
        mode, // Explicitly set the mode for Webpack
    };
};
