const isValidPassword = (password) => {
  const freq = {};

  for (let idx = 0; idx < password.length - 1; idx++) {
    if (password[idx] > password[idx + 1]) return false;

    freq[password[idx]] = (freq[password[idx]] || 0) + 1;
  }

  freq[password.at(-1)] = (freq[password.at(-1)] || 0) + 1;
  return Object.values(freq).includes(2);
}

const findTotalPossiblePassword = (range) => {
  const rangeInfo = range.split("-");
  const rangeStr = Number(rangeInfo[0]);
  const rangeEnd = Number(rangeInfo[1]);
  let n = 0;

  for (let password = rangeStr; password <= rangeEnd; password++) {
    if (isValidPassword(String(password))) n++;
  }

  return n;
}

console.log(findTotalPossiblePassword("246540-787419"))