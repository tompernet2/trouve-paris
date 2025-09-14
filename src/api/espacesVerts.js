export async function getEspacesVerts() {
    const url = "https://parisdata.opendatasoft.com/api/explore/v2.1/catalog/datasets/ilots-de-fraicheur-espaces-verts-frais/records?limit=20";
    const response = await fetch(url);
    const data = await response.json();

    console.log("Espaces vert", data);

    return data.results.map(item => {
        return {
            type: item.type || "Type inconnu",
            nom: item.nom || "Nom inconnu",
            adresse: item.adresse || item.nom,
            arrondissement: item.arrondissement || "Arrondissement inconnu",
            horaire: item.horaires_periode || "Libre d'accès",
            color: "green",
            payant: "Non"
        };
    });
}
