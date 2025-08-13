import React from "react";
import ReactDOMClient from "react-dom/client";
import singleSpaReact from "single-spa-react";
import Root from "./root.component";

const lifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: Root,
  errorBoundary(err: Error, info: any, props: any) {
    // Customize the root error boundary for your microfrontend here.
    return React.createElement('div', {
      style: { color: 'red', padding: '20px', border: '1px solid red' }
    }, 'Something went wrong: ' + err.message);
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
