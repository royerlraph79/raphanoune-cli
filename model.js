export const topics = [
 {id:"01", name:"Computer Science", tags:["Programming","iOS & macOS","Automation","Software engineering"], starters:["Want to hear why I patch software bugs instead of waiting for the next update?","Which is more interesting: writing code or figuring out why somebody else's code broke?","Do you want the short version or the completely unnecessary technical report?"]},
 {id:"02", name:"Reverse Engineering", tags:["Mach-O","Decompilation","Binary analysis","IDA Recovery Suite"], starters:["Imagine reading a program without having its original source code. Where would you start?","Want to hear about comparing functions across application versions?","How far would you go to diagnose one absurdly specific bug?"]},
 {id:"03", name:"Pharmacology", tags:["Pharmacokinetics","Pharmacodynamics","Receptors","Bioequivalence"], starters:["Want to talk about the difference between what the body does to a drug and what a drug does to the body?","What makes two formulations of a medication interesting to compare?","Receptors, transporters or metabolism: choose your adventure."]},
 {id:"04", name:"Anatomy & Physiology", tags:["Neuroanatomy","Endocrinology","Homeostasis","Pain pathways"], starters:["Which organ system would you actually like to understand better?","Want to talk about how the nervous system processes information?","Choose a body system. I promise that the explanation may be unnecessarily elaborate."]},
 {id:"05", name:"Nursing & Healthcare", tags:["Clinical reasoning","Geriatrics","Pediatrics","Patient safety"], starters:["What's the difference between completing a task and genuinely caring for a patient?","Want to talk about why clinical judgment matters?","Which part of healthcare deserves more attention?"]},
 {id:"06", name:"Psychology", tags:["Emotional intelligence","Cognition","Attachment","Communication","The Origin Story"], starters:["What makes somebody feel genuinely understood?","Want to discuss why emotional maturity and being serious all the time are not the same thing?","What's more important in a relationship: clarity, consistency or reciprocity?"]},
 {id:"07", name:"Law & Ethics", tags:["Privacy","Consumer protection","Civil law","Justice"], starters:["What should a fair decision-making process look like?","Should a platform have to explain exactly why it made an adverse decision?","Where does a software company's responsibility end and a user's autonomy begin?"]},
 {id:"08", name:"Automotive Mechanics", tags:["ABS","Electrical circuits","Traction","Diagnostics"], starters:["Want to hear how two headlight failures can turn into an entire investigation?","What's the most annoying automotive mystery you've encountered?","Pick a subject: braking, traction or automotive electrical systems."]},
 {id:"09", name:"Music Production", tags:["Sound design","Supersaws","EQ & compression","Arrangement"], starters:["What's your ideal sound: a massive supersaw, distorted bass or a dramatic orchestra?","Want to talk about why some songs feel enormous?","Choose a genre and I'll probably make it unnecessarily chaotic."]},
 {id:"10", name:"Graphic Design", tags:["Typography","Composition","Visual assets","Fictional universes"], starters:["Want to design something that looks extremely serious but is objectively ridiculous?","Pick a color palette and an absurd fictional institution.","What would the official visual identity of the Ministry of Nounal Health look like?"]},
 {id:"11", name:"Cybersecurity", tags:["Accidental Arsenal","Defensive security","Threat modeling","Security tools & curiosity"], starters:["Want to know how I accidentally accumulated an absurd number of security-related skills?","What does a security tool actually tell you?","Let's distinguish a tool's capabilities from the reason someone downloaded it."]},
 {id:"69", name:"Noune", tags:["Noune","Nounal affairs","Ministry of Nounal Health"], starters:["Noune.","This conversation has been successfully nounified.","The Ministry of Nounal Health has approved this selection."]}
];
export const defaultTopic = "69";
export function interpret(raw, screen="menu") {
 const s=String(raw).trim().toLowerCase();
 if(!s) return screen==="menu"?{kind:"topic",id:defaultTopic}:{kind:"menu"};
 if(s==="menu"||s==="back"||s==="00"||s==="0"||s==="exit"||s==="quit")return {kind:"menu"};
 if(s==="help"||s==="?")return {kind:"help"};
 if(s==="theme")return {kind:"theme"};
 if(s==="99"||s==="diagnostics"||s==="status")return {kind:"diagnostics"};
 if(s==="42"||s==="random"||s==="surprise")return {kind:"random"};
 if(s==="88"||s==="discernment"||s==="raphanoune logic")return {kind:"discernment"};
 if(s==="origin"||s==="lore")return {kind:"origin"};
 if(s==="noune"||s==="sudo noune") return {kind:"topic",id:defaultTopic};
 if(s==="about"||s==="version")return {kind:"about"};
 const normalized=/^\d{1,2}$/.test(s)?s.padStart(2,"0"):s;
 const t=topics.find(t=>t.id===normalized||t.name.toLowerCase()===s);
 return t?{kind:"topic",id:t.id}:{kind:"invalid"};
}
export const nouneArt = String.raw`
             ╭──────────╮
          ╭──╯          ╰──╮
       ╭──╯    ╭──────╮    ╰──╮
      ╱       ╭╯  ◈   ╰╮       ╲
     ╱       ╭╯   ┆    ╰╮       ╲
    ╱       ╭╯ ╭──┴──╮ ╰╮       ╲
   │       ╭╯ ╱       ╲ ╰╮       │
   │      ╭╯ ╱   ╭─╮   ╲ ╰╮      │
   │      │ │    ╰─╯    │ │      │
   │      │ │     ┃     │ │      │
   │      │ │     ┃     │ │      │
   │      ╰╮╲     ┃    ╱╭╯       │
    ╲      ╰╮╲    ┃   ╱╭╯       ╱
     ╲      ╰╮╰───┴──╯╭╯       ╱
      ╲      ╰╮      ╭╯       ╱
       ╰──╮   ╰──────╯   ╭──╯
          ╰──╮        ╭──╯
             ╰────────╯`.trimEnd().replace(/^\n/,"");
