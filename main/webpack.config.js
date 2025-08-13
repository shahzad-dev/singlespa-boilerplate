const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (env, argv) => {
  const isLocal = env && env.isLocal !== false; // Default to true in development
  const isProduction = argv.mode === "production";

  return {
    entry: "./src/my-org-root-config.ts",
    mode: isProduction ? "production" : "development",
    devtool: isProduction ? "source-map" : "eval-source-map",
    
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
        {
          test: /\.html$/,
          use: "html-loader",
        },
      ],
    },

    resolve: {
      extensions: [".tsx", ".ts", ".js"],
    },

    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "my-org-root-config.js",
      library: {
        type: "system",
      },
    },

    devServer: {
      port: 9000,
      historyApiFallback: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    },

    plugins: [
      new HtmlWebpackPlugin({
        inject: false,
        template: "src/index.ejs",
        templateParameters: {
          isLocal: isLocal,
          orgName: "my-org",
        },
      }),
    ],

    externals: {
      // Remove single-spa external - bundle it with root config
      // "single-spa": "single-spa",
    },
  };
};
