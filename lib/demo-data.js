export const starterTasks = [
 {id:'1',title:'Review linked lists and pointers',description:'Revise insertion, deletion and traversal with examples.',priority:'high',status:'in-progress',category:'Study',dueDate:todayPlus(0),createdAt:new Date().toISOString()},
 {id:'2',title:'Finish portfolio homepage',description:'Polish the hero section and project cards.',priority:'medium',status:'todo',category:'Work',dueDate:todayPlus(1),createdAt:new Date().toISOString()},
 {id:'3',title:'Practice 3 coding problems',description:'Focus on arrays and hash maps.',priority:'high',status:'todo',category:'Study',dueDate:todayPlus(1),createdAt:new Date().toISOString()},
 {id:'4',title:'Read 10 pages',description:'Continue the book from yesterday.',priority:'low',status:'done',category:'Personal',dueDate:todayPlus(-1),createdAt:new Date().toISOString()},
 {id:'5',title:'Plan the week',description:'Choose the three most important outcomes.',priority:'medium',status:'done',category:'Personal',dueDate:todayPlus(0),createdAt:new Date().toISOString()}
];
function todayPlus(days){const d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)}
