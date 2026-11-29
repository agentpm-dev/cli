import ComponentGetStarted from '@/components/packages/ComponentGetStarted';
import AgentGetStarted from '@/components/packages/AgentGetStarted';
import {bindingsFixture} from '@/test-fixtures/m10a/bindings';
import {toolFixture} from '@/test-fixtures/m10a/tool';
import {skillFixture} from '@/test-fixtures/m10a/skill';
import {knowledgeFixture} from '@/test-fixtures/m10a/knowledge';
import {memoryFixture} from '@/test-fixtures/m10a/memory';
import {profileFixture} from '@/test-fixtures/m10a/profile';
import {loopFixture} from '@/test-fixtures/m10a/loop';
import {templateFixture} from '@/test-fixtures/m10a/template';

export default function Commands(){
 const state=bindingsFixture();const name='@fixture/'+('long-package-name-'.repeat(10))+'command-check';state.agent.package_slug=name;
 const values={tool:toolFixture(),skill:skillFixture(),knowledge:knowledgeFixture(),memory:memoryFixture(),profile:profileFixture(),loop:loopFixture(),template:templateFixture()};
 return <><section data-command-kind="agent"><AgentGetStarted agent={state.agent} loop={state.loop}/></section>{Object.entries(values).map(([kind,value])=>{value.package_slug=name;return <section key={kind} data-command-kind={kind}><ComponentGetStarted kind={kind as any} value={value}/></section>})}</>;
}
