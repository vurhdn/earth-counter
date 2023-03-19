export const getCountArray = (count = 0) => {
  let counter = "";
  if (count < 10) {
    counter = "00000000" + count;
    return counter.split("");
  } else if (count >= 10 && count < 100) {
    counter = "0000000" + count;
    return counter.split("");
  } else if (count >= 100 && count < 1000) {
    counter = "000000" + count;
    return counter.split("");
  } else if (count >= 1000 && count < 10000) {
    counter = "00000" + count;
    return counter.split("");
  } else if (count >= 10000 && count < 100000) {
    counter = "0000" + count;
    return counter.split("");
  } else if (count >= 100000 && count < 1000000) {
    counter = "000" + count;
    return counter.split("");
  } else if (count >= 1000000 && count < 10000000) {
    counter = "00" + count;
    return counter.split("");
  } else if (count >= 10000000 && count < 100000000) {
    counter = "0" + count;
    return counter.split("");
  } else if (count >= 100000000 && count < 1000000000) {
    counter = "" + count;
    return counter.split("");
  }
};
