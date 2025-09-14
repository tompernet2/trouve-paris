export async function getEquipementsActivites() {
    const url = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/ilots-de-fraicheur-equipements-activites/records?limit=20";
    const response = await fetch(url);
    const data = await response.json();

    console.log("Equipements et Activités", data);


    return data.results.map(item => {

        return {
            type: item.type || "Type inconnu" ,
            nom: item.nom || "Nom inconnu" ,
            adresse: item.adresse || "Adresse inconnue",
            arrondissement: item.arrondissement || "Arrondissement inconnu",
            horaire: item.horaires_periode || "Libre d'accès",
            color: "purple",
            payant: item.payant
        };
    });
}
