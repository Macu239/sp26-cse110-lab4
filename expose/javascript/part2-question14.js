let output = [];
output.push('2' > 1); //A
output.push('2' < '12'); //B
output.push(2 == '2'); //C
output.push(2 === '2'); //D
output.push(true == 2); //E
output.push(true === Boolean(2)); //F

console.log(output);
