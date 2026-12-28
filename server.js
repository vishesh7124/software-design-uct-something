
import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { pathToFileURL } from "node:url";

const app = express();

app.get("/healthz", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(
  "/",
  createProxyMiddleware({
    target: "https://atithitest.sarthakshipsai.com/",
    changeOrigin: true,
    ws: false,
    followRedirects: true,
    autoRewrite: true,
    cookieDomainRewrite: "",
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

export default app;

// Importing the application in a hosted function must not open a local port.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`Application running at http://localhost:${port}`);
  });
}
