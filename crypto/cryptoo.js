const crypto = require("crypto");

const secret = "i am batman";

// const result = crypto.createHash('sha256').update(secret).digest('hex')
// const resultHMAC = crypto.createHmac('sha256',secret).update('hi this password').digest('hex')

const resetToken = crypto.randomBytes(2).toString('hex');

// console.log(result);
// console.log(resultHMAC);
console.log(resetToken);

// const key = crypto.randomBytes(32);
// const IV = crypto.randomBytes(16);

// const cipher = crypto.createCipheriv("aes-256-cbc", key, IV);
// let encrypted = cipher.update("hi this password", "utf8", "hex");
// encrypted += cipher.final("hex");

// console.log(encrypted);

// const decipher = crypto.createDecipheriv("aes-256-cbc", key, IV);
// let decrypted = decipher.update(encrypted, "hex", "utf8");
// decrypted += decipher.final("utf-8");

// console.log(decrypted);

// let encrypted;
// let decrypted;
// let k = crypto.createHmac('sha256','hi i am batman').update('password').digest()
// let i = crypto.randomBytes(16);

// function cip(key, iv) {
//   const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
//   encrypted = cipher.update("hi this password", "utf8", "hex");
//  return encrypted += cipher.final("hex");
// }

// function decip(key, iv) {
//   const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
//   decrypted = decipher.update(encrypted, "hex", "utf8");
//  return decrypted += decipher.final("utf-8");
// }

// console.log(cip(k,i));
// console.log(decip(k,i));