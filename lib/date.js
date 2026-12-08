export function prettyDate(value){if(!value)return 'No date';const d=new Date(`${value}T00:00:00`);return d.toLocaleDateString('en-US',{month:'short',day:'numeric'});}
export function isToday(value){return value===new Date().toISOString().slice(0,10)}
