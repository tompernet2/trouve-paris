export async function getFontaines() {
    const url = "https://parisdata.opendatasoft.com/api/explore/v2.1/catalog/datasets/fontaines-a-boire/records?limit=20";
    const response = await fetch(url);
    const data = await response.json();

    console.log("Espaces vert", data);

    return data.results.map(item => {

        let arrondissement = "Arrondissement inconnu";
        if (item.commune) {
            const match = item.commune.match(/(\d{1,2})EME/);
        if (match) {
            arrondissement = "750" + match[1].padStart(2, "0");
        }
        }
        return {
            type: item.type_objet || "Type inconnu" ,
            nom: item.modele || "Nom inconnu" ,
            adresse: item.voie || "Adresse inconnue",
            arrondissement: arrondissement ,
            horaire: "Libre d'accès",
            color:  "blue",
            payant: "Non"
        };
    });
}

