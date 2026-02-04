const price = [100, 200, 300, 400];

for (let i = 0; i <= price.length; i++) {
    console.log(`${price[i]}`);
}
for(let i =0; i < price.length; i++){
    console.log("vị trí index của phần tử ",`${price[i]}`, "là",`${i}`);
}
let indexsum = 0;
for (let i = 0; i < price.length; i++) {
    if (i % 2 === 0) {
        indexsum += price[i];
    }
}
