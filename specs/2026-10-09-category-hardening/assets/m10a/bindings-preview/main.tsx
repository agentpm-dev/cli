import Commands from './commands';import React from 'react';import{createRoot}from'react-dom/client';
import Layout from '@/app/agents/[agentId]/[version]/layout';
import Bindings from '@/app/agents/[agentId]/[version]/bindings/page';
import Overview from '@/app/agents/[agentId]/[version]/overview/page';
import '@/styles/globals.css';import HeaderFrame from '@/components/HeaderFrame';
const params=Promise.resolve({agentId:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',version:location.pathname.includes('/v2.0.0/')?'v2.0.0':'v1.0.0'});
const children=await(location.pathname.endsWith('/overview')?Overview:Bindings)({params});
const page=location.pathname==='/command-check'?<Commands/>:await Layout({params,children});
createRoot(document.getElementById('root')!).render(<><HeaderFrame account={<span>Preview</span>}/><main className="mx-auto max-w-7xl px-4">{page}</main></>);
