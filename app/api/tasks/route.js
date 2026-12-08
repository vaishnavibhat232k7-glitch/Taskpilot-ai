import {NextResponse} from 'next/server';
function store(){if(!globalThis.__taskpilotTasks)globalThis.__taskpilotTasks=[];return globalThis.__taskpilotTasks;}
export async function GET(){return NextResponse.json({tasks:store()});}
export async function POST(request){try{const body=await request.json();if(!body.title?.trim())return NextResponse.json({error:'Task title is required.'},{status:400});const task={...body,id:body.id||crypto.randomUUID(),createdAt:body.createdAt||new Date().toISOString()};store().unshift(task);return NextResponse.json({task},{status:201});}catch{return NextResponse.json({error:'Invalid request body.'},{status:400});}}
