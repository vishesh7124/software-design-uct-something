
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(
  "/",
  createProxyMiddleware({
    target: "https://atithitest.sarthakshipsai.com/",
    changeOrigin: true,
    ws: true,
    followRedirects: true,
    autoRewrite: true,
    cookieDomainRewrite: "localhost",
    on: {
      proxyReq: (proxyReq) => {
        proxyReq.setHeader(
          "origin",
          "https://atithitest.sarthakshipsai.com/"
        );
      }
    }
  })
);

app.listen(3000, () => {
  console.log("Proxy running at http://localhost:3000");
});
