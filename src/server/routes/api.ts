import { Hono } from 'hono';
import { context, redis } from '@devvit/web/server';
import { daily,dateKey,decodeVerdict,publicCase } from '../core/cases';
import type { Outcome,Today } from '../../shared/case-types';

export const api=new Hono();
const key=(day:string)=>`minute:${context.subredditName||'preview'}:${day}`;
const player=(day:string)=>`${key(day)}:verdict:${context.userId}`;
async function outcome(day:string,pick:number):Promise<Outcome>{
 const f=daily(day);
 const d=await redis.hGetAll(key(day)+':counts');
 return {pick,answer:f.answer,closing:f.closing,distribution:f.options.map((_,n)=>Number(d[String(n)]??0))};
}
api.get('/case',async c=>{
 const day=dateKey(),file=daily(day);
 const previous=context.userId?decodeVerdict(await redis.get(player(day)),file.options.length):null;
 return c.json<Today>({day,file:publicCase(file),result:previous===null?null:await outcome(day,previous),postId:context.postId??null});
});
api.post('/verdict',async c=>{
 const day=dateKey(),file=daily(day);
 const body:unknown=await c.req.json().catch(()=>null);
 if(!body||typeof body!=='object'||!('day' in body)||body.day!==day||!('pick' in body)||typeof body.pick!=='number'||!Number.isInteger(body.pick)||body.pick<0||body.pick>=file.options.length)
  return c.json({error:'This case has changed, or the verdict is invalid.'},400);
 let pick=body.pick;
 if(!context.userId)return c.json<Outcome>({pick,answer:file.answer,closing:file.closing,distribution:null});
 const saved=await redis.set(player(day),String(pick),{nx:true});
 if(saved)await redis.hIncrBy(key(day)+':counts',String(pick),1);
 else { const first=decodeVerdict(await redis.get(player(day)),file.options.length);if(first===null)return c.json({error:'Could not save verdict. Try again.'},503);pick=first; }
 return c.json<Outcome>(await outcome(day,pick));
});
