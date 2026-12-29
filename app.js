"use strict";
const desktop=document.getElementById("desktop"),layer=document.getElementById("windowLayer"),template=document.getElementById("windowTemplate");
const windows=new Map();let z=20;
const appInfo={
 about:{title:"About Aditi",description:"Profile and introduction"},
 projects:{title:"Finder · Projects",description:"Five selected projects"},
 skills:{title:"Technical skills",description:"Languages, tools and learning"},
 journey:{title:"Education & learning",description:"College and current focus"},
 contact:{title:"Contact",description:"Email and social profiles"},
 terminal:{title:"Terminal",description:"Explore using commands"},
 activity:{title:"Coding activity",description:"GitHub and LeetCode profiles"},
 search:{title:"Search",description:"Find an application"}
};
const projectMeta={
 rice:{type:"Research · Machine learning"},
 whyopen:{type:"Browser extension · Productivity",url:"https://github.com/stackaditi/WhyOpen",label:"View repository"},
 lost:{type:"Computer vision · Prototype",url:"https://github.com/stackaditi/Missing-child-tracking-system",label:"View project documentation"},
 news:{type:"Web development · API"},
 aditios:{type:"Frontend · Interactive portfolio",url:"https://github.com/stackaditi/stackaditi.github.io",label:"View source code"}
};
const links={GitHub:"https://github.com/stackaditi",LinkedIn:"https://www.linkedin.com/in/aditi-sahay-274465301/",LeetCode:"https://leetcode.com/u/Aditi1511/"};
const email="aditisahay15@gmail.com";
function htmlEscape(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function tags(list){return '<div class="tags">'+list.map(t=>'<span>'+htmlEscape(t)+'</span>').join("")+'</div>'}
function link(url,label,cls="secondary"){return '<a class="'+cls+'" href="'+htmlEscape(url)+'" target="_blank" rel="noopener noreferrer">'+htmlEscape(label)+' ↗</a>'}
function setFocus(win){for(const w of windows.values())w.classList.toggle("active",w===win);win.style.zIndex=String(++z)}
function dock(){document.querySelectorAll(".dock-app[data-open]").forEach(b=>{const w=windows.get(b.dataset.open);b.classList.toggle("is-open",!!w);b.setAttribute("aria-pressed",String(!!w&&!w.hidden))})}
function closeApp(id){const win=windows.get(id);if(!win)return;win.remove();windows.delete(id);dock();const top=[...windows.values()].filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))[0];if(top)setFocus(top)}
function minimizeApp(id){const win=windows.get(id);if(!win)return;win.hidden=true;dock();const top=[...windows.values()].filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))[0];if(top)setFocus(top)}
function toggleMax(win){const max=win.classList.toggle("maximized");win.querySelector(".maximize").textContent=max?"▣":"□";win.querySelector(".maximize").setAttribute("aria-label",max?"Restore window":"Maximize window");setFocus(win)}
function place(win,id){const width=desktop.clientWidth,height=desktop.clientHeight;
 const w=Math.min(id==="terminal"?590:id==="search"?475:660,width*.72);
 const h=Math.min(id==="search"?420:id==="terminal"?430:570,height*.88);
 const offset=(windows.size-1)%4*17;
 let left=id==="about"?Math.min(width*.37,width-w-110):width*.47-w*.24+offset;
 left=Math.max(12,Math.min(left,width-w-15));
 const top=Math.max(12,Math.min((height-h)*.50+offset,height-h-12));
 Object.assign(win.style,{width:w+"px",height:h+"px",left:left+"px",top:top+"px"});
}
function openApp(id){if(!appInfo[id])return;let win=windows.get(id);
 if(win){win.hidden=false;setFocus(win);dock();if(id==="terminal")win.querySelector("input").focus();if(id==="search")win.querySelector("input").focus();return win}
 win=template.content.firstElementChild.cloneNode(true);win.dataset.app=id;win.classList.add(id+"-window");win.setAttribute("aria-label",appInfo[id].title);win.querySelector(".window-title").textContent=appInfo[id].title;layer.append(win);windows.set(id,win);place(win,id);
 win.addEventListener("pointerdown",()=>setFocus(win));
 win.querySelector(".close").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();closeApp(id)});
 win.querySelector(".minimize").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();minimizeApp(id)});
 win.querySelector(".maximize").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();toggleMax(win)});
 const bar=win.querySelector(".window-bar");bar.addEventListener("dblclick",e=>{if(!e.target.closest("button"))toggleMax(win)});
 let drag=null;
 bar.addEventListener("pointerdown",e=>{
  if(e.button!==0||e.target.closest("button")||win.classList.contains("maximized")||matchMedia("(max-width:620px)").matches)return;
  drag={x:e.clientX,y:e.clientY,left:win.offsetLeft,top:win.offsetTop};bar.setPointerCapture(e.pointerId);e.preventDefault();
 });
 bar.addEventListener("pointermove",e=>{if(!drag)return;win.style.left=Math.max(0,Math.min(desktop.clientWidth-win.offsetWidth,drag.left+e.clientX-drag.x))+"px";win.style.top=Math.max(0,Math.min(desktop.clientHeight-48,drag.top+e.clientY-drag.y))+"px"});
 function stopDrag(e){if(!drag)return;drag=null;if(bar.hasPointerCapture(e.pointerId))bar.releasePointerCapture(e.pointerId)}
 bar.addEventListener("pointerup",stopDrag);bar.addEventListener("pointercancel",stopDrag);
 renderApp(id,win.querySelector(".window-content"));setFocus(win);dock();return win
}
function renderApp(id,c){
 if(id==="about"){
 c.innerHTML=`<div class="profile-top"><div><div class="eyebrow">Hello, I'm</div><h2>Aditi Sahay.</h2><p>Final-year Computer Science (Data Science) student</p></div><img class="profile-photo" src="aditi.webp" alt="Aditi Sahay"></div>
 <div class="bio"><p>I am pursuing my B.Tech in Computer Science and Engineering (Data Science) at Dr. B.C. Roy Engineering College, Durgapur. I enjoy working on practical problems through programming, data science and web development, and I am interested in understanding how software can be built to make everyday tasks easier.</p>
 <p>My final-year research focuses on identifying rice varieties using geometric features extracted from images and evaluating different machine learning models. I have also worked on a browser extension for mindful browsing, a news website and a computer vision prototype.</p>
 <p>Currently, I am strengthening my foundation in Java, data structures and algorithms, SQL and Spring Boot. I am looking for entry-level opportunities where I can apply what I have learned, contribute to real projects and develop my skills further.</p><h3>How I approach learning</h3><p>I like to understand the logic behind a solution, trace it with examples and then apply it to a practical problem. My current focus is improving problem-solving, writing clearer code and connecting my knowledge of databases and programming to real applications.</p><h3>What I am looking for</h3><p>I am interested in graduate software development and data-focused roles where I can learn from experienced engineers, contribute to a team and build reliable applications. I am especially interested in the intersection of software engineering and machine learning.</p></div>
 <div class="app-actions"><button class="primary" data-open="projects">Explore projects →</button><button class="secondary" data-open="contact">Get in touch</button></div>`;
 }else if(id==="projects"){
   renderProjects(c);
 }else if(id==="skills"){
 c.innerHTML=`<h2>Technical skills</h2><p class="section-intro">Select a skill to see how I use it and what I am learning.</p><div class="skill-layout"><nav class="skill-menu" aria-label="Skills">${Object.entries(skills).map(([k,s])=>`<button class="skill-button" data-skill="${k}">${htmlEscape(s.title)}</button>`).join("")}</nav><div class="skill-detail" aria-live="polite"></div></div>`;
 function showSkill(k){const s=skills[k];c.querySelectorAll(".skill-button").forEach(b=>{b.classList.toggle("selected",b.dataset.skill===k);b.setAttribute("aria-pressed",String(b.dataset.skill===k))});c.querySelector(".skill-detail").innerHTML=`<p class="skill-cat">${htmlEscape(s.cat)}</p><h2>${htmlEscape(s.title)}</h2><p>${htmlEscape(s.desc)}</p>${tags(s.tags)}`}
 c.querySelectorAll(".skill-button").forEach(b=>b.addEventListener("click",()=>showSkill(b.dataset.skill)));showSkill("java");
 }else if(id==="journey"){
 c.innerHTML=`<h2>Education & learning</h2><p class="section-intro">My current academic and technical journey.</p><div class="timeline"><article><time>2023 – Present</time><h3>B.Tech · Computer Science (Data Science)</h3><p>Dr. B.C. Roy Engineering College, Durgapur. Developing a foundation in programming, databases, computer science principles and data science through coursework and projects.</p></article><article><time>Final-year research</time><h3>Rice variety classification</h3><p>Working with image datasets, feature extraction, preprocessing and model evaluation to compare different machine learning algorithms.</p></article><article><time>Currently learning</time><h3>Java, DSA and backend development</h3><p>Practising coding problems, revising SQL and exploring Spring Boot as I prepare for software development and data science opportunities. My current coding practice includes arrays, strings, two-pointer techniques and understanding algorithm complexity. I also use Git and GitHub to become more comfortable with project structure and version control.</p></article></div><div class="app-actions">${link(links.LeetCode,"LeetCode profile")}${link(links.GitHub,"GitHub profile")}</div>`;
 }else if(id==="contact"){
 c.innerHTML=`<h2>Let's connect.</h2><p>I am open to entry-level software development, data science and machine learning opportunities. If you would like to discuss my projects, share feedback or get in touch about an opportunity, I would be happy to hear from you. I am interested in collaborative projects that combine programming, data analysis and practical problem-solving, and I welcome conversations about graduate roles and internships.</p><div class="app-actions"><a class="primary" href="mailto:${email}">Email me ↗</a><button class="secondary" id="copyEmail">Copy email</button></div><p class="copy-note" role="status"></p><div class="contact-list">${Object.entries(links).map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><span><strong>${label}</strong><small>${label==="GitHub"?"Repositories & projects":label==="LinkedIn"?"Professional profile":"Coding practice & problem solving"}</small></span><span class="arrow">↗</span></a>`).join("")}<a href="mailto:${email}"><span><strong>Email</strong><small>${email}</small></span><span class="arrow">↗</span></a></div>`;
 c.querySelector("#copyEmail").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(email);c.querySelector(".copy-note").textContent="Email copied."}catch{c.querySelector(".copy-note").textContent=email}});
 }else if(id==="activity"){
 c.innerHTML=`<h2>Coding activity</h2><p>Explore my public coding profiles. I use coding practice to strengthen my Java fundamentals, understand common problem-solving patterns and improve the clarity of my solutions. My GitHub repositories provide a record of my projects and ongoing learning.</p><h3>GitHub contributions</h3><img class="contribution-chart" alt="GitHub contribution calendar" src="https://ghchart.rshah.org/stackaditi"><p class="section-intro">Calendar supplied by a third-party service; visit GitHub for authoritative activity.</p>${link(links.GitHub,"GitHub profile")}<h3>LeetCode</h3><p>Java · Arrays · Strings · Two pointers</p>${link(links.LeetCode,"View current LeetCode statistics")}`;
 c.querySelector('img').onerror=e=>{e.target.hidden=true};
 }else if(id==="terminal"){renderTerminal(c)}
 else if(id==="search"){
 c.innerHTML='<h2>Search the desk</h2><input class="search-input" type="search" placeholder="Find apps, projects, skills..." aria-label="Search the desk"><div class="search-results"></div>';
 const input=c.querySelector("input"),results=c.querySelector(".search-results");
 function showResults(){const q=input.value.toLowerCase().trim();const items=[...Object.entries(appInfo).filter(([key])=>key!=="search").map(([key,v])=>({title:v.title,description:v.description,app:key})),...Object.entries(projects).map(([key,v])=>({title:v.title,description:v.summary,app:"projects",project:key})),...Object.entries(skills).map(([key,v])=>({title:v.title,description:v.cat,app:"skills",skill:key}))].filter(item=>(item.title+" "+item.description).toLowerCase().includes(q)).slice(0,8);
 results.innerHTML=items.length?items.map((item,i)=>`<button data-result="${i}"><span>${htmlEscape(item.title)}</span><small>${htmlEscape(item.description)}</small></button>`).join(""):"<p>No results. Try a different search.</p>";
 results.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const item=items[Number(b.dataset.result)];const win=openApp(item.app);if(item.project)renderProject(win.querySelector(".window-content"),item.project);if(item.skill)win.querySelector('[data-skill="'+item.skill+'"]').click();closeApp("search");setFocus(win)}))
 }
 input.addEventListener("input",showResults);input.addEventListener("keydown",e=>{if(e.key==="Enter")results.querySelector("button")?.click()});showResults();requestAnimationFrame(()=>input.focus());
 }
}
function renderProjects(c){c.innerHTML=`<div class="finder-layout"><aside class="finder-sidebar"><small>FAVOURITES</small><button data-open="about">⌂ About</button><button data-open="skills">⌘ Skills</button><button data-open="activity">▥ Activity</button></aside><div><h2>Projects</h2><p class="section-intro">Open a folder to explore its implementation.</p><div class="project-list">${Object.entries(projects).map(([key,p])=>`<button class="project-card" data-project="${key}"><span class="pink-folder project-folder"></span><span class="project-type">${htmlEscape(projectMeta[key].type)}</span><h3>${htmlEscape(p.title)}</h3><p>${htmlEscape(p.summary)}</p>${tags(p.tags)}<span class="open-text">Open project →</span></button>`).join("")}</div></div></div>`;
 c.querySelectorAll("[data-project]").forEach(b=>b.addEventListener("click",()=>renderProject(c,b.dataset.project)));
}
function renderProject(c,key){let p=projects[key],m=projectMeta[key];if(!p)return;
 const section=(title,arr)=>`<section class="detail-section"><h3>${title}</h3><ul>${arr.map(t=>"<li>"+htmlEscape(t)+"</li>").join("")}</ul></section>`;
 c.innerHTML=`<button class="back">← All projects</button><p class="project-type">${htmlEscape(m.type)}</p><h2>${htmlEscape(p.title)}</h2><p>${htmlEscape(p.summary)}</p>${tags(p.tags)}${section("Problem",p.problem)}${section("Implementation",p.build)}${section("What I learned",p.learning)}${m.url?'<div class="app-actions">'+link(m.url,m.label,"primary")+'</div>':""}`;
 c.scrollTop=0;c.querySelector(".back").addEventListener("click",()=>renderProjects(c));
}
function renderTerminal(c){
 c.innerHTML='<div class="terminal-output" role="log" aria-live="polite"><p>Welcome to AditiOS.\nType <span class="prompt">help</span> to see available commands.</p></div><form class="terminal-form"><label for="cmd">aditi@desk:~ $</label><input id="cmd" autocomplete="off" spellcheck="false" aria-label="Terminal command"><button type="submit">Run</button></form>';
 const output=c.querySelector(".terminal-output"),input=c.querySelector("input");const history=[];let h=0;
 const say=(msg,prompt=false)=>{const p=document.createElement("p");p.textContent=msg;if(prompt)p.className="prompt";output.append(p);output.scrollTop=output.scrollHeight};
 function run(line){const [cmd,...args]=line.trim().toLowerCase().split(/\s+/);const arg=args.join(" ");
  switch(cmd){
   case "help":say("Available commands:\n  about       View my profile\n  projects    List projects\n  skills      Show technical skills\n  journey     Education and learning\n  contact     Get contact details\n  ls          List portfolio apps\n  open NAME   Open an app (e.g. open projects)\n  whoami      About Aditi\n  activity    Open coding activity\n  date        Current local date\n  clear       Clear the screen");break;
   case "about":case "whoami":say("Aditi Sahay — final-year B.Tech CSE (Data Science) student. Interested in Java, software development and machine learning.");break;
   case "projects":say(Object.values(projects).map(p=>"• "+p.title+" — "+p.summary).join("\n"));break;
   case "skills":say(Object.values(skills).map(s=>s.title).join(" · "));break;
   case "journey":say("B.Tech CSE (Data Science), Dr. B.C. Roy Engineering College, Durgapur. Final-year research in rice variety classification.");break;
   case "contact":say("Email: "+email+"\nGitHub: "+links.GitHub+"\nLinkedIn: "+links.LinkedIn+"\nLeetCode: "+links.LeetCode);break;
   case "ls":say(Object.keys(appInfo).join("   "));break;
   case "open":if(appInfo[arg]){openApp(arg);say("Opened "+arg+".")}else say("Unknown app. Type ls for available apps.");break;
   case "activity":openApp(cmd);say("Opened "+cmd+".");break;
   case "date":say(new Date().toLocaleString());break;
   case "clear":output.replaceChildren();break;
   case "":break;
   default:say("Command not found: "+cmd+". Type help to explore.");
  }
 }
 c.querySelector("form").addEventListener("submit",e=>{e.preventDefault();const command=input.value;input.value="";if(!command.trim())return;history.push(command);h=history.length;say("aditi@desk:~ $ "+command,true);run(command);input.focus()});
 input.addEventListener("keydown",e=>{if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();h=Math.max(0,Math.min(history.length,h+(e.key==="ArrowUp"?-1:1)));input.value=history[h]||""}});
 requestAnimationFrame(()=>input.focus());
}
document.addEventListener("click",e=>{const el=e.target.closest("[data-open]");if(!el||el.tagName==="A")return;openApp(el.dataset.open)});
document.getElementById("homeBtn").addEventListener("click",()=>openApp("about"));document.getElementById("searchBtn").addEventListener("click",()=>openApp("search"));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openApp("search")}if(e.key==="Escape"){const top=[...windows.values()].filter(w=>!w.hidden).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))[0];if(top)closeApp(top.dataset.app)}});
function updateClock(){let d=new Date();document.getElementById("calendarDay").textContent=d.getDate();document.querySelectorAll(".mac-icon.calendar").forEach(el=>el.textContent=d.getDate());document.getElementById("calendarMonth").textContent=d.toLocaleDateString("en",{month:"long",weekday:"long"});document.getElementById("clock").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:true}).format(d)}
updateClock();setInterval(updateClock,15000);
window.addEventListener("resize",()=>{if(matchMedia("(max-width:620px)").matches)return;for(const w of windows.values()){if(w.classList.contains("maximized"))continue;w.style.width=Math.min(w.offsetWidth,desktop.clientWidth-16)+"px";w.style.height=Math.min(w.offsetHeight,desktop.clientHeight-16)+"px";w.style.left=Math.max(0,Math.min(w.offsetLeft,desktop.clientWidth-w.offsetWidth))+"px";w.style.top=Math.max(0,Math.min(w.offsetTop,desktop.clientHeight-48))+"px"}});
// Start with the unobstructed desktop.
const note=document.querySelector('.sticky textarea');
try {note.value=localStorage.getItem('aditios-note')||'';note.addEventListener('input',()=>localStorage.setItem('aditios-note',note.value));} catch(e){}
// Interactive wallpaper, independent of desktop windows.
const wallpaperModes=['0','1','2','live'];
let wallpaper='0';
try { const saved=localStorage.getItem('aditios-wallpaper'); if(wallpaperModes.includes(saved)) wallpaper=saved; } catch(e) {}
const wallpaperButton=document.getElementById('wallpaperBtn');
const wallpaperMenu=document.createElement('div');
wallpaperMenu.className='wallpaper-menu'; wallpaperMenu.hidden=true;
wallpaperButton.setAttribute('aria-expanded','false');
wallpaperButton.after(wallpaperMenu);
const wallpaperLabels=['Classic Pink','Blue Gradient','Sage Gradient','Interactive Aurora'];
function applyWallpaper(mode){wallpaper=mode;document.body.dataset.wallpaper=mode;try{localStorage.setItem('aditios-wallpaper',mode);}catch(e){} wallpaperMenu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));}
function closeWallpaperMenu(){wallpaperMenu.hidden=true;wallpaperButton.setAttribute('aria-expanded','false');}
wallpaperModes.forEach((mode,i)=>{const b=document.createElement('button');b.textContent=wallpaperLabels[i];b.dataset.mode=mode;b.addEventListener('click',()=>{applyWallpaper(mode);closeWallpaperMenu();});wallpaperMenu.append(b);});
const resetWallpaper=document.createElement('button');resetWallpaper.textContent='Reset to Default';resetWallpaper.addEventListener('click',()=>{applyWallpaper('0');closeWallpaperMenu();});wallpaperMenu.append(resetWallpaper);
wallpaperButton.addEventListener('click',()=>{wallpaperMenu.hidden=!wallpaperMenu.hidden;wallpaperButton.setAttribute('aria-expanded',String(!wallpaperMenu.hidden));});
document.addEventListener('pointerdown',e=>{if(!wallpaperMenu.contains(e.target)&&!wallpaperButton.contains(e.target))closeWallpaperMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeWallpaperMenu();});
const aurora=document.createElement('div');aurora.className='live-aurora';aurora.setAttribute('aria-hidden','true');document.body.prepend(aurora);
for(let i=0;i<18;i++){const dot=document.createElement('i');dot.style.setProperty('--x',`${(i*37+13)%100}%`);dot.style.setProperty('--y',`${(i*53+7)%100}%`);dot.style.setProperty('--delay',`${-i*1.7}s`);dot.style.setProperty('--duration',`${12+i%7}s`);aurora.append(dot);}
let pendingPointer=false;let px=50,py=50;
window.addEventListener('pointermove',e=>{if(wallpaper!=='live'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;px=e.clientX/innerWidth*100;py=e.clientY/innerHeight*100;if(!pendingPointer){pendingPointer=true;requestAnimationFrame(()=>{aurora.style.setProperty('--mx',px+'%');aurora.style.setProperty('--my',py+'%');pendingPointer=false;});}},{passive:true});
applyWallpaper(wallpaper);
