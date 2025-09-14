import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filter from "./components/Filter";
import FilterBis from "./components/FilterBis";
import Tab from "./components/Tab";
import { getEquipementsActivites } from "./api/equipementsActivites";
import { getEspacesVerts } from "./api/espacesVerts";
import { getFontaines } from "./api/fontaines";

export default function App() {
    const [donnees, setDonnees] = useState([]);
    const [datasets, setDatasets] = useState(["equipementsActivites","espacesVerts","fontaines",]);

    const [equipementsActivites, setEquipementsActivites] = useState([]);
    const [espacesVerts, setEspacesVerts] = useState([]);
    const [fontaines, setFontaines] = useState([]);


    // FilterBis
    const [arrondissementsDispo, setArrondissementsDispo] = useState([]);
    const [arrondissementChoisi, setArrondissementChoisi] = useState("tous");
    const [typeDispo, setTypeDispo] = useState([]);
    const [typeChoisi, setTypeChoisi] = useState("tous");
    const [payantDispo, setPayantDispo] = useState([]);
    const [payantChoisi, setPayantChoisi] = useState("tous");


    

    useEffect(() => {
        async function fetchData() {
            const f = await getEquipementsActivites();
            const e = await getEspacesVerts();
            const t = await getFontaines();
            setEquipementsActivites(f);
            setEspacesVerts(e);
            setFontaines(t);
            setDonnees([...f, ...e, ...t]);


            // FilterBis
            const arrondissements = [...f, ...e, ...t].map((item) => item.arrondissement);
            const unArrondissement = [...new Set(arrondissements)].filter(Boolean);
            setArrondissementsDispo(unArrondissement.sort());

            const types = [...f, ...e, ...t].map((item) => item.type);
            const unType = [...new Set(types)].filter(Boolean);
            setTypeDispo(unType.sort());
            const payants = [...f, ...e, ...t].map((item) => item.payant);
            const unPayant = [...new Set(payants)].filter(Boolean);
            setPayantDispo(unPayant.sort());
        }
        fetchData();
    }, []);

    useEffect(() => {
        let data = [];

        if (datasets.includes("equipementsActivites")) {
            data = [...data, ...equipementsActivites];
        }

        if (datasets.includes("espacesVerts")) {
            data = [...data, ...espacesVerts];
        }

        if (datasets.includes("fontaines")) {
            data = [...data, ...fontaines];
        }

        // FilterBis

        if (arrondissementChoisi !== "tous") {
            data = data.filter((item) => item.arrondissement === arrondissementChoisi);
        }

        if (typeChoisi !== "tous") {
            data = data.filter((item) => item.type === typeChoisi);
        }

        if (payantChoisi !== "tous") {
            data = data.filter(item => item.payant === payantChoisi);
        }

        // Trier par ordre alphabetique
        data.sort((a, b) => a.nom.localeCompare(b.nom));

        setDonnees(data);
    }, [datasets, equipementsActivites, espacesVerts, fontaines, arrondissementChoisi, typeChoisi,payantChoisi]);

    return (
        <div className="w-full px-25 py-5 flex flex-col items-center bg-white">
            <div className="w-full">
                <Header />
                <Filter datasets={datasets} onChangeType={setDatasets} />
                <FilterBis
                    arrondissements={arrondissementsDispo}
                    arrondissementChoisi={arrondissementChoisi}
                    onChangeArrondissement={setArrondissementChoisi}
                    types={typeDispo}
                    typeChoisi={typeChoisi}
                    onChangeType={setTypeChoisi}
                    payants={payantDispo}
                    payantChoisi={payantChoisi}
                    onChangePayant={setPayantChoisi}
                />
            </div>
            <Tab data={donnees} />
        </div>
    );
}
