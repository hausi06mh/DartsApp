import {emptyData,validateData} from './engine.js';
export const STORAGE_KEY='oche.sebastian.v1';
export function load(storage=localStorage){const text=storage.getItem(STORAGE_KEY);return text===null?emptyData():validateData(JSON.parse(text));}
export function save(data,storage=localStorage){storage.setItem(STORAGE_KEY,JSON.stringify(data));}
export function exportData(data){return JSON.stringify({...data,exportedAt:new Date().toISOString()},null,2);}
export function importData(text){if(text.length>30*1024*1024)throw Error('Sicherung ist größer als 30 MB');return validateData(JSON.parse(text));}
