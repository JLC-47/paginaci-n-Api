import { getState, setState } from "./state.js";
import { saveToStorage } from "./persistance.js";

const container = document.getElementById("postsContainer");
const statusLabel = document.getElementById("status");

export function initEvents(changePageFn) {
    
    document.getElementById("firstBtn").addEventListener("click", () => handleAction(changePageFn, "first"));
    document.getElementById("prev5Btn").addEventListener("click", () => handleAction(changePageFn, "prev5"));
    document.getElementById("prevBtn").addEventListener("click", () => handleAction(changePageFn, "prev"));
    document.getElementById("nextBtn").addEventListener("click", () => handleAction(changePageFn, "next"));
    document.getElementById("next5Btn").addEventListener("click", () => handleAction(changePageFn, "next5"));
    document.getElementById("lastBtn").addEventListener("click", () => handleAction(changePageFn, "last"));

    
    document.getElementById("limitSelect").addEventListener("change", (e) => {
        const val = parseInt(e.target.value);
        setState("limit", val);
        saveToStorage("limit", val);
        render();
    });
}

async function handleAction(fn, type) {
    await fn(type);
    render();
}

export function render() {
    container.innerHTML = "";
    const error = getState("error");

    if (error) {
        statusLabel.innerHTML = `<span style="color:#f87171">${error}</span>`;
        return;
    }

    if (getState("loading")) {
        statusLabel.textContent = "Cargando personajes...";
        return;
    }

    
    statusLabel.textContent = `Página ${getState("page")} de ${getState("total")}`;

    const limit = getState("limit");
    
    const list = getState("characters").slice(0, limit);

    list.forEach(char => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <div>
                <h3>${char.name}</h3>
                <p><strong>Estado:</strong> ${char.status}</p>
                <p><strong>Género:</strong> ${char.gender}</p>
                <p><strong>Especie:</strong> ${char.species}</p>
                <p><strong>Origen:</strong> ${char.origin.name}</p>
            </div>
        `;
        container.appendChild(card);
    });
}