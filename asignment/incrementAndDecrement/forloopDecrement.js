let batteryReserve = 100;
let boostEnergy = 3;

for (let i = 0; i < boostEnergy; i++) {
    console.log(`Revised Engine ${batteryReserve--} and leftover ${batteryReserve}`)
}

let timeRemaining = 10;


for (let i = 0; i < 10; i++) {
    console.log(`${--timeRemaining}`)
}