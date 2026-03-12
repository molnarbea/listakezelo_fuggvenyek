import { ALLATLISTA } from "./adat.js";
import { kartyaMegjelenit } from "./kartyak.js";
import { rendezes, szuresek } from "./fuggvenyek.js";



/*for (let i = 0; i < ALLATLISTA.length; i++) {
    megjelenit(ALLATLISTA[i]);
    
}*/

kartyaMegjelenit(ALLATLISTA);
rendezes(ALLATLISTA);

/*minden gombra eseménykezelő ami kiírja a gomb id jat */

szuresek(ALLATLISTA);