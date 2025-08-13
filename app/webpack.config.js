const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    entry: "./src/my-org-app.tsx",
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
          test: /\.css$/,
          use: ["style-loader", "css-loader"],
        },
      ],
    },

    resolve: {
      extensions: [".tsx", ".ts", ".js"],
    },

    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "my-org-app.js",
      library: {
        type: "system",
      },
    },

    devServer: {
      port: 9001,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      client: {
        webSocketURL: "ws://localhost:9001/ws",
      },
      historyApiFallback: {
        index: '/index.html'
      },
      static: {
        directory: path.resolve(__dirname, 'public'),
        publicPath: '/',
      },
      devMiddleware: {
        writeToDisk: true,
      },
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: "./public/index.html",
        filename: "index.html",
      }),
    ],

    externals: {
      // Bundle all dependencies with the app for React 19 compatibility and isolation
      // react: "react",
      // "react-dom": "react-dom", 
      // "single-spa": "single-spa",
    },
  };
};
