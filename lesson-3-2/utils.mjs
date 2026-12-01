export function isPrime(n) {
  //pure: doesn't change any number, and always returns the same output for the same input
  if (n < 2 || !Number.isInteger(n)) {
    return false;
  }
  if (n === 2 || n === 3) {
    return true;
  }
  if (!Number.isInteger(n) || n === 1) {
    return false;
  }
  if (n % 3 === 0 || n % 2 === 0) {
    return false;
  }
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

//console.log(isPrime(25));

export function fizzBuzz(n) {
  //pure: doesn't change any number, and always returns the same output for the same input
  let res = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      res.push('FizzBuzz');
    } else if (i % 5 === 0) {
      res.push('Buzz');
    } else if (i % 3 === 0) {
      res.push('Fizz');
    } else {
      res.push(i);
    }
  }
  return res;
}

//console.log(fizzBuzz(15));

export function clamp(n, min, max) {
  //pure: doesn't change any number, and always returns the same output for the same input
  return Math.min(Math.max(n, min), max);
}

//console.log(clamp(14,0,10));

export function formatPKR(Paisa) {
  //pure: doesn't change the argument itself, and always returns the same output for the same input
  const formatter = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
  let res = formatter.format(Paisa / 100);
  res = res.replace(/\u00A0/g, ' ');
  return res;
}

//console.log(formatPKR(500000000));

export function capitalizeWords(text) {
  //pure: doesn't change the argument itself, and always returns the same output for the same input
  let res = text.replace(/\w\S*/g, (word) => {
    let left = ['a', 'the', 'an', 'of', 'at', 'is', 'am', 'are'];
    if (!left.includes(word.toLowerCase())) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }
    return word.toLowerCase();
  });
  if (res.length > 0) {
    res = res.charAt(0).toUpperCase() + res.slice(1);
  }
  return res;
}

//console.log(capitalizeWords('loRD oF THE riNgs'));

export function isPalindrome(text) {
  //pure: doesn't change the argument itself, and always returns the same output for the same input
  text = text.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  for (let i = 0; i <= text.length / 2; i++) {
    if (text[i] != text.at(-1 * (i + 1))) {
      return false;
    }
  }
  return true;
}

//console.log(isPalindrome('   a$%$$Bb  A  '));
