let fb1_times = 0;


const fb1 = (x) => {
  fb1_times++;
  if (x % 15 === 0) return "fizzbuzz"
  fb1_times++;
  if (x % 5 === 0) return "buzz"
  fb1_times++;
  if (x % 3 === 0) return "fizz"
  return x + ""
}


let fb2_times = 0;
const fb2 = (x) => {
  fb2_times++;
  if (x % 3 === 0) {
    fb2_times++;
    if (x % 5 === 0) return "fizzbuzz"
    return "fizz"
  } else if (x % 5 === 0) {
    fb2_times++;
    return "buzz"
  } else {
    return x + ""
  }
}


for (let i = 0; i < 1000; i++) {
  fb1(i);
  fb2(i);
}


console.log('fb1:', fb1_times, ' fb2:', fb2_times)