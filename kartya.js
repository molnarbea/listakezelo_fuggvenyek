/*megjelenit metodus

paraméter lista egy eleme

megjeleníteni article ben
            <div class="card col-lg-4">
                <img class="card-img-top" src="placeholder.jpeg" alt="Card image">
                <div class="card-body">
                    <h4 class="card-title">fajnev</h4>
                    <p class="card-text">tipus</p>
                    <p class="card-text">Átlagos élettartam: atlageletkor</p>
                    <p class="card-text">Érdekesség</p>
                </div>
            </div>
            
*/


export function megjelenit(articleElem,adat={fajnev,kep,tipus,atlagEletkor,erdekesseg}){
    
    articleElem.innerHTML += `<div class="card col-lg-4">
                                    <img class="card-img-top" src="${adat.kep}" alt="Card image">
                                    <div class="card-body">
                                        <h4 class="card-title">${adat.fajnev}</h4>
                                        <p class="card-text">${adat.tipus}</p>
                                        <p class="card-text">${adat.atlagEletkor}</p>
                                        <p class="card-text">${adat.erdekesseg}</p>
                                    </div>
                                </div>`;
}