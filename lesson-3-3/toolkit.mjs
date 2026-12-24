function CreateCounter(start = 0) {
    let count = start;
    return {
        increment() {
            return ++count;
        },
        decrement() {
            return --count;
        },
        reset() {
            count = start;
            return count;
        },
        value() {
            return count;
        }
    };
}

// const counter = CreateCounter();
// counter.increment(); // 1
// console.log(counter.value()); // 1
// counter.increment(); // 2
// console.log(counter.value()); // 2
// counter.decrement(); // 1
// console.log(counter.value()); // 1
// counter.reset(); // 0
// console.log(counter.value()); // 0


function once(fn) {
    let called = false;
    let result;
    return function(...args){
        if (!called) {
            called = true;
            result = fn(...args);
        }
        return result;
    }
}

// const logOnce = once(() => {
//   console.log('This will only run once');
//   return 'done';
// });
// console.log(logOnce()); // logs once, returns 'done'
// console.log(logOnce()); // does NOT log, still returns 'done'
