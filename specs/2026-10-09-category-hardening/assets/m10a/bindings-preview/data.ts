import {bindingsFixture} from '@/test-fixtures/m10a/bindings';
export async function getAgentInspection(){const state=bindingsFixture();const q=new URLSearchParams(location.search);
state.agent.version=location.pathname.includes('/v2.0.0/')?'2.0.0':'1.0.0';state.agent.manifest.version=state.agent.version;
if(q.has('empty')){state.agent.bindings={};state.agent.manifest.bindings={};}
if(q.has('unknown')){state.agent.bindings={};state.agent.manifest.bindings={future_scope:'Retained source'};}
if(q.has('unsupported')){state.agent.manifest.standard={id:'agentpm',version:'9.0.0'};}
if(q.has('unavailable')){state.composition={status:'unavailable',reason:'Withheld'};state.loop={status:'unavailable',reason:'Withheld'};}
if(q.has('dense')){state.agent.bindings.phases=Object.fromEntries(Array.from({length:20},(_,i)=>['phase-'+i,{tools:['@fixture/'+('long-name-'.repeat(12))],memory:[{package:'@fixture/memory',operations:['operation_'.repeat(15)]}]}]));state.agent.bindings.consumer_context.file='context/'.repeat(30)+'notes.md';state.agent.manifest.bindings=state.agent.bindings;}
return state;}
export const getAgentVersions=()=>({versions:[{package_version_id:101,version:'1.0.0'},{package_version_id:102,version:'2.0.0'}]});
