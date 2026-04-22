let statistics = {
  redcars: 21,
  bluecars: 45,
  greencars: 12,
  racecars: 5,
  blackcars: 40,
  rarecars: 2,
};

for (let key in statistics) {
  if (key[0] === "r" || statistics[key] % 2 === 1) {
    console.log(statistics[key]);
  }
}
