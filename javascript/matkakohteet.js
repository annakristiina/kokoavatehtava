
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

                    haeSaa(kohde.latitude, kohde.longitude);

                } else {
                    document.getElementById("kohteenTiedot").innerHTML = "";
                    document.getElementById("saaTiedot").innerHTML = "";
                }

            });

    } catch (error) {
        console.error("Virhe:", error);
    }
}


function muutaSaaTekstiksi(koodi) {

    if (koodi === 0) {
        return "Selkeää";
    } else if (koodi === 1) {
        return "Enimmäkseen selkeää";
    } else if (koodi === 2) {
        return "Puolipilvistä";
    } else if (koodi === 3) {
        return "Pilvistä";
    } else if (koodi >= 45 && koodi <= 48) {
        return "Sumua";
    } else if (koodi >= 51 && koodi <= 67) {
        return "Tihkua tai sadetta";
    } else if (koodi >= 71 && koodi <= 77) {
        return "Lumisadetta";
    } else if (koodi >= 80 && koodi <= 82) {
        return "Sadekuuroja";
    } else if (koodi >= 95 && koodi <= 99) {
        return "Ukkosta";
    } else {
        return "Tuntematon säätila";
    }
}

async function haeSaa(lat, lon) {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&timezone=auto`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Säätietojen hakeminen epäonnistui");
        }

        const data = await response.json();

        let lampotila = data.current.temperature_2m;
        let kosteus = data.current.relative_humidity_2m;
        let tuntuu = data.current.apparent_temperature;
        let saa = data.current.weather_code;
        let saaTekstina = muutaSaaTekstiksi(saa);
        
        let nyt = new Date();
        let aika = nyt.toLocaleString("fi-FI");

        document.getElementById("saaTiedot").innerHTML = `
            <h3>Sää kohteessa nyt:</h3>
            <p><b>${aika}</b></p>
            <p>Lämpötila: ${lampotila} °C</p>
            <p>Tuntuu kuin: ${tuntuu} °C</p>
            <p>Ilmankosteus: ${kosteus} %</p>
            <p>Säätila: ${saaTekstina}</p>
        `;

    } catch (error) {

        console.error("Säätietojen virhe:", error);

        document.getElementById("saaTiedot").innerHTML =
            "<p>Säätietojen hakeminen epäonnistui.</p>";
    }
}

haeKohteet();


