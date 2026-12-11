
async function haeKohteet() {

    try {
        const response = await fetch("json-data/matkakohteet.json");

        if (!response.ok) {
            throw new Error("JSON-tiedoston lataaminen epäonnistui");
        }

        let kohteet = await response.json();

        document.getElementById("kohdeValikko")
            .addEventListener("change", function() {

                let valittu = this.value;

                let kohde = kohteet.find(
                    paikka => paikka.id === valittu
                );

                if (kohde) {

                    document.getElementById("kohteenTiedot").innerHTML = `
                        <h3>${kohde.nimi}</h3>
                        <p>Maa: ${kohde.maa}</p>
                        <p>${kohde.kuvaus}</p>
                        <p>Pinta-ala: ${kohde["pinta-ala"]}</p>
                    `;

                } else {
                    document.getElementById("kohteenTiedot").innerHTML = "";
                }

            });

    } catch (error) {
        console.error("Virhe:", error);
    }
}

haeKohteet();

