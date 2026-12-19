import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate ,useParams} from "react-router-dom";
import { modifierTc } from "./actions";

export default function Modifier(){
    const {id}=useParams();
    const dispatch = useDispatch();
    const navigate=useNavigate();
    const taches = useSelector(state=>state);
    const tache = taches.find((t)=>t.id===Number(id))
    

    const [nom,setnom]=useState(tache?.nom ?? "")
    const [duree,setduree]=useState(tache?.duree ?? "")
    const [status,setstatus]=useState(tache?.status ?? "")
    function tachemodifier(e){
        e.preventDefault();
        dispatch(modifierTc({
            id:Number(id),
            nom,
            duree,
            status,
        }))
        navigate('/')

    }
      if (!tache) {
        return <p>Tâche introuvable</p>;
    };



    return(
        <>
        <h2 className="mb-3">Modifier la tâche</h2>
        <form onSubmit={tachemodifier} className="card card-body">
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
            <button type="submit" className="btn btn-primary">modifier le tache</button>
        </form>
        </>
    );
}
