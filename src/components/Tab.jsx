export default function Tab({ data }) {
    return (
        <div className="w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <div className="flex bg-primary text-white font-semibold text-sm font-secondary">
                <span className="w-1/6 px-4 py-3 border-r border-gray-200">Type</span>
                <span className="w-1/6 px-4 py-3 border-r border-gray-200">Nom</span>
                <span className="w-1/6 px-4 py-3 border-r border-gray-200">Adresse</span>
                <span className="w-1/6 px-4 py-3 border-r border-gray-200">Arrondissement</span>
                <span className="w-1/6 px-4 py-3 border-r border-gray-200">Payant</span>
                <span className="w-1/6 px-4 py-3">Horaires / Périodes</span>
            </div>

            {data.map((item) => (
                <div className="flex text-sm  hover:bg-zinc-100 transition border-b border-gray-200 ">
                    <div className="w-1/6 px-4 py-3 border-r border-gray-200 flex items-center">
                        <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
                        <span className="">{item.type}</span>
                    </div>
                    <span className="w-1/6 px-4 py-3 border-r border-gray-200">{item.nom}</span>
                    <span className="w-1/6 px-4 py-3 border-r border-gray-200">{item.adresse}</span>
                    <span className="w-1/6 px-4 py-3 border-r border-gray-200">{item.arrondissement}</span>
                    <span className="w-1/6 px-4 py-3 border-r border-gray-200">{item.payant}</span>
                    <span className="w-1/6 px-4 py-3">{item.horaire}</span>
                </div>
            ))}
        </div>
    );
}
