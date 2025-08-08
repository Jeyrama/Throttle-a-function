/*
Write a function wrapper that will only allow the wrapped function to run at most once within the given time limit (in miliseconds). 
Return the previous result for any additional calls within the time limit. Multiple functions should be able to be throttled at the same time.

Example:
  let i = 0;
  function increment() {
      return i++;
  }
  const throttled = throttle(increment, 1_000); // allows 1 call per second
  function printResult() {
      console.log(throttled());
  }

  setTimeout(printResult,     0);
  setTimeout(printResult,   500);

  setTimeout(printResult, 1_500);
  setTimeout(printResult, 1_800);

  setTimeout(printResult, 2_500);
  setTimeout(printResult, 2_800);
*/


// Solution

function throttle (func, delay) {
  let nextAllowed = 0, now = 0, result;
  return function() {
    now = Date.now();
    if (now >= nextAllowed) {
      nextAllowed = now + delay;
      result = func.apply(this, arguments);
    }
    return result;
  }
}

// or

function throttle (func, delay) {
  let lastCall = -Infinity;
  let lastResult;
  return function(...args) {
    if (lastCall + delay <= +Date.now()) {
      lastCall = +Date.now();
      lastResult = func.apply(this, args);
    }
    
    return lastResult;
  };
}