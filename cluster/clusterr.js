const cluster = require("cluster");
const os = require("os");
const http = require("http");

console.log(os.cpus().length);

if (cluster.isMaster) {
  cluster.fork();
  cluster.fork();
} else {
  const server = http.createServer((req, res) => {
    if (req.url === "/") {
      res.writeHead(200, { "Content-type": "text/plain" });
      res.end("home page");
    }

    if (req.url === "/slow-page") {
      for (let i = 0; i < 600000000; i++) {}
      res.writeHead(200, { "Content-type": "text/plain" });
      res.end("slow page");
    }
  });

  server.listen(4000, () => console.log("port run on 4000"));
}
