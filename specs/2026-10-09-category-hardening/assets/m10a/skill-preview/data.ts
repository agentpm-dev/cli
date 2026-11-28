import { skillFixture, skillHealthFixture } from '@/test-fixtures/m10a/skill';
export function getSkill(){
 const skill=skillFixture();if(location.pathname.includes('/v2.0.0/')){skill.version='2.0.0';skill.manifest.version='2.0.0';}
 if(location.search.includes('legacy'))delete skill.manifest.standard;
 if(location.search.includes('unsupported'))skill.manifest.standard={id:'agentpm',version:'9.0.0'};
 if(location.search.includes('empty')){skill.manifest.tools=[];skill.manifest.skill={entrypoint:'SKILL.md'};}
 if(location.search.includes('dense'))skill.manifest.skill.references=Array.from({length:18},(_,index)=>'references/'+('long-reference-'.repeat(7))+index+'.md');
 return skill;
}
export async function getPackageHealth(){const skill=getSkill();const health=skillHealthFixture();health.version=skill.version;if(location.search.includes('private') || location.search.includes('empty'))return undefined;if(location.search.includes('legacy'))health.signals=health.signals.filter(s=>!s.signal_key.startsWith('apds_'));return health;}
export async function getSkillInspection(){return {skill:getSkill(),health:await getPackageHealth()};}
export const getSkillVersions=()=>({versions:[{package_version_id:31,version:'1.0.0'},{package_version_id:32,version:'2.0.0'}]});
export const getSkillManual=()=>({entrypoint_path:'SKILL.md',entrypoint_content:'# Triage instructions\n\nSynthetic manual, controlled by the author.\n\n## Checklist\n\n- Gather evidence.\n- Review the issue.'});
export const getSkillReadme=()=>({readme_path:'README.md',readme_markdown:'# Skill documentation\n\nA separate synthetic README.\n\n## Usage\n\nInstall and bind this Skill in your Agent.'});

export const getSkillSecurity=()=>({tool_version_id:31,sha_256:'a'.repeat(64),author_signatures:[],registry_attested:false});
