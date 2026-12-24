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



function memoize(fn) {
    const cache = {};
    return function(...args) {
        const key = JSON.stringify(args);
        if (key in cache){
            //console.log('It was already stored');
            return cache[key];
        }
        cache[key] = fn(...args);
        return cache[key];
    };
}

// function slowAdd(a, b) {
//   // Fake work: burn CPU for ~300ms
//   const end = Date.now() + 300;
//   while (Date.now() < end) {}
//   return a + b;
// }

// const fastAdd = memoize(slowAdd);

// console.time('first call');
// console.log(fastAdd(1, 5));
// console.timeEnd('first call'); // ~300ms

// console.time('second call');
// console.log(fastAdd(1, 5));
// console.timeEnd('second call'); // ~0ms (cache hit)


function debounce(fn, ms){
    let timerId;
    return function(...args){
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), ms);
    }
}


// const delayer = debounce((msg) => {
//     console.log(msg);
// }, 1000);
// delayer('A');
// delayer('B');
// delayer('C'); // Only 'C' will be logged after 1 second



//fix--------------------------------------------------
// for (var i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 0);
// }


//fix 1; let
//-----------------------------------------------------
// for (let i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 0);
// }


//fix 2; closure
//-----------------------------------------------------
// for (var i = 0; i < 3; i++) {
//     function closure(value) {
//         setTimeout(() => console.log(value), 0);
//     }
//     closure(i);
// }