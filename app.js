import {topics, defaultTopic, interpret, nouneArt} from "./model.js";
const $=id=>document.getElementById(id);
const screen=$("screen"), input=$("command"), form=$("command-form"), hint=$("command-hint");
const themeNames=["green","amber","violet"];
let view="menu", theme=0, selections=0, selected=null, selectedTag="", starterIndex=0;
const started=performance.now();
function make(tag,cls,text){
 const el=document.createElement(tag);
 if(cls) el.className=cls;
 if(text!==undefined) el.textContent=text;
 return el;
}
function button(label,cls,fn){const b=make("button",cls,label);b.type="button";b.addEventListener("click",fn);return b}
function setView(v){
 view=v;input.value="";input.placeholder=v==="menu"?"69":"menu";
 $("default-label").textContent=v==="menu"?"[default: 69]":"[default: menu]";
 hint.textContent=v==="menu"?"Tap a topic or type its number.":"Type menu to return, or enter another topic.";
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
 $("utility").append(button("[42] Surprise me","",()=>dispatch({kind:"random"})),button("[99] Diagnostics","",showDiagnostics),button("[?] Help","",showHelp));
}
function startResult(id,title){
 setView("result");screen.replaceChildren();
 const section=make("section","result");
 const head=make("div","result-head");head.append(make("span","",id),button("MENU","secondary",showMenu));
 section.append(head,make("h2","",title));
 screen.append(section);
 return section;
}
function logs(lines){
 const box=make("div","log");
 lines.forEach(([status,msg])=>{const l=make("div","log-line");l.append(make("span",status==="OK"?"ok":"warn","["+status+"]"),make("span","",msg));box.append(l)});
 return box;
}
function scrollScreen(){if(window.scrollY>12)window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});}
async function copyText(text,note){
 try {
   if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(text);}
   else {const field=make("textarea","",text);field.value=text;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();field.setSelectionRange(0,text.length);let copied=false;try{copied=document.execCommand("copy")}finally{field.remove()}if(!copied)throw Error("copy failed");}
   note.textContent="Copied. Ready to send.";
 } catch {
   const field=make("textarea","",text);field.value=text;field.readOnly=true;field.setAttribute("aria-label","Copy this reply manually");field.style.width="100%";field.style.minHeight="76px";note.replaceChildren(make("span","","Copy this reply manually:"),field);field.select();
 }
}
function showTopic(id){
 const t=topics.find(item=>item.id===id);if(!t)return;
 selected=t;selectedTag="";starterIndex=0;selections++;
 const sec=startResult("["+id+"] MODULE LOADED",t.name);
 sec.append(logs([["OK","Topic selected: "+t.name],["OK","Conversation module initialized"],["OK",id==="69"?"Intellectual resources successfully redirected.":"Conversation presets ready."]]));
 if(id==="69"){
   const stage=make("div","noune-stage");
   stage.setAttribute("aria-label","Animated abstract Unicode noune illustration");
   const art=make("pre","noune-art");art.setAttribute("aria-hidden","true");
   nouneArt.split("\n").forEach((line,i)=>{let l=make("span","",line);l.style.setProperty("--i",String(i));art.append(l)});
   stage.append(art,make("div","noune-heading","NOUNE PROTOCOL ACTIVE"),make("div","noune-sub","The objectively recommended decision."));
   sec.append(stage);
 }
 const tagBox=make("div","chips");
 const starter=make("div","starter");
 starter.append(make("div","starter-label","CONVERSATION STARTER"));
 const sentence=make("p","",t.starters[0]);
 starter.append(sentence);
 t.tags.forEach(tag=>{
   const b=button(tag,"chip",()=>{
     selectedTag=tag;
     for(const chip of tagBox.children)chip.setAttribute("aria-pressed",String(chip===b));
     sentence.textContent=id==="69"?(tag==="Noune"?"Noune.":"Let's discuss "+tag.toLowerCase()+"."):"Let's talk about "+tag.toLowerCase()+".";
   });
   b.setAttribute("aria-pressed","false");tagBox.append(b);
 });
 sec.append(tagBox,starter);
 const actions=make("div","actions"),note=make("div","status-note");
 note.setAttribute("role","status");
 actions.append(button("Copy my selection","primary",()=>copyText("["+id+"] "+t.name+(selectedTag?" · "+selectedTag:"")+" :)",note)),button("Next prompt","secondary",()=>{
   starterIndex=(starterIndex+1)%t.starters.length;sentence.textContent=t.starters[starterIndex];note.textContent="";
 }));
 sec.append(actions,note);scrollScreen();
}
function showDiagnostics(){
 const sec=startResult("[99] SELF TEST","System diagnostics");
 sec.append(logs([["OK","All "+topics.length+" conversation modules registered"],["OK","Default topic: "+defaultTopic+" / Noune"],["OK","Unicode rendering enabled"],["OK","Session time: "+Math.floor((performance.now()-started)/1000)+"s"],["OK","Topics selected this session: "+selections],["OK","No analytics, tracking or conversation uploads"],["OK","Nounal protocols operational"]]));
 sec.append(button("Run diagnostics again","primary",showDiagnostics));scrollScreen();
}
function showHelp(){
 const sec=startResult("[?] COMMAND INDEX","Available commands");
 const list=make("ul","help-list");
 for(const [cmd,desc] of [["01–10","Load a conversation module"],["69 / noune","Execute the recommended protocol"],["42 / random","Select a surprise topic"],["99 / status","Run diagnostics"],["menu","Return to the main menu"],["theme","Cycle terminal colors"],["sudo noune","Elevated nounal privileges (fictional)"],["about","Show version information"]]){
   let li=make("li");li.append(make("code","",cmd),document.createTextNode(" — "+desc));list.append(li);
 }
 sec.append(list);scrollScreen();
}
function showAbout(){
 const sec=startResult("[VERSION]","RAPHANOUNE CLI v2.6");
 sec.append(make("p","","An unnecessarily engineered solution to choosing a topic of conversation."),logs([["OK","11 available topics"],["OK","Recommended default preserved"],["OK","Runs entirely in your browser"]]));
 scrollScreen();
}
function changeTheme(){
 theme=(theme+1)%themeNames.length;
 document.body.dataset.theme=themeNames[theme];
 $("theme").textContent="THEME: "+themeNames[theme].toUpperCase();
}
function dispatch(cmd){
 if(cmd.kind==="topic")showTopic(cmd.id);
 else if(cmd.kind==="menu")showMenu();
 else if(cmd.kind==="random")showTopic(topics[Math.floor(Math.random()*topics.length)].id);
 else if(cmd.kind==="help")showHelp();
 else if(cmd.kind==="theme")changeTheme();
 else if(cmd.kind==="diagnostics")showDiagnostics();
 else if(cmd.kind==="about")showAbout();
 else {hint.textContent="Unknown command. Enter 01–10, 69, 42, 99 or help.";input.focus();}
}
form.addEventListener("submit",e=>{e.preventDefault();const cmd=interpret(input.value,view);dispatch(cmd);if(cmd.kind!=="invalid")input.blur()});
$("help").addEventListener("click",showHelp);
$("theme").addEventListener("click",changeTheme);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){showMenu();input.blur()}});
showMenu();
