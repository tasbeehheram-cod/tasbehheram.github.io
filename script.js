// If a file is not found, try other folders, spellings and extensions, then show its name.
document.addEventListener("error",e=>{
 const el=e.target,f=el.dataset&&el.dataset.f;if(!f)return;
 const video=el.tagName=="VIDEO",dot=f.lastIndexOf("."),name=f.slice(0,dot);
 const dirs=["",video?"assets/videos/":"assets/images/",video?"videos/":"images/","../","../../"];
 const names=[...new Set([name,name.replace(" (","("),name.replace(/ ?\((\d+)\)/,"$1"),name.replace(/ (\d+)$/,"$1")])];
 const exts=[...new Set([f.slice(dot+1),...(video?["mp4","mov","MP4"]:["jpg","jpeg","png","JPG","PNG"])])];
 const all=dirs.flatMap(d=>names.flatMap(n=>exts.map(x=>d+n+"."+x)));
 const k=+(el.dataset.try||0)+1;
 if(k<all.length){el.dataset.try=k;el.src=(document.body.dataset.root||"")+encodeURI(all[k]);}
 else{const box=document.createElement("div");box.className="ph";box.textContent="File not found: "+f+" | page location: "+decodeURI(location.href);el.replaceWith(box);}
},true);
const $=(s,e=document)=>e.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.body.dataset.root||"";
const url=f=>(BASE.startsWith("http")?BASE:root+BASE)+encodeURI(f);
const media=(f,alt,full)=>f.endsWith(".mp4")?`<video data-f="${f}" src="${url(f)}" ${full?"controls":"muted"} playsinline preload="metadata" aria-label="${alt}"></video>`:`<img data-f="${f}" src="${url(f)}" alt="${alt}" loading="lazy">`;
const cover=p=>p.media[0]?media(p.media[0],p.name):`<div class="ph">Add ${p.name} artwork<br><small>data.js → media</small></div>`;
const grid=$("#grid");
if(grid){
 const show=c=>{const l=PROJECTS.filter(p=>p.cat==c);
  grid.innerHTML=(c=="ai"||c=="motion"||c=="aivideo")?l.flatMap(p=>p.media.map((f,k)=>`<div class="card vid ${c}">${media(f,`${p.name} ${k+1}`,1)}</div>`)).join(""):l.map(p=>`<a class="card ${p.cat}" href="projects/${p.id}.html">${cover(p)}<h3>${p.name}</h3><p>${p.desc}</p></a>`).join("")||"<p>New explorations are coming soon.</p>";};
 $$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x==b));show(b.dataset.f);window.ScrollTrigger&&ScrollTrigger.refresh()});
 show("full");
}
const page=$("#case");
if(page){
 const O=["full","ai","logo","social","motion","aivideo"],L=[...PROJECTS].sort((x,y)=>O.indexOf(x.cat)-O.indexOf(y.cat));
 const i=L.findIndex(p=>p.id==document.body.dataset.id),p=L[i],n=L.length;
 const [a,b]=p.colors||["#401126","#F8EDF2"];
 const link=(q,t)=>`<a href="${q.id}.html">${t}: ${q.name}</a>`;
 page.innerHTML=`<header class="case-head" style="background:${a};color:${b}"><h1>${p.name}</h1><p>${p.desc}</p>${p.role?`<p>Role: ${p.role}</p>`:""}${p.year?`<p>${p.year}</p>`:""}</header>
 <section>${Object.entries(p.sections||{}).map(([h,t])=>`<h2>${h}</h2><p>${t}</p>`).join("")}
 <div class="gallery ${p.cat}">${p.media.length?p.media.map((f,k)=>media(f,`${p.name} ${k+1}`,1)).join(""):cover(p)}</div>
 <nav class="pager">${link(L[(i+n-1)%n],"Previous")}<a href="../index.html#work">All projects</a>${link(L[(i+1)%n],"Next")}</nav></section>`;
}
const menu=$(".menu");menu.onclick=()=>menu.setAttribute("aria-expanded",$("#links").classList.toggle("open"));
$$("#links a").forEach(a=>a.onclick=()=>$("#links").classList.remove("open"));
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$("#links a").forEach(a=>a.classList.toggle("on",a.hash=="#"+e.target.id))),{rootMargin:"-45% 0px -50%"});
$$("main>section[id]").forEach(s=>spy.observe(s));
if(window.gsap&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".hero h1 span",{yPercent:60,opacity:0,stagger:.12,duration:.8,ease:"power3.out"});
 gsap.from(".portrait",{clipPath:"inset(100% 0 0 0)",duration:1.1,ease:"power3.inOut"});
 gsap.to(".doodle",{y:-12,rotation:8,duration:2.5,yoyo:true,repeat:5,stagger:.3});
 gsap.to(".portrait img",{yPercent:6,scale:1.08,scrollTrigger:{trigger:".hero",scrub:true,start:"top top",end:"bottom top"}});
 $$(".note,.job,.course,h2").forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.6,scrollTrigger:{trigger:el,start:"top 92%"}}));
 $$(".btn").forEach(el=>{el.onmousemove=e=>gsap.to(el,{x:(e.offsetX-el.offsetWidth/2)*.15,y:(e.offsetY-el.offsetHeight/2)*.3});el.onmouseleave=()=>gsap.to(el,{x:0,y:0})});
}
