const fs = require("fs");

// const fileRead = fs.readFileSync("./file.txt", "utf-8");
// console.log(fileRead);

fs.readFile("./file.txt", "utf-8", (err, result) => {
  if (err) {
    console.log(err);
  } else {
    console.log(result);
  }
});

// fs.writeFileSync("./file1.txt","hi i am nagaraj")
// fs.writeFileSync("./file1.txt"," i am mern developer",{flag:"a"})

fs.writeFile(
  "./file1.txt",
  " i created this using fs module",
  { flag: "a" },
  (err) => {
    console.log(err);
  }
);

//always callback based async works faster and better memory management
