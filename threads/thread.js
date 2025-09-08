const crypto = require("crypto");

process.env.UV_THREADPOOL_SIZE = 6

let max = 5;

const start = Date.now();

//As this sync op each functin runs in single thread completed task one after another that
//it takes 3sec

// crypto.pbkdf2Sync("password", "salt", 100000, 512, "sha512")
// crypto.pbkdf2Sync("password", "salt", 100000, 512, "sha512")
// crypto.pbkdf2Sync("password", "salt", 100000, 512, "sha512")
// console.log(Date.now() - start)

//this is async version each run in each thread so it takes less time because each operation
//is not interfered with one another

// for (let i = 0; i < max; i++) {
//   crypto.pbkdf2("password", "salt", 100000, 512, "sha512", () => {
//     console.log(i, Date.now() - start);
//   });
// }

//When the main thread runs the loop, it immediately dispatches all three crypto.pbkdf2() tasks to the libuv thread pool. 
//Each task is picked up by an available worker thread and runs concurrently. 
//Once each thread finishes its computation, the callback is queued into the main thread’s event loop, where it's eventually executed.

// Main Thread
//    ↓
// for-loop runs → 3 crypto.pbkdf2() calls → Immediately returned
//    ↓
// libuv thread pool executes them concurrently (in C++ threads)
//    ↓
// Each result goes back to libuv core
//    ↓
// libuv queues the callback into the JS event loop
//    ↓
// Main thread runs the callback → console.log()

//process.env.UV_THREADPOOL_SIZE = 6 this increase thread pool size but it should not greater than the number of cpu cores in server
//by increasing we can run task as much as the size of the thread pool.