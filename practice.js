const BASE_URL = "https://www.exchangerate-api.com/";

const dropdowns = document.querySelector(".dropdown");
const btn = document.querySelector(".button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for(let select of dropdowns) {
    for(currCode in countryList) {
        let newOpt = document.createElement("option");
        newOpt.innerText = currCode;
        newOpt.value = currCode;
        select.append(newOpt);
    }


}