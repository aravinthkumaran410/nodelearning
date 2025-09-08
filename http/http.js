const http = require("http");
const fs = require("fs");
const path = require("path");

// const server = http.Server((req, res) => {
//   const jsonn = { name: "ak" };
//   res.end(jsonn);
// });

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  const filePath = path.join(__dirname, "../utility/index.html");
  const readStream = fs.createReadStream(filePath, { encoding: "utf-8" });
  readStream.pipe(res);
});

server.listen("3000", () => {
  console.log("connected successfully");
});
