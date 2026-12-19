import { TODO_TACHES } from "./types";

const initialisationState=[]
export default function tachereducer(state=initialisationState,action) {
    switch (action.type) {
        case TODO_TACHES.AJOUTER_TACH:
            return [...state,action.payload]
        case TODO_TACHES.DELETE_TACH:
            return state.filter((s)=>s.id!==action.payload)  
        case TODO_TACHES.MODIFIER_TACH:
            return state.map((s)=>s.id===action.payload.id?{...s,...action.payload}:s);
        default:
            return state;
    }
}
