import { getFromStorage } from "./persistance.js";

const state = {
    characters: getFromStorage("characters") || [],
    page: getFromStorage("page") || 1,
    total: getFromStorage("total") || 0,
    limit: getFromStorage("limit") || 20,
    loading: false,
    error: null
};

export function getState(key) {
    return state[key];
}

export function setState(key, value) {
    state[key] = value;
}