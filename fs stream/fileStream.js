const fs = require("fs");

// const readStream = fs.createReadStream("./readFil.txt", { encoding: "utf-8" });
// // console.log(readStream);

// const writeStream = fs.createWriteStream("./writeFile.txt", { flag: "a" });

// readStream.on("data", (chunk) => {
// //   console.log(chunk);
//   writeStream.write(chunk);
//   writeStream.end();
// });

//write stream finsish method works only after writestream end so do that
// writeStream.on("finish", () => {
//   console.log("write operation finished");
// });

// readStream.on("end", () => {
//   console.log("data finished");
// });

// readStream.on("close", () => {
//   console.log("stream close");
// });

// readStream.on("error", (err) => {
//   console.log("err", err);
// //   readStream.unpipe()
// });

// //writestream method pipe triggered only when we use readstream pipe method
// writeStream.on("pipe", (src) => console.log(src.path));
// writeStream.on("unpipe", () => console.log('pipe stops'));

// readStream.pipe(writeStream)

//working out combination of stream events for hands-on

const readStream = fs.createReadStream("./readFile.txt", { encoding: "utf-8" });

const writeStream = fs.createWriteStream("./writeFile.txt", { flag: "a" });

// readStream.on("data", (chunk) => {
//   const ok = writeStream.write(chunk);

//   if (!ok) {
//     readStream.pause();
//   }
// });

// writeStream.on("drain", () => {
//   readStream.resume();
// });

// readStream.on("end", () => {
//   writeStream.end();
//   readStream.destroy();

// });

// readStream.on("error", (error) => {
//   readStream.destroy();
//   writeStream.destroy();
//   console.log(error);
// });

// //write stream finish method works only after writestream end so do that
// writeStream.on("finish", () => {
//   writeStream.destroy();
// });


//using pipe automatically handle backpressure and end function

readStream.pipe(writeStream);
// writeStream.on("pipe", (src) => console.log(src.path));

readStream.on('error', () => {
  readStream.unpipe();
});

writeStream.on("unpipe", (error) => {
  readStream.destroy();
  writeStream.destroy();
  console.log(error);
});

writeStream.on("finish", () => {
  console.log("✅ Write complete!");
});
