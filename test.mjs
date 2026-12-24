import test from 'node:test';
import assert from 'node:assert/strict';
import {topics,defaultTopic,interpret,nouneArt} from './model.js';
import {conversations,getScenario,transcript,formatTranscript,scenarioCount,continuationCount,discernmentTargets,getDiscernmentTarget} from './conversations.js';
import {Nounix,HOME,tokenize,resolvePath} from './nounix.js';

test('legacy menu IDs, default and shortcuts are preserved',()=>{
 assert.equal(topics.length,12);assert.equal(defaultTopic,'69');
 assert.deepEqual(interpret(''),{kind:'topic',id:'69'});
 assert.deepEqual(interpret('sudo noune'),{kind:'topic',id:'69'});
 assert.ok(nouneArt.split('\n').length>10);
});
test('each subtopic has a complete scenario with divergent continuations',()=>{
 assert.equal(scenarioCount,48);assert.equal(continuationCount,120);
 for(const t of topics){
  const set=conversations[t.id];assert.equal(set.length,t.tags.length);assert.equal(new Set(set.map(s=>s.title)).size,set.length);
  set.forEach((s,i)=>{
   assert.equal(s.tag,t.tags[i]);assert.equal(getScenario(t.id,i),s);
   assert.equal(s.turns.length,5);assert.ok(s.branches.length===2||s.branches.length===3);
   for(const b of s.branches){assert.equal(b.length,5);assert.ok(b.every(x=>typeof x==='string'&&x.trim().length>0));}
   const a=transcript(s,0),b=transcript(s,1);
   assert.equal(a.length,9);assert.deepEqual(a.slice(0,5),b.slice(0,5));assert.notDeepEqual(a.slice(5),b.slice(5));
   a.forEach((m,j)=>assert.equal(m.speaker,j%2?'You':'Raph'));
   assert.equal(formatTranscript(s,0).split('\n\n').length,9);
  });
 }
});
test('virtual paths normalize, never escape virtual root',()=>{
 assert.equal(resolvePath('../../../../etc',HOME),'/etc');
 assert.equal(resolvePath('~/conversations'),HOME+'/conversations');
 assert.equal(resolvePath('/foo//../etc/./'),'/etc');
 assert.deepEqual(tokenize('cat "hello world"'),['cat','hello world']);
 assert.throws(()=>tokenize("cat 'oops"));
});
test('filesystem browsing and virtual evidence',()=>{
 const os=new Nounix();
 assert.equal(os.execute('pwd').lines[0],HOME);
 assert.ok(os.execute('ls').lines.includes('conversations/'));
 assert.equal(os.execute('cd conversations').code,0);
 assert.equal(os.cwd,HOME+'/conversations');
 assert.ok(os.execute('cat 01.txt').lines.some(x=>x.includes('A bug with a plot twist')));
 assert.equal(os.execute('cd 01.txt').code,1);
 assert.equal(os.execute('cd /').code,0);
 assert.equal(os.execute('cd ..').lines[0],'/');
 assert.ok(os.execute('cat /etc/nounix-release').lines.some(x=>x.includes('Nounix')));
 assert.equal(os.execute('cat /etc/shadow').code,1);
 assert.equal(os.execute('rm /etc/nounix-release').code,13);
 assert.ok(os.execute('tree /home').lines.some(x=>x.includes('69.txt')));
});
test('package operations are stateful and deterministic',()=>{
 const os=new Nounix();
 assert.equal(os.installed.size,2);
 assert.equal(os.execute('brew install noune').code,0);
 assert.equal(os.installed.get('noune'),'6.9.0');
 assert.equal(os.execute('brew install noune').code,0);
 assert.equal(os.installed.size,3);
 assert.ok(os.execute('brew list').lines.includes('noune 6.9.0'));
 assert.equal(os.execute('brew install nonexistent').code,1);
 assert.equal(os.execute('brew uninstall nounix-core').code,1);
 assert.equal(os.execute('brew uninstall noune').code,0);
 assert.equal(os.installed.size,2);
 assert.equal(os.execute('brew info __proto__').code,1);
 assert.equal(os.execute('brew install __proto__').code,1);
 assert.equal(os.execute('brew upgrade').code,0);
});
test('temporary and persistent simulated root, aliases, history and reboot',()=>{
 const os=new Nounix();
 assert.equal(os.execute('whoami').lines[0],'raphanoune');
 assert.equal(os.execute('sudo whoami').lines[0],'root');assert.equal(os.root,false);
 assert.equal(os.execute('sudo -s').code,0);assert.equal(os.root,true);
 assert.match(os.prompt,/#$/);assert.equal(os.execute('whoami').lines[0],'root');
 assert.equal(os.execute('exit').code,0);assert.equal(os.root,false);
 assert.equal(os.execute('exit').action,'menu');
 assert.equal(os.execute('sudo noune').id,'69');
 assert.equal(os.execute('topic 1').id,'01');
 assert.equal(os.execute('pharmacology').id,'03');
 assert.equal(os.execute('random').action,'random');
 assert.equal(os.execute('neofetch').data.modules,'12 topics · 48 templates');
 assert.equal(os.execute('wtf').code,127);
 assert.ok(os.execute('history').lines.some(x=>x.includes('wtf')));
 assert.equal(os.execute('brew install noune').code,0);
 os.execute('cd /etc');os.execute('sudo -s');os.execute('reboot');
 assert.equal(os.cwd,HOME);assert.equal(os.root,false);assert.equal(os.installed.has('noune'),true);
 assert.ok(os.execute('clitoris').lines.some(x=>x.includes('CLItoris')));
});
test('input guards',()=>{
 const os=new Nounix();assert.equal(os.execute("echo 'bad").code,2);assert.equal(os.execute('x'.repeat(4097)).code,2);
 assert.equal(os.execute('sudo '.repeat(12)+'whoami').code,2);
 assert.equal(os.execute('cd /notreal').code,1);
});

test('cybersecurity module and cross-topic discernment protocol',()=>{
 assert.equal(topics.find(t=>t.id==='11').name,'Cybersecurity');
 assert.equal(getScenario('11').tag,'Accidental Arsenal');
 assert.match(formatTranscript(getScenario('11'),1),/275/);
 assert.match(formatTranscript(getScenario('11'),1),/69/);
 assert.equal(discernmentTargets.length,23);
 assert.equal(new Set(discernmentTargets.map(t=>t.id)).size,11);
 for(const {id,scenarioIndex,branchIndex} of discernmentTargets){
  const s=getScenario(id,scenarioIndex);
  assert.equal(s.branches[branchIndex][0],'Raphanoune logic');
  assert.equal(transcript(s,branchIndex).length,9);
 }
 const os=new Nounix();
 assert.equal(os.execute('88').action,'discernment');
 assert.equal(os.execute('discernment').action,'discernment');
 assert.equal(os.execute('raphanoune logic').action,'discernment');
 assert.equal(os.execute('11').id,'11');
 assert.equal(os.execute('brew install discernment').code,0);
 assert.ok(os.installed.has('discernment'));
 assert.equal(getDiscernmentTarget(()=>0),discernmentTargets[0]);
 assert.equal(getDiscernmentTarget(()=>0.999999),discernmentTargets.at(-1));
});

test('origin lore is reachable and preserves the unnamed punchline',()=>{
 const os=new Nounix();assert.equal(os.execute('origin').action,'origin');assert.equal(os.execute('lore').action,'origin');
 const i=conversations['06'].findIndex(s=>s.tag==='The Origin Story');
 assert.ok(i>=0);
 const origin=getScenario('06',i);
 assert.equal(origin.title,'The Instagram Incident');
 assert.match(formatTranscript(origin,1),/assez mature pour faire un terminal calissement inutile/);
 assert.equal(origin.branches.length,3);
});

test('developer incident-report and patch workflows retain the punchline',()=>{
 const programming=getScenario('01',0);
 const software=getScenario('01',3);
 assert.equal(software.tag,'Software engineering');
 assert.equal(software.branches.length,3);
 const branch=software.branches.findIndex(b=>b[0]==='File an incident report');
 assert.ok(branch>=0);
 const report=formatTranscript(software,branch);
 for(const detail of ["rapport d'incident",'étapes de reproduction','résultats attendus et observés','logs','analyse de la cause','correctif','tests','documentation technique','fuck you poli',"Anyway j'ai patch votre marde 🥰"]){
  assert.ok(report.includes(detail),detail);
 }
 const roast=formatTranscript(programming,1);
 assert.match(roast,/2022/);
 assert.match(roast,/rapport d'incident/);
 assert.match(roast,/Anyway j'ai patch votre marde/);
});
