import { setState, getState } from "./state.js";
import { saveToStorage } from "./persistance.js";

const API = "https://rickandmortyapi.com/api/character";

export async function loadCharacters() {
    const page = getState("page");
    
    setState("loading", true);
    setState("error", null);
    setState("characters", []); 

    try {
        const response = await fetch(`${API}/?page=${page}`);
        if (response.ok) {
            const data = await response.json();
            
            if (data.results && data.results.length > 0) {
                setState("characters", data.results);
                setState("total", data.info.pages);
                
                saveToStorage("characters", data.results);
                saveToStorage("page", page);
                saveToStorage("total", data.info.pages);
            } else {
                setState("error", "No hay personajes en esta página.");
            }
        } else {
            setState("error", "Error al conectar con la API.");
        }
    } catch (error) {
        setState("error", "Sin conexión a internet.");
    } finally {
        setState("loading", false);
    }
}

export async function changePage(action) {
    const current = getState("page");
    const total = getState("total");
    let newPage = current;

    if (action === "next") newPage++;
    if (action === "prev") newPage--;
    if (action === "next5") newPage += 5;
    if (action === "prev5") newPage -= 5;
    if (action === "first") newPage = 1;
    if (action === "last") newPage = total;

    if (newPage < 1) newPage = 1;
    if (newPage > total) newPage = total;

    if (newPage !== current) {
        setState("page", newPage);
        await loadCharacters();
    }
}