import { MAINS, MENU_BY_ID } from './menuData';
const KEY = 'yuchunhua_line_app_v1';
export function emptyState(){return {prepped:Object.fromEntries(MAINS.map(m=>[m.id,0])), orders:[]};}
export function loadState(){try{return {...emptyState(), ...(JSON.parse(localStorage.getItem(KEY))||{})};}catch{return emptyState();}}
export function saveState(s){localStorage.setItem(KEY, JSON.stringify(s)); window.dispatchEvent(new Event('app-data-changed'));}
export function addOrder(order){const s=loadState(); s.orders.push(order); saveState(s); return order;}
export function updateOrder(id, patch){const s=loadState(); s.orders=s.orders.map(o=>o.id===id?{...o,...patch}:o); saveState(s);}
export function setPrepped(prepped){const s=loadState(); s.prepped=prepped; saveState(s);}
export function calcConsumed(orders){const c=Object.fromEntries(MAINS.map(m=>[m.id,0])); for(const o of orders.filter(o=>o.status!=='cancelled')) for(const it of o.items){const m=MENU_BY_ID[it.menuId]; if(!m) continue; for(const [mid,u] of m.use) c[mid]+=u*it.qty;} return c;}
