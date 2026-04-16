/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")
const input = document.getElementById("input-el")

const lenRes = document.getElementById("len-result")
const volRes = document.getElementById("vol-result")
const massRes = document.getElementById("mass-result")

convertBtn.addEventListener("click", function() {
    processInput(input.value)
    input.value = ""
})

function processInput(input) {
    processLengthConversions(input)
    processVolumeConversions(input)
    processMassConversions(input)
}

function processLengthConversions(num) {
    let result = ""

    const metersToFeet = num * 3.281
    const feetToMeters = num / 3.281

    result += `${num} meters = ${metersToFeet.toFixed(3)} feet | ${num} feet = ${feetToMeters.toFixed(3)} meters`
    lenRes.innerHTML = result
}

function processVolumeConversions(num) {
    let result = ""

    const litersToGallons = num * 0.264
    const gallonsToLiters = num / 0.264

    result += `${num} liters = ${litersToGallons.toFixed(3)} gallons | ${num} gallons = ${gallonsToLiters.toFixed(3)} liters`
    volRes.innerHTML = result
}

function processMassConversions(num) {
    let result = ""

    const kilosToPounds = num * 2.204
    const poundsToKilos = num / 2.204

    result += `${num} kilos = ${kilosToPounds.toFixed(3)} pounds | ${num} pounds = ${poundsToKilos.toFixed(3)} kilos`
    massRes.innerHTML = result
}