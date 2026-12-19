import { TODO_TACHES } from "./types";

export const ajouTc=(taches) =>({
    type:TODO_TACHES.AJOUTER_TACH,
    payload:taches
})
export const supprimerTc=(id) =>({
    type:TODO_TACHES.DELETE_TACH,
    payload:id
})
export const modifierTc=(taches) =>({
    type:TODO_TACHES.MODIFIER_TACH,
    payload:taches
})
    
