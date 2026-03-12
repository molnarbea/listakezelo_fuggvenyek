
import {megjelenit} from "./kartya.js";

export function kartyaMegjelenit(ALLATLISTA) {
    const articleElem = document.querySelector("article")
    articleElem.innerHTML = "";
    ALLATLISTA.forEach(function(allat,i){
    megjelenit(articleElem,allat);
})
}