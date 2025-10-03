const http = require("http");

const server = http.createServer((req, res) => {
  console.log("welcomto my server", req.url, (req.method = "get"));
  res.end("wlcome to my home page");
});
const port = 3000;
server.listen(port, () => {
  console.log("servre is runig ");
  console.log(`server is runig  http://localhost:${port}`);
});
