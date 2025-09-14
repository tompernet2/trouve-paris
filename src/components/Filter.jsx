export default function Filter({ datasets, onChangeType }) {
    // Gérer les datasets selectionné
    const handleClick = (valeur) => {
        if (datasets.includes(valeur)) {
            const nouvelleListe = [];
            for (let i = 0; i < datasets.length; i++) {
                if (datasets[i] !== valeur) {
                    nouvelleListe.push(datasets[i]);
                }
            }
            onChangeType(nouvelleListe);
        } else {
            onChangeType([...datasets, valeur]);
        }
    };

    //Style pour les btn selectionné
    const getBtnClass = (valeur) => {
        return datasets.includes(valeur) ? "px-4 py-2 border border-gray-300 rounded-xl bg-primary text-white" : "px-4 py-2 border border-gray-300 rounded-xl bg-white text-black";
    };

    return (
        <div className="flex gap-2 my-4 font-secondary">
            <button className={getBtnClass("equipementsActivites")} onClick={() => handleClick("equipementsActivites")}>
                <span className="inline-block w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
                Equipements et Activites
            </button>

            <button  className={getBtnClass("espacesVerts")} onClick={() => handleClick("espacesVerts")}>
                <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                Espaces verts
            </button>

            <button className={getBtnClass("fontaines")} onClick={() => handleClick("fontaines")} >
                <span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                Fontaines
            </button>
        </div>
    );
}
