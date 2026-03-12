import { kartyaMegjelenit } from "./kartyak.js"

export function rendezes(lista) {
    let gombok = document.querySelectorAll(".rendezes button")
    gombok.forEach(function(gomb){
        gomb.addEventListener("click", function(event){
            console.log(event.target.id)
            switch (event.target.id) {
                case "kor_no":
                    lista.sort(function (a,b) {
                        return a.atlagEletkor-b.atlagEletkor;
                    })
                    kartyaMegjelenit(lista);
                    break;
                case "kor_csokk":
                    lista.sort(function (a,b) {
                        return b.atlagEletkor-a.atlagEletkor;
                    })
                    kartyaMegjelenit(lista);
                    break;
                case "nev_no":
                    lista.sort(function (a,b) {
                       /* if(a.fajnev > b.fajnev){
                            return 1
                        }else{
                            return -1
                        }*/
                    return a.fajnev > b.fajnev ? 1:-1;
                    })
                    kartyaMegjelenit(lista);
                    break;
                case "nev_csokk":
                    lista.sort(function (a,b) {
                       /* if(a.fajnev > b.fajnev){
                            return 1
                        }else{
                            return -1
                        }*/
                    return a.fajnev < b.fajnev ? 1:-1;
                    })
                    kartyaMegjelenit(lista);
                    break;
            
                default:
                    break;
            }
        })
        
    })
}

export function szuresek(lista){
    const szuresGombElemek = document.querySelectorAll(".szures button")
    szuresGombElemek.forEach(function (button){

        button.addEventListener("click", function(event){
            console.log(event.target.innerText)
            let szurt = event.target.innerText

            const szurtLista=lista.filter(function(a){
                return a.tipus === szurt; 
            })
            console.log(szurtLista);
            kartyaMegjelenit(szurtLista);
        })

    })
}

