// NODEjs ERROR HANDLING

// 1. Exceptions
// try/catch block and "throw" key word
function parseJSON(data: any) {
  if (typeof data !== "object") {
    throw new Error(`Expected an object but got: ${typeof data}`);
  }
  return JSON.parse(data);
}

try {
  const result = parseJSON("A string");
} catch (error: any) {
  console.error(error.message);
}

// 2. ERROR-FIRST CALLBACK
function square(num: number, callback: Function) {
  if (typeof callback !== "function") {
    throw new TypeError(`Expected a function callback but got: ${typeof num}`);
  }

  setTimeout(() => {
    if (typeof num !== "number") {
      callback(new TypeError(`Expected number but got: ${typeof num}`));
      return;
    }

    const result = num * num;

    callback(null, result);
  }, 1000);
}

square(9, (err: TypeError, data: number) => {
  if (err) {
    return console.log(err);
  }

  console.log(data);
});

// 3. PROMISE REJECTIONS

const fs = require("fs");
const util = require("util");

const readFile = util.promisify(fs.readFile);

readFile("./README.md", "utf-8")
  .then((result: Promise<JSON>) => console.log(result))
  .catch((err: Promise<Error>) => {
    console.error(err);
  });

// 4. Event Emitters
const { EventEmitter } = require("events");

function emitCount() {
  const emitter = new EventEmitter();
  let count = 0;

  //Async Operation
  const interval: NodeJS.Timeout = setInterval(() => {
    count++;

    if (count % 4 == 0) {
      emitter.emit(
        "error",
        new Error(`Something went wrong on count: ${count}`),
      );
      return;
    }

    emitter.emit("success", count);

    if (count == 10) {
      clearInterval(interval);
      emitter.emit("end");
    }
  }, 1000);
  return emitter;
}

const counter = emitCount();

counter.on("success", (count: number) => {
  console.log(`Count is: ${count}`);
});

counter.on("error", (err: Error) => {
  console.log(err.message);
});

counter.on("end", () => {
  console.info(`Counter has ended!`);
});

//EXTENDING THE ERROR OBJECT
