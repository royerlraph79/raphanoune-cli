import { topics } from "./model.js?v=3.3";
import { conversations, formatTranscript, scenarioCount, continuationCount } from "./conversations.js?v=3.3";
export const VERSION="3.3";
export const HOME="/home/raphanoune";
export const CHANGELOG=[
 "RAPHANOUNE CLI v3.3 — Incident Report Edition",
 "• Expanded Roast the code and added File an incident report under Software engineering.",
 "• "+scenarioCount+" templates, "+continuationCount+" continuations and 23 Raphanoune logic branches.",
 "",
 "v3.2 — The Origin Story",
 "• Added the fictional Instagram Incident conversation under Psychology.",
 "• 48 templates, 119 continuations and 23 Raphanoune logic branches.",
 "• New origin / lore command.",
 "",
 "v3.1 — Discernment Edition",
 "• Cybersecurity: Accidental Arsenal and three additional subtopics.",
 "• 47 conversation templates with 116 alternative continuations.",
 "• 22 Raphanoune logic branches; enter discernment or 88 to activate one.",
 "",
 "v3.0 — Nounix Edition",
 "• Interactive conversations, replay, copying, and topic-specific modules.",
 "• Nounix virtual filesystem, Nounbrew, a simulated root shell and neofetch.",
 "• Diagnostics and secret commands expanded; 69 remains the default.",
 "",
 "v2.6 — Original interactive topic menu, suggested replies, themes, and animated Unicode noune."
];
const packages={
 "nounix-core":{version:"3.3.0",description:"The fictional Nounix operating system.",core:true},
 "conversation-engine":{version:"3.3.0",description:"Prewritten interactive conversation templates.",core:true},
 "noune":{version:"6.9.0",description:"The official nounal protocol."},
 "neofetch":{version:"6.9.1",description:"An entirely fictional system information utility."},
 "maturity-patch":{version:"2.0.0",description:"Removes the perceived incompatibility between jokes and emotional maturity."},
 "nounal-health":{version:"1.3.0",description:"The Ministry of Nounal Health's official package."},
 "discernment":{version:"6.9.88",description:"Acquisition by enthusiasm; validation by evidence. Deliberately unnecessary package."},
 "overengineering":{version:"9.9.9",description:"Turns an Instagram reply into an infrastructure project."},
 "debugger":{version:"1.4.0",description:"Assists fictional bug investigation."},
 "caffeine":{version:"4.2.0",description:"An imaginary developer productivity dependency."},
 "supersaw":{version:"1.0.0",description:"A text-only wall-of-synths simulator. No audio output."}
};
const dirs=["/","/home",HOME,HOME+"/conversations","/etc","/usr","/usr/bin","/var","/var/log","/var/lib","/var/lib/nounbrew","/proc"];
const files={
 [HOME+"/README.txt"]:"Welcome to Nounix, the operating system nobody asked for.\nTry ls, cat README.txt, cd conversations, neofetch, brew search, or sudo -s.\nThis is a simulation running locally in your browser.",
 [HOME+"/manifesto.txt"]:"Being serious 24/7 is not a prerequisite for emotional maturity.\nThe ability to overengineer a joke is not a bug; it is a feature.\nRecommended conversational topic: 69.",
 [HOME+"/CHANGELOG.md"]:CHANGELOG.join("\n"),
 "/etc/nounix-release":"NAME=\"Nounix\"\nVERSION=\"3.3 (Discernment Edition)\"\nID=nounix\nPRETTY_NAME=\"Nounix 3.3 — entirely fictional\"",
 "/etc/motd":"Welcome to the Ministry of Nounal Health.\nNo actual device configuration can be modified here.",
 "/var/log/boot.log":"[ OK ] Virtual filesystem mounted\n[ OK ] Conversation modules initialized\n[ OK ] Nounal protocols operational\n[ OK ] Completely unnecessary infrastructure online",
 "/var/log/incident.log":"[INFO] An Instagram message was received.\n[INFO] A terminal interface was requested.\n[INFO] Scope increased.\n[OK] Problem successfully overengineered.",
 "/usr/bin/noune":"Executable simulation: run noune or enter 69.",
 "/usr/bin/nounbrew":"Executable simulation: brew help",
 "/usr/bin/neofetch":"Executable simulation: neofetch",
 "/proc/version":"Nounix kernel 6.9.0-nounal (virtual)\nNo access to the host operating system."
};
for(const t of topics){
 files[HOME+"/conversations/"+t.id+".txt"]=t.name+"\n"+(conversations[t.id]||[]).map(s=>"=== "+s.title+" ===\n"+formatTranscript(s)).join("\n\n");
}
const commandList=[
 ["menu","Return to the conversation menu"],["01–11, 69","Load a topic and its dialogue templates"],["topic <id>","Load a topic directly"],
 ["ls [path]","List virtual files and directories"],["cd [path]","Change directory"],["pwd","Print working directory"],["cat <file>","Print a virtual file"],
 ["tree [path]","Display a virtual directory tree"],["neofetch","Display the fictional OS and session"],["uname [-a]","Show kernel information"],["whoami","Display simulated user"],["id","Display simulated user ID"],
 ["brew search [name]","Find fictional packages"],["brew install <name>","Install a virtual package"],["brew list","List installed packages"],["brew info <name>","Show package information"],["brew uninstall <name>","Remove a fictional package"],["brew update / upgrade","Refresh or upgrade simulated packages"],
 ["sudo <command>","Simulate a privileged command"],["sudo -s","Enter simulated root mode"],["sudo -k / exit","Leave simulated root mode"],["update","Check the fictional Nounix version"],["changelog","Show release notes"],
 ["history","Show command history for this session"],["clear","Clear the shell display"],["echo <text>","Print text"],["man <command>","Show a short manual"],["fortune","Receive questionable nounal wisdom"],["reboot","Simulate restarting Nounix"],["help","Show this command index"],["42 / random","Random topic"],["88 / discernment","Activate an absurd Raphanoune logic branch"],["origin / lore","Read the entirely unnecessary terminal origin story"],["99 / diagnostics","Run diagnostics"]
];
export {commandList};
export function tokenize(raw){
 const parts=[];let token="",quote="",active=false,escaped=false;
 for(const ch of String(raw).trim()){
   if(escaped){token+=ch;active=true;escaped=false;continue;}
   if(ch==="\\" && quote!=="'"){escaped=true;active=true;continue;}
   if(quote){if(ch===quote)quote="";else token+=ch;continue;}
   if(ch==="'"||ch==='"'){quote=ch;active=true;continue;}
   if(/\s/.test(ch)){if(active){parts.push(token);token="";active=false;}continue;}
   token+=ch;active=true;
 }
 if(escaped||quote)throw new Error("Unterminated quote or escape");
 if(active)parts.push(token);
 return parts;
}
export function resolvePath(path,cwd=HOME){
 let p=String(path??"");if(p==="~")p=HOME;else if(p.startsWith("~/"))p=HOME+p.slice(1);
 if(!p.startsWith("/"))p=cwd+"/"+p;
 const out=[];
 for(const part of p.split("/")){if(!part||part===".")continue;if(part===".."){out.pop();continue;}out.push(part);}
 return "/"+out.join("/");
}
const ok=(...lines)=>({code:0,lines});
const err=(message,code=1)=>({code,lines:[message]});
const action=(name,extra={})=>({code:0,lines:[],action:name,...extra});
export class Nounix {
 constructor(){this.cwd=HOME;this.root=false;this.installed=new Map([["nounix-core",packages["nounix-core"].version],["conversation-engine",packages["conversation-engine"].version]]);this.history=[];this.started=Date.now();}
 get user(){return this.root?"root":"raphanoune";}
 get prompt(){return this.user+"@nounix "+(this.cwd===HOME?"~":this.cwd.startsWith(HOME+"/")?"~"+this.cwd.slice(HOME.length):this.cwd)+(this.root?" #":" %");}
 getFile(path){
   if(path==="/proc/uptime")return String(Math.max(0,Math.floor((Date.now()-this.started)/1000)))+" seconds";
   if(path==="/var/lib/nounbrew/installed.txt")return [...this.installed].map(([name,v])=>name+" "+v).join("\n");
   return Object.hasOwn(files,path)?files[path]:undefined;
 }
 names(){
   return [...dirs,...Object.keys(files),"/proc/uptime","/var/lib/nounbrew/installed.txt"];
 }
 isDir(path){return dirs.includes(path);}
 children(path){
   const prefix=path==="/"?"/":path+"/";
   return [...new Set(this.names().filter(n=>n!==path&&n.startsWith(prefix)).map(n=>n.slice(prefix.length).split("/")[0]))].sort((a,b)=>a.localeCompare(b));
 }
 tree(path,depth=0){
   const result=[];
   const visit=(p,prefix,d)=>{
     if(d>8)return;
     const children=this.children(p);
     children.forEach((c,i)=>{const last=i===children.length-1;const full=(p==="/"?"":p)+"/"+c;const dir=this.isDir(full);
       result.push(prefix+(last?"└── ":"├── ")+c+(dir?"/":""));if(dir)visit(full,prefix+(last?"    ":"│   "),d+1);});
   };
   visit(path,"",depth);return [path,...result];
 }
 execute(raw){
   const line=String(raw).trim();
   if(!line)return ok();
   if(line.length>4096)return err("nounix: command exceeds 4096 characters",2);
   this.history.push(line);if(this.history.length>100)this.history.shift();
   let words;
   try{words=tokenize(line);}catch(e){return err("nounix: "+e.message,2);}
   return this.run(words,{},0);
 }
 run(words,context={},depth=0){
   if(!words.length)return ok();if(depth>8)return err("nounix: excessive simulated command nesting",2);
   const [rawCmd,...args]=words,cmd=rawCmd.toLowerCase(),privileged=context.root||this.root;
   const user=privileged?"root":"raphanoune";
   const joined=args.join(" ");
   if(words.join(" ").toLowerCase()==="raphanoune logic")return action("discernment");
   const pathname=p=>resolvePath(p,this.cwd);
   const topic=topics.find(t=>t.id===cmd.padStart(2,"0")||t.name.toLowerCase()===words.join(" ").toLowerCase());
   if(topic)return action("topic",{id:topic.id});
   switch(cmd){
    case "menu":case "back":case "00":case "0":case "quit":return action("menu");
    case "exit":if(this.root){this.root=false;return ok("[OK] Simulated root session closed.");}return action("menu");
    case "topic":case "open":{const t=topics.find(x=>x.id===joined.padStart(2,"0")||x.name.toLowerCase()===joined.toLowerCase());return t?action("topic",{id:t.id}):err("topic: select 01–11 or 69");}
    case "noune":return action("topic",{id:"69"});
    case "42":case "random":case "surprise":return action("random");
    case "88":case "discernment":case "raphanoune":return action("discernment");
    case "origin":case "lore":return action("origin");
    case "99":case "diagnostics":case "status":return action("diagnostics");
    case "theme":return action("theme");
    case "about":case "version":return action("about");
    case "help":case "?":return ok(...commandList.map(([a,b])=>a+" — "+b));
    case "pwd":return ok(this.cwd);
    case "cd":{
      if(args.length>1)return err("cd: too many arguments",2);
      const p=pathname(args[0]??HOME);if(!this.isDir(p))return err("cd: "+(this.getFile(p)!==undefined?"not a directory: ":"no such directory: ")+p);
      this.cwd=p;return ok(this.cwd);
    }
    case "ls":{
      const targets=args.filter(a=>!/^-[alh]+$/.test(a));const long=args.some(a=>/^-.*l/.test(a));const path=pathname(targets[0]??".");
      if(targets.length>1)return err("ls: this simulation accepts one path",2);
      if(!this.isDir(path)){if(this.getFile(path)!==undefined)return ok(path.split("/").pop());return err("ls: cannot access '"+path+"': No such file or directory");}
      const children=this.children(path);return ok(...(children.length?children.map(n=>{const dir=this.isDir((path==="/"?"":path)+"/"+n);return (long?(dir?"dr-xr-xr-x  ":"-r--r--r--  "):"")+n+(dir?"/":"");}):["(empty)"]));
    }
    case "cat":{
      if(!args.length)return err("cat: specify at least one virtual file",2);
      const contents=[];
      for(const a of args){const p=pathname(a),f=this.getFile(p);if(f===undefined)return err("cat: "+p+": "+(this.isDir(p)?"Is a directory":"No such file or directory"));contents.push(f);}
      return ok(...contents.flatMap(x=>x.split("\n")));
    }
    case "tree":{const p=pathname(args[0]??".");return this.isDir(p)?ok(...this.tree(p)):err("tree: not a directory: "+p);}
    case "neofetch":case "fastfetch":return {code:0,lines:[],action:"neofetch",data:this.systemInfo(user)};
    case "uname":return ok(args.includes("-a")?"Nounix nounix 6.9.0-nounal #1 SIMULATED browser virtual":"Nounix");
    case "whoami":return ok(user);
    case "id":return ok(user==="root"?"uid=0(root) gid=0(root) — simulated":"uid=1000(raphanoune) gid=1000(nounal) — simulated");
    case "history":return ok(...this.history.map((l,i)=>String(i+1).padStart(3," ")+"  "+l));
    case "echo":return ok(joined);
    case "clear":return action("clear");
    case "changelog":return ok(...CHANGELOG);
    case "update":return ok("[OK] Checking bundled Nounix release metadata...","[OK] Installed: "+VERSION,"[OK] Available: "+VERSION,"No updates available in this simulation.");
    case "brew":case "nounbrew":return this.brew(args);
    case "sudo":{
     if(!args.length)return ok("Usage: sudo <command> | sudo -s | sudo -k","No actual permissions are modified.");
     if(args[0]==="-s"||args[0]==="-i"||args[0]==="su"){this.root=true;return ok("[OK] Simulated root shell activated.","Actual system permissions: unchanged.");}
     if(args[0]==="-k"){this.root=false;return ok("[OK] Simulated root privileges revoked.");}
     return this.run(args,{root:true},depth+1);
    }
    case "man":{
     const name=(args[0]||"").toLowerCase();if(!name)return err("man: specify a command",2);
     const matches=commandList.filter(([a])=>a.toLowerCase().startsWith(name)&&(a.length===name.length||a[name.length]===" "));
     return matches.length?ok("NOUNIX MANUAL — "+name.toUpperCase(),...matches.map(([a,b])=>a+" — "+b)):err("man: no manual entry for "+name);
    }
    case "fortune":return ok(["One does not simply reply to an Instagram message.","Every problem has a sufficiently unnecessary software solution.","Humour and emotional intelligence can coexist.","Noune is not a bug. Noune is a feature.","The best code is the code nobody asked for."][Math.floor(Math.random()*5)]);
    case "reboot":this.cwd=HOME;this.root=false;this.started=Date.now();return ok("[OK] Virtual kernel stopped.","[OK] Nounix 6.9.0-nounal booted.","[OK] Session packages retained. Root privileges reset.");
    case "date":return ok(new Date().toLocaleString());
    case "maturity":return ok("[OK] Emotional communication module operational.","[OK] Humour subsystem unaffected.","[OK] Noune-compatible.");
    case "clitoris":case "clitoris.exe":return ok("CLItoris — Command-Line Interface for Terminal Operations, Response Inference and Selection.","Alias registered. Feature request approved.");
    case "rm":return err("rm: Operation unnecessarily denied. The virtual filesystem is read-only.",13);
    case "shutdown":return ok("[OK] Simulation stopped. To reopen, enter menu.");
    case "ping":return ok("PING nounal.local (fictional)","64 nounal bytes: sequence=69 time=0.069 ms","No network requests were made.");
    default:return err("nounix: command not found: "+rawCmd+" — try help",127);
   }
 }
 brew(args){
   const [sub="help",...rest]=args;
   switch(sub.toLowerCase()){
    case "help":return ok("Nounbrew — fictional package manager","brew search [name]","brew install <name>","brew list","brew info <name>","brew uninstall <name>","brew update / upgrade");
    case "search":{const q=rest.join(" ").toLowerCase();const names=Object.keys(packages).filter(n=>n.includes(q)||packages[n].description.toLowerCase().includes(q));return names.length?ok(...names.map(n=>n+" — "+packages[n].description)):err("No imaginary packages match '"+q+"'");}
    case "list":return ok(...[...this.installed].map(([n,v])=>n+" "+v));
    case "info":{const p=rest[0],v=packages[p];return v&&Object.hasOwn(packages,p)?ok(p+" "+v.version,v.description,"Status: "+(this.installed.has(p)?"installed":"not installed")):err("No such package: "+(p??"(missing name)"));}
    case "install":{
     if(!rest.length)return err("brew install: specify a package",2);
     const output=[];let code=0;
     for(const p of rest){
       if(!Object.hasOwn(packages,p)){output.push("Error: No formula named '"+p+"'");code=1;continue;}
       if(this.installed.has(p)){output.push("Warning: "+p+" is already installed.");continue;}
       this.installed.set(p,packages[p].version);output.push("==> Installing "+p+" "+packages[p].version,"[OK] "+p+" installed in virtual memory. 🥰");
     }
     return {code,lines:output};
    }
    case "uninstall":case "remove":{
     if(!rest.length)return err("brew uninstall: specify a package",2);
     const output=[];let code=0;
     for(const p of rest){
       if(Object.hasOwn(packages,p)&&packages[p].core){output.push("Error: "+p+" is a protected fictional system package.");code=1;continue;}
       if(!this.installed.delete(p)){output.push("Error: "+p+" is not installed.");code=1;continue;}
       output.push("[OK] Removed "+p+".");
     }return {code,lines:output};
    }
    case "update":return ok("[OK] Bundled fictional package index refreshed.","No network requests performed.");
    case "upgrade":return ok("[OK] All virtual packages are up to date.");
    default:return err("brew: unknown subcommand: "+sub,2);
   }
 }
 systemInfo(user=this.user){
   return {user,os:"Nounix "+VERSION+" · Nounal Edition",kernel:"6.9.0-nounal (virtual)",host:"Web browser",shell:"raphanoune",packages:this.installed.size+" (Nounbrew)",cwd:this.cwd,uptime:Math.max(0,Math.floor((Date.now()-this.started)/1000))+"s",modules:topics.length+" topics · "+scenarioCount+" templates",architecture:"Browser JavaScript",privacy:"Local session only"};
 }
}
