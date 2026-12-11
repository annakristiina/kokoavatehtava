
async function haeElaimet() {

    try {

        const response = await fetch("json-data/elaimet.json");

        if (!response.ok) {
            throw new Error("Eläinten tietojen hakeminen epäonnistui");
        }

        let elaimet = await response.json();

        document.getElementById("elainValikko")
            .addEventListener("change", function() {

                let valittu = this.value;

                let elain = elaimet.find(
                    paikka => paikka.id === valittu
                );

                if (elain) {


        document.getElementById("elainTiedot").innerHTML = `
            <div class="elainkortti">

                <h3>${elain.nimi}</h3>

                <img src="kuvat/${elain.kuva}"
                    alt="${elain.nimi}"
                    class="elainkuva">

                <p>${elain.kuvaus}</p>

                <p><strong>Ravinto:</strong> ${elain.ravinto}</p>

                <p><strong>Elintavat:</strong> ${elain.elintavat}</p>

                <p><strong>Elinympäristö:</strong> ${elain.elinymparisto}</p>

            </div>
        `;


                } else {

                    document.getElementById("elainTiedot").innerHTML = "";

                }

            });

    } catch (error) {

        console.error("Virhe:", error);

    }
}

haeElaimet();
