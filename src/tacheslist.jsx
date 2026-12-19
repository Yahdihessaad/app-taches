import { useSelector,useDispatch } from "react-redux";
import { supprimerTc } from "./actions";
import { useNavigate } from "react-router-dom";
export default function Tachelist(){
    const taches = useSelector(state=>state);
    const dispatch = useDispatch();
    const navigate = useNavigate()

    return(
       <div className="card">
        <div className="card-body">
            <h2 className="mb-3">Liste des tâches</h2>

            <table className="table table-striped table-bordered align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Durée</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {taches.map((tache) => (
                        <tr key={tache.id}>
                            <td>{tache.id}</td>
                            <td>{tache.nom}</td>
                            <td>{tache.duree}</td>
                            <td>{tache.status}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => dispatch(supprimerTc(tache.id))}>Supprimer</button>

                                <button className="btn btn-sm btn-warning ms-2" onClick={()=>navigate(`/modifier/${tache.id}`)}>Modifier</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
       </div>
    )
}