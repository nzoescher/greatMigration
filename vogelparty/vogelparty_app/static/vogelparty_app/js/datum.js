const datum = document.getElementById("datum")
const bedingungen = document.getElementById("flugbedingungen")




const heute = new Date()
const tag = heute.getDay()
const wochentage = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const wetter = [
    "Sunny, light tailwind",
    "Clear skies, perfect for gliding",
    "Warm thermals over the canopy",
    "Light drizzle, feathers may frizz",
    "Fog in the valley, fly by instinct",
    "Strong headwind, flamingos grounded",
    "Humid, 98% chance of mosquitoes",
    "Rainbow expected after noon",
    "Scattered clouds, scattered pigeons",
    "Tropical storm, owls staying in",
    "Calm and still, ideal for showing off",
    "Mild breeze, smells like cake"
]

let wetterspruch = wetter[Math.floor(Math.random() * wetter.length)];

if (!istHandy){
datum.textContent = wochentage[tag] +", " + heute.getDate()+"." + (heute.getMonth()+1) + "." + heute.getFullYear()
    bedingungen.textContent = wetterspruch
}

else{
    datum.textContent = wochentage[tag]
    bedingungen.textContent = wetterspruch
}