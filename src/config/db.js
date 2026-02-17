// src/config/db.js
import { ENV } from './env';

export const db = {
    get: (key) => {
        const data = localStorage.getItem(ENV.STORAGE_PREFIX + key);
        return data ? JSON.parse(data) : null;
    },
    set: (key, value) => {
        localStorage.setItem(ENV.STORAGE_PREFIX + key, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(ENV.STORAGE_PREFIX + key);
    }
};
