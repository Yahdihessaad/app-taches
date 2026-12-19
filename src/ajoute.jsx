import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouTc } from "./actions";

export default function Ajouter(){
   
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const taches = useSelector(state=>state);

    const [nom,setnom]=useState("")
    const [duree,setduree]=useState("")
    const [status,setstatus]=useState("")
    function tacheAjouter(e){
       e.preventDefault();
        const nouveauId = taches.length > 0
    ? Math.max(...taches.map(t => t.id)) + 1
    : 1;
     const existe = taches.some(t =>
        t.nom.toLowerCase().trim() === nom.toLowerCase().trim() &&
        t.duree === duree &&
        t.status === status
    );

    if (existe) {
        alert("Cette tâche existe déjà !");
        return;
    }
        const nouvelleTache ={
            id:nouveauId,
            nom:nom,
            duree:duree,
            status:status,
        }
        dispatch(ajouTc(nouvelleTache))
        navigate('/')

    }


    return(
        <>
        <h2 className="mb-3">Ajouter une tâche</h2>
        <form onSubmit={tacheAjouter} className="card card-body">
            <div className="mb-3">
                <label className="form-label">Nom</label>
                <input type="text" className="form-control" value={nom} onChange={(e)=>setnom(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Durée</label>
                <input type="text" className="form-control" value={duree} onChange={(e)=>setduree(e.target.value)} />
            </div>
            <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setstatus(e.target.value)}
                >
                    <option>En cours</option>
                    <option>Terminée</option>
                    <option>En attente</option>
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Ajouter la tache</button>
        </form>
        </>
    );
}
