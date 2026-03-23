import { loadCharacters, changePage } from "./service.js";
import { render, initEvents } from "./ui.js";
import { getState } from "./state.js";

async function start() {
    initEvents(changePage);
    
    if (getState("characters").length === 0) {
        await loadCharacters();
    }
    
    render();
}

start();