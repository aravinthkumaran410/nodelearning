function account() {
  let balance = 1000;

  return function getBalance() {
    console.log(balance);
  };
}

const bal = account();

console.log(bal());
