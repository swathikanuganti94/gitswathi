function systemBootBroadcast() {
    console.log("System initialized: Terminal ready.")
}
systemBootBroadcast()

function dynamicNotification(statusDetail) {
    console.log(`Alert: ${statusDetail}`)
}
dynamicNotification("morning shift staff changes at 2PM")

function vipUpgradeCode() {
    return "VIP2026"
} let vipPass = vipUpgradeCode()
console.log(`Security Code is ${vipPass}`)

function capacityCheck(registrationLimit, dynamicMultiplier) {
    let totalCapacity = registrationLimit * dynamicMultiplier
    return totalCapacity
}
let totalLimit = capacityCheck(10, 120)
console.log(`total Capacity of the reservation system ${totalLimit}`)