import {topics, defaultTopic, nouneArt} from "./model.js?v=3.2";
import {conversations, getScenario, transcript, formatTranscript, scenarioCount, continuationCount, getDiscernmentTarget} from "./conversations.js?v=3.2";
import {Nounix, VERSION, commandList} from "./nounix.js?v=3.2";
const $=id=>document.getElementById(id);
const screen=$("screen"), input=$("command"), form=$("command-form"), hint=$("command-hint");
const themeNames=["green","amber","violet"], os=new Nounix();
let view="menu", theme=0, selections=0, selected=null, scenarioIndex=0, branchIndex=0;
let shellEntries=[], historyPosition=0, historyDraft="";
const started=performance.now();
function make(tag,cls,text){
 const el=document.createElement(tag);
 if(cls) el.className=cls;
 if(text!==undefined)el.textContent=text;
 return el;
}
function button(label,cls,fn){const b=make("button",cls,label);b.type="button";b.addEventListener("click",fn);return b;}
function syncPrompt(){
 $("window-prompt").textContent=os.prompt;
 $("shell-prompt").textContent=os.root?"#":"❯";
 if(view==="shell"){
   $("command-label").textContent="Command";
   $("default-label").textContent=os.prompt;
   input.placeholder="help";
   hint.textContent="Try ls, neofetch, brew search, sudo -s or menu.";
 }else{
   $("command-label").textContent="Your selection";
   $("default-label").textContent=view==="menu"?"[default: 69]":"[default: menu]";
   input.placeholder=view==="menu"?"69":"menu";
   hint.textContent=view==="menu"?"Tap a topic or type its number.":"Type menu to return, or enter another topic.";
 }
}
function setView(v){view=v;input.value="";syncPrompt();}
function scrollScreen(){
 if(window.scrollY>12)window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}
function showMenu(){
 setView("menu");screen.replaceChildren($("menu-template").content.cloneNode(true));
 const menu=$("topic-menu");
 topics.forEach(t=>{
   const b=button("", "topic"+(t.id==="69"?" recommended":""),()=>showTopic(t.id));
   b.append(make("span","number","["+t.id+"]"),make("span","topic-title",t.name));
   if(t.id==="69"){b.append(make("span","mark","RECOMMENDED · DEFAULT"));b.setAttribute("aria-label","69 Noune, recommended, default");}
   menu.append(b);
 });
 $("utility").append(button("[42] Surprise me","",()=>showTopic(randomTopic())),button("[88] Discernment Protocol","discernment-button",showDiscernment),button("[99] Diagnostics","",showDiagnostics),button("[~] Nounix Terminal","",showShell),button("[?] Help","",showHelp));
 scrollScreen();
}
function startResult(id,title,{terminal=true}={}){
 setView("result");screen.replaceChildren();
 const section=make("section","result");
 const head=make("div","result-head"), nav=make("div","result-nav");
 if(terminal)nav.append(button("TERMINAL","secondary",showShell));
 nav.append(button("MENU","secondary",showMenu));
 head.append(make("span","",id),nav);
 section.append(head,make("h2","",title));screen.append(section);
 return section;
}
function logs(lines){
 const box=make("div","log");
 lines.forEach(([status,msg])=>{const l=make("div","log-line");l.append(make("span",status==="OK"?"ok":"warn","["+status+"]"),make("span","",msg));box.append(l);});
 return box;
}
async function copyText(text,note){
 try {
   if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);}
   else {const field=make("textarea","",text);field.value=text;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();field.setSelectionRange(0,text.length);let copied=false;try{copied=document.execCommand("copy")}finally{field.remove();}if(!copied)throw Error("copy failed");}
   note.textContent="Copied. Ready to send.";
 }catch{
   const field=make("textarea","",text);field.value=text;field.readOnly=true;field.setAttribute("aria-label","Copy this reply manually");field.style.width="100%";field.style.minHeight="76px";note.replaceChildren(make("span","","Copy this reply manually:"),field);field.focus();field.select();
 }
}
function drawNoune(sec){
 const stage=make("div","noune-stage");
 stage.setAttribute("aria-label","Animated abstract Unicode noune illustration");
 const art=make("pre","noune-art");art.setAttribute("aria-hidden","true");
 nouneArt.split("\n").forEach((line,i)=>{const l=make("span","",line);l.style.setProperty("--i",String(i));art.append(l);});
 stage.append(art,make("div","noune-heading","NOUNE PROTOCOL ACTIVE"),make("div","noune-sub","The objectively recommended decision."));
 sec.append(stage);
}
function showTopic(id,{initialScenario=0,initialBranch=0}={}){
 const t=topics.find(item=>item.id===id);if(!t)return;
 selected=t;scenarioIndex=initialScenario;branchIndex=initialBranch;selections++;
 const sec=startResult("["+id+"] MODULE LOADED",t.name);
 sec.append(logs([["OK","Topic selected: "+t.name],["OK",(conversations[id]||[]).length+" conversation templates ready"],["OK",id==="69"?"Intellectual resources successfully redirected.":"Conversation module initialized."]]));
 if(id==="69")drawNoune(sec);
 const tagBox=make("div","chips");tagBox.setAttribute("aria-label","Conversation subtopics");
 const container=make("div","conversation-container");
 const actionBar=make("div","actions"),note=make("div","status-note");note.setAttribute("role","status");
 const tags=t.tags.map((tag,index)=>{
   const b=button(tag,"chip",()=>{scenarioIndex=index;branchIndex=0;renderScenario();});
   b.setAttribute("aria-pressed","false");tagBox.append(b);return b;
 });
 function renderScenario(){
   if(selected!==t||!container.isConnected)return;
   const s=getScenario(t.id,scenarioIndex);
   tags.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===scenarioIndex)));
   note.textContent="";
   if(!s){container.replaceChildren(make("p","","No conversation templates available."));return;}
   const heading=make("div","conversation-head");
   const headingText=make("div","");headingText.append(make("div","starter-label","CONVERSATION TEMPLATE"),make("h3","",s.title));
   heading.append(headingText,make("span","template-count",String(scenarioIndex+1).padStart(2,"0")+" / "+String(tags.length).padStart(2,"0")));
   const explanation=make("p","template-description","Fictional dialogue · Français québécois. Choose an alternate continuation or copy any part.");
   const core=make("ol","dialogue");core.setAttribute("aria-label","Opening exchange");
   const dialogue=make("ol","dialogue");dialogue.setAttribute("aria-label","Selected continuation");
   function renderTurns(){
     core.replaceChildren();dialogue.replaceChildren();
     transcript(s,branchIndex).forEach(({speaker,text},i)=>{
       const li=make("li","turn "+(speaker==="Raph"?"turn-raph":"turn-you"));
       const bubble=make("div","turn-bubble");
       const row=make("div","turn-header");row.append(make("span","turn-speaker",speaker),button("COPY","turn-copy",()=>copyText(text,note)));
       bubble.append(row,make("p","",text));li.append(bubble);
       (i<s.turns.length?core:dialogue).append(li);
     });
   }
   const choices=make("div","branch-options");choices.setAttribute("aria-label","Possible continuations");
   choices.append(make("div","starter-label","CHOOSE A CONTINUATION"));
   const choiceGrid=make("div","branch-buttons");
   s.branches.forEach(([label],i)=>{
     const b=button(label,"chip"+(label==="Raphanoune logic"?" discernment-choice":""),()=>{branchIndex=i;[...choiceGrid.children].forEach((el,j)=>el.setAttribute("aria-pressed",String(j===i)));renderTurns();note.textContent="";});
     b.setAttribute("aria-pressed",String(i===branchIndex));choiceGrid.append(b);
   });choices.append(choiceGrid);
   container.replaceChildren(heading,explanation,core,choices,dialogue);
   renderTurns();
 }
 actionBar.append(
   button("Copy conversation","primary",()=>copyText(formatTranscript(getScenario(t.id,scenarioIndex),branchIndex),note)),
   button("Copy opener","secondary",()=>copyText(getScenario(t.id,scenarioIndex).turns[0],note)),
   button("Next template","secondary",()=>{scenarioIndex=(scenarioIndex+1)%tags.length;branchIndex=0;renderScenario();}),
   button("Copy my selection","secondary",()=>copyText("["+id+"] "+t.name+" · "+getScenario(t.id,scenarioIndex).tag+" :)",note))
 );
 sec.append(tagBox,container,actionBar,note);renderScenario();scrollScreen();
}
function showDiagnostics(){
 const sec=startResult("[99] SELF TEST","System diagnostics");
 sec.append(logs([["OK","All "+topics.length+" conversation modules registered"],["OK",scenarioCount+" templates · "+continuationCount+" dialogue continuations"],["OK","Default topic: "+defaultTopic+" / Noune"],["OK","Nounix virtual filesystem available"],["OK","Nounbrew package index loaded"],["OK","Root simulation: "+(os.root?"active":"inactive")],["OK","Unicode rendering enabled"],["OK","Session time: "+Math.floor((performance.now()-started)/1000)+"s"],["OK","Topics selected this session: "+selections],["OK","No conversation uploads by this application"],["OK","Nounal protocols operational"]]));
 sec.append(button("Run diagnostics again","primary",showDiagnostics));scrollScreen();
}
function showHelp(){
 const sec=startResult("[?] COMMAND INDEX","Available commands");
 const list=make("ul","help-list");
 for(const [cmd,desc] of commandList){
   const li=make("li");li.append(make("code","",cmd),document.createTextNode(" — "+desc));list.append(li);
 }
 sec.append(list,button("Open Nounix Terminal","primary",showShell));scrollScreen();
}
function showAbout(){
 const sec=startResult("[VERSION]","RAPHANOUNE CLI v"+VERSION);
 sec.append(make("p","","An unnecessarily engineered solution to choosing a topic of conversation."),logs([["OK",topics.length+" available topics"],["OK",scenarioCount+" fictional conversation templates"],["OK","Nounix 6.9.0-nounal virtual kernel"],["OK","Recommended default preserved"],["OK","Runs entirely in your browser"]]));
 scrollScreen();
}
function changeTheme(){
 theme=(theme+1)%themeNames.length;
 document.body.dataset.theme=themeNames[theme];
 $("theme").textContent="THEME: "+themeNames[theme].toUpperCase();
}
function randomTopic(){return topics[Math.floor(Math.random()*topics.length)].id;}
function showDiscernment(){
 const target=getDiscernmentTarget();
 if(target)showTopic(target.id,{initialScenario:target.scenarioIndex,initialBranch:target.branchIndex});
}
function renderFetch(data){
 const panel=make("div","fetch-panel");
 const art=make("pre","fetch-art","    ╭────────╮\n   ╱  NOUNIX  ╲\n  │      69    │\n  │   ╭───╮    │\n  │   ╰───╯    │\n   ╲          ╱\n    ╰────────╯");
 art.setAttribute("aria-hidden","true");
 const specs=make("dl","fetch-specs");
 specs.append(make("dt","fetch-user",data.user+"@nounix"),make("dd","",""));
 for(const [key,value] of Object.entries(data)){
   if(key==="user")continue;
   specs.append(make("dt","",key[0].toUpperCase()+key.slice(1)),make("dd","",String(value)));
 }
 panel.append(art,specs);return panel;
}
function showShell(){
 setView("shell");screen.replaceChildren();
 const sec=make("section","result shell-result");
 const head=make("div","result-head");head.append(make("span","","[NOUNIX 6.9.0]"),button("MENU","secondary",showMenu));sec.append(head,make("h2","","Nounix Terminal"));
 sec.append(make("p","shell-notice","Virtual operating system. Commands modify only this fictional session, never your actual device."));
 const quick=make("div","shell-quick");
 for(const cmd of ["ls","neofetch","brew search","sudo -s","changelog","help"]){
   quick.append(button(cmd,"chip",()=>runCommand(cmd)));
 }
 sec.append(quick);
 const out=make("div","shell-output");out.id="shell-output";out.setAttribute("role","log");out.setAttribute("aria-label","Virtual terminal output");
 sec.append(out);screen.append(sec);renderShellOutput();
}
function renderShellOutput(){
 const out=$("shell-output");if(!out)return;
 out.replaceChildren();
 if(!shellEntries.length){
   const welcome=make("p","shell-welcome","Welcome to Nounix. Type help to list commands.");out.append(welcome);
 }
 for(const entry of shellEntries){
   const block=make("div","shell-entry");
   const cmd=make("div","shell-command");cmd.append(make("span","shell-user",entry.prompt+" "),make("span","",entry.command));block.append(cmd);
   if(entry.data)block.append(renderFetch(entry.data));
   if(entry.lines.length){const pre=make("pre",entry.code?"shell-text shell-error":"shell-text",entry.lines.join("\n"));block.append(pre);}
   if(entry.code)block.append(make("span","exit-code","EXIT "+entry.code));
   out.append(block);
 }
 out.scrollTop=out.scrollHeight;
}
function runCommand(raw){
 const command=String(raw).trim(),startedInShell=view==="shell";
 if(!command){
   if(view==="menu")showTopic(defaultTopic);
   else if(view!=="shell")showMenu();
   return;
 }
 if(["shell","terminal","~","nounix"].includes(command.toLowerCase())){showShell();return;}
 if(!startedInShell&&["help","?"].includes(command.toLowerCase())){showHelp();return;}
 const prompt=os.prompt,result=os.execute(command);
 historyPosition=os.history.length;historyDraft="";
 const {action}=result;
 if(action==="topic"){showTopic(result.id);return;}
 if(action==="menu"){showMenu();return;}
 if(action==="random"){showTopic(randomTopic());return;}
 if(action==="discernment"){showDiscernment();return;}
 if(action==="origin"){const index=conversations["06"].findIndex(s=>s.tag==="The Origin Story");if(index>=0)showTopic("06",{initialScenario:index});return;}
 if(action==="diagnostics"){showDiagnostics();return;}
 if(action==="about"){showAbout();return;}
 if(action==="theme"){changeTheme();input.value="";syncPrompt();return;}
 if(action==="clear"){shellEntries=[];showShell();return;}
 shellEntries.push({prompt,command,code:result.code,lines:result.lines,data:result.data});
 if(shellEntries.length>35)shellEntries.shift();
 if(!startedInShell)showShell();else{input.value="";syncPrompt();renderShellOutput();}
}
form.addEventListener("submit",e=>{
 e.preventDefault();runCommand(input.value);
 if(view!=="shell")input.blur();
});
input.addEventListener("keydown",e=>{
 if(view!=="shell"||!["ArrowUp","ArrowDown"].includes(e.key))return;
 e.preventDefault();
 if(e.key==="ArrowUp"){
   if(historyPosition===os.history.length)historyDraft=input.value;
   historyPosition=Math.max(0,historyPosition-1);
 }else historyPosition=Math.min(os.history.length,historyPosition+1);
 input.value=historyPosition===os.history.length?historyDraft:os.history[historyPosition]??"";
 input.setSelectionRange(input.value.length,input.value.length);
});
$("help").addEventListener("click",showHelp);
$("theme").addEventListener("click",changeTheme);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){showMenu();input.blur();}});
showMenu();
