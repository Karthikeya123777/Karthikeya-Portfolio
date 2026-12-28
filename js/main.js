// 1. Content, navigation, chat, GitHub, hero canvas
const API_URL="";   // Your FastAPI endpoint: POST {question} -> {answer}. Keep API keys on the server.
const PUB_URL="";   // Paste the publication link here to show the button.
const $=id=>document.getElementById(id),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,GH='https://github.com/Karthikeya123777/';
['home','about','skills','projects','research','experience','lab','contact'].forEach(i=>{const a=el('a','',i=='lab'?'AI Lab':i[0].toUpperCase()+i.slice(1));a.href='#'+i;$('nav').append(a)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&[...$('nav').children].forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))),{rootMargin:'-40% 0px -55%'});
document.querySelectorAll('section').forEach(s=>io.observe(s));
Object.entries({'Generative AI & LLMs':'RAG,Large Language Models,LLaMA-2,LangChain,Prompt Engineering,Hugging Face Embeddings,FAISS',Programming:'Python,JavaScript,SQL,Java','Machine Learning':'TensorFlow,PyTorch,Keras,Pandas,NumPy,Scikit-learn,MLOps','Backend & APIs':'FastAPI,Flask,Node.js,Express.js,REST APIs',Databases:'MySQL,MongoDB','Core Computer Science':'Data Structures and Algorithms,Object-Oriented Programming,Operating Systems,Computer Networks'}).forEach(([k,v])=>$('sk').append(el('div','card',`<h3>${k}</h3>`+v.split(',').map(s=>`<span class="chip">◇ ${s}</span>`).join(''))));
[['PetCare Assistant Using LLaMA-2','Generative AI, RAG, LLM applications','An assistant using LLaMA-2 and retrieval-augmented generation to give context-grounded responses.','LLM answers can drift from source material and hallucinate.','Documents → chunking → embeddings → FAISS index → retrieval → LLaMA-2, with tool calling',['Tool-calling workflows that select retrieval and processing tools','Chunking, embedding, indexing and semantic retrieval pipeline','Prompt engineering and iterative testing to reduce hallucinations'],'Python, Streamlit, LangChain, FAISS, LLaMA-2','Petcare',''],
['VishwasX','Artificial intelligence, recruitment intelligence','Resume intelligence that analyzes candidate profiles, finds skill gaps and recommends next steps.','Manual screening is slow and makes skill gaps hard to see.','Candidate profile → skill analysis → job matching and scoring → recommendations',['Candidate profile analysis','Skill-gap identification and learning recommendations','AI-driven candidate-job matching and scoring'],'React, TypeScript, Python, Machine Learning','VishwasX','https://vishwas-x.vercel.app/'],
['Univera Campus Connect','Full-stack web development','A campus communication platform that centralizes student and administrator interactions.','Campus communication is scattered across channels.','React and Next.js interface → REST APIs on Node.js → JWT role-based access',['Responsive role-based views','JWT authentication','Admin posts, anonymous confessions and study-material sharing','Backend APIs and secure communication workflows'],'JavaScript, React.js, Next.js, Node.js','Univera','https://univera-one.vercel.app']]
.forEach(([n,cat,d,pr,ar,k,st,r,live])=>$('pj').append(el('article','card two project',`<div><h3>${n}</h3><p>${cat}</p><p>${d}</p><p><b>${st}</b></p><details><summary>Project details</summary><p><b>Problem:</b> ${pr}</p><p><b>Architecture:</b> ${ar}</p><ul>${k.map(x=>`<li>${x}</li>`).join('')}</ul></details><a class="btn" href="${GH+r}">View code</a>${live?`<a class="btn main" href="${live}">Live demo</a>`:''}</div><div class="view"></div>`)));
if(PUB_URL){const a=el('a','btn main','Read Publication');a.href=PUB_URL;$('pub').append(a)}

const A={'How does Retrieval-Augmented Generation work?':'1. Documents are split into chunks and embedded.\n2. The question is embedded too.\n3. The closest chunks are retrieved.\n4. The LLM answers using them as context.','Explain the architecture of PetCare Assistant.':'PetCare uses Streamlit, LangChain, FAISS and LLaMA-2.\nDocuments are chunked, embedded and indexed. Tool calling selects retrieval or processing tools, then LLaMA-2 answers from the retrieved context.','How do tool-calling LLM workflows work?':'1. The model sees the available tools.\n2. It picks one and supplies arguments.\n3. The application runs it.\n4. The result returns to the model for the answer.','Explain multi-agent AI architecture.':'An orchestrator routes work to specialized agents, then combines their results. CARDIA-X explores this for document extraction, ECG analysis, risk assessment and evidence retrieval.','How does FAISS work?':'FAISS indexes embedding vectors. A query is embedded, then FAISS returns the nearest vectors so their text chunks can be used as context.','What is semantic search?':'Search by meaning instead of exact words: texts become vectors, and nearby vectors are treated as related.'};
const say=(t,c)=>{const p=el('p',c);p.textContent=t;$('log').append(p);$('log').scrollTop=1e6;return p};
let busy=0;
async function ask(q){if(busy)return;busy=1;say(q,'me');const p=say('Thinking…');let a;
 try{if(API_URL){const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q})});if(!r.ok)throw 0;a=(await r.json()).answer}else a='[Demo answer]\n'+(A[q]||'Demo mode only covers the sample questions. Please pick one.')}catch{a='The AI service could not be reached. Please try again.'}
 let i=0;const t=setInterval(()=>{i+=calm?a.length:3;p.textContent=a.slice(0,i);$('log').scrollTop=1e6;if(i>=a.length){clearInterval(t);busy=0}},20)}
Object.keys(A).forEach(q=>{const b=el('button','chip');b.textContent=q;b.style.cssText='background:none;color:inherit;cursor:pointer';b.onclick=()=>ask(q);$('qs').append(b)});
if(API_URL)$('mode').textContent='Connected to a live AI backend';
$('chat').onsubmit=e=>{e.preventDefault();ask($('q').value);$('q').value=''};$('clear').onclick=()=>{if(!busy)$('log').innerHTML=''};
['User query','Embedding generation','FAISS vector search','Context retrieval','LLM','Response'].forEach(s=>$('rag').append(el('span','',s)));
$('run').onclick=()=>[...$('rag').children].forEach((s,i)=>{setTimeout(()=>s.classList.add('lit'),i*450);setTimeout(()=>s.classList.remove('lit'),i*450+900)});
$('mail').onsubmit=e=>{e.preventDefault();location.href='mailto:karthikeyavadlamudi777@gmail.com?subject='+encodeURIComponent('Portfolio message from '+$('n').value)+'&body='+encodeURIComponent($('msg').value)};

fetch('https://api.github.com/users/Karthikeya123777/repos?per_page=100&sort=updated').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{const L={};d=d.filter(r=>!r.fork);d.forEach(r=>r.language&&(L[r.language]=(L[r.language]||0)+1));
$('langs').textContent='Primary languages by repository: '+Object.entries(L).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${v}`).join(', ');
d.slice(0,6).forEach(r=>{const c=el('div','card'),a=el('a'),p=el('p'),s=el('p');a.href=r.html_url;a.textContent=r.name;p.textContent=r.description||'No description yet.';s.textContent=`${r.language||''} ★ ${r.stargazers_count}, forks ${r.forks_count}`;c.append(a,p,s);$('repos').append(c)})}).catch(()=>{$('langs').textContent='Live repository data is unavailable right now. Here are the project repositories.';['Petcare','VishwasX','Univera'].forEach(n=>$('repos').append(el('div','card',`<a href="${GH+n}">${n}</a>`)))});

const roles=['LLM applications','RAG pipelines','Multi-agent systems','Scalable backends'];let ri=0;if(!calm)setInterval(()=>$('role').textContent=roles[++ri%4],2400);
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting||calm)return;o.disconnect();let n=0;const t=setInterval(()=>{n+=10;$('count').textContent=n+'+';if(n>=400)clearInterval(t)},25)}).observe($('count'));
onpointermove=e=>{$('cur').style.left=e.clientX+'px';$('cur').style.top=e.clientY+'px';mx=(e.clientX/innerWidth-.5)*.8};
document.querySelectorAll('a.btn').forEach(b=>{b.onpointermove=e=>{if(calm)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.x-r.width/2)*.15}px,${(e.clientY-r.y-r.height/2)*.3}px)`};b.onpointerleave=()=>b.style.transform=''});
var mx=0;const x=$('orb').getContext('2d'),N=110,words=['RAG','LLMs','FAISS','LangChain','Python','AI Agents'];
const pts=[...Array(N)].map((_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[r*Math.cos(a),y,r*Math.sin(a)]});
function draw(t){const a=calm?.5:t/6000+mx;x.clearRect(0,0,600,600);
const q=pts.map(([X,Y,Z])=>{const u=X*Math.cos(a)-Z*Math.sin(a),w=X*Math.sin(a)+Z*Math.cos(a),s=3/(3.4-w);return[300+u*220*s,300+Y*220*s,w]});
q.forEach((p,i)=>{for(let j=i+1;j<N;j++){const o=q[j],d=Math.hypot(p[0]-o[0],p[1]-o[1]);if(d<75){x.strokeStyle=`rgba(120,120,255,${(1-d/75)*.45})`;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(o[0],o[1]);x.stroke()}}x.fillStyle=p[2]>0?'#54e1f0':'#9a72ff66';x.beginPath();x.arc(p[0],p[1],2+p[2],0,7);x.fill()});
words.forEach((w,i)=>{const p=q[8+i*18];x.font='600 22px Space Grotesk,sans-serif';x.fillStyle=`rgba(238,240,248,${.65+p[2]*.35})`;x.fillText(w,Math.min(p[0]+8,480),p[1])});
if(!calm)requestAnimationFrame(draw)}draw(0);;

// 2. Menu, project previews, CARDIA-X diagram, skill icons
function initVisuals(){const all=s=>document.querySelectorAll(s),nav=$('nav');
const m=document.createElement('button');m.id='menu';m.className='chip';m.textContent='Menu';m.setAttribute('aria-expanded','false');nav.prepend(m);
m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=e=>{if(e.target.tagName=='A')nav.classList.remove('open')};
const h=$('home');h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();h.style.setProperty('--x',e.clientX-r.x+'px');h.style.setProperty('--y',e.clientY-r.y+'px')});
const role=$('role');role.style.display='inline-block';if(!calm)new MutationObserver(()=>role.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],350)).observe(role,{childList:true});
const V=all('.view'),tag='<small>Illustrative interface, sample content</small>';
V[0].innerHTML='<b>PetCare Assistant</b><div class="me">How often should I groom my dog?</div><div>Tool selected: document retrieval</div><div class="row"><div>Chunks</div><div>FAISS</div><div>LLaMA-2</div></div><div>Answer built from the retrieved passages</div>'+tag;
V[1].innerHTML='<b>VishwasX candidate view</b><div>Sample candidate, frontend role</div><div class="row"><div>✓ React</div><div>✓ TypeScript</div><div>✓ Python</div></div><div>Skill gap: testing</div><div>Recommended next step: learn a testing framework</div><div>Job match: review profile against role</div>'+tag;
const R={Student:['Campus announcements','Share or read study materials','Post an anonymous confession'],Admin:['Publish an announcement','Manage posts','Sign-in protected by JWT']};
V[2].innerHTML='<b>Univera Campus Connect</b><div class="row"><button>Student</button><button>Admin</button></div><section style="padding:0"></section>'+tag;
const bs=V[2].querySelectorAll('button'),out=V[2].querySelector('section');bs.forEach(b=>(b.onclick=()=>{bs.forEach(x=>x.classList.toggle('on',x==b));out.innerHTML=R[b.textContent].map(t=>`<div>${t}</div>`).join('')}));bs[0].click();
const N=[['Orchestrator',300,130,'Coordinates the specialized agents.'],['Document extraction',115,40,'Pulls information out of clinical documents.'],['ECG analysis',485,40,'Handles the ECG analysis step.'],['Risk assessment',115,220,'Handles the risk assessment step.'],['Evidence retrieval',485,220,'Retrieves supporting evidence.'],['Decision support',300,310,'Brings findings together to support a decision.']];
const f=document.querySelector('#research .flow');
f.outerHTML='<svg id="map" viewBox="0 0 600 350" role="img" aria-label="Orchestrator connected to four agents and decision support">'+N.slice(1).map((n,i)=>`<path d="M${i<4?`300 130L${n[1]} ${n[2]}`:'300 130L300 310'}"/>`).join('')+N.map(n=>`<g><rect x="${n[1]-100}" y="${n[2]-25}" width="200" height="50" rx="12"/><text x="${n[1]}" y="${n[2]+6}">${n[0]}</text></g>`).join('')+'</svg><div class="ag flow"></div><p id="info" aria-live="polite"></p>';
const g=all('#map g'),ag=document.querySelector('.ag');N.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n[0];b.onclick=()=>{g.forEach((x,j)=>x.classList.toggle('hot',i==j));[...ag.children].forEach(x=>x.classList.toggle('on',x==b));$('info').textContent=n[3]};ag.append(b)});ag.firstChild.click();
const I=['M12 3l2 6 6 2-6 2-2 8-2-8-6-2 6-2z','M8 6l-6 6 6 6M16 6l6 6-6 6','M4 20V10M10 20V4M16 20v-7M22 20H2','M3 4h18v6H3zM3 14h18v6H3z','M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0zM4 6c0 4 16 4 16 0','M6 6h12v12H6zM9 2v4M15 2v4M9 18v4M15 18v4'];
all('#sk .card').forEach((c,i)=>c.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24"><path d="${I[i]}"/></svg>`));
if(!calm){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],500);o.unobserve(e.target)}}));all('h2,#map,.project').forEach(x=>o.observe(x))}}
initVisuals();

// 3. Particles, agent simulation, form checks
function initInteractions(){const NS='http://www.w3.org/2000/svg';
const h=$('home'),c=document.createElement('canvas');c.id='bg';c.setAttribute('aria-hidden','true');h.prepend(c);const x=c.getContext('2d'),P=[...Array(45)].map(()=>[Math.random(),Math.random(),.2+Math.random()]);
(function d(t=0){c.width=h.clientWidth;c.height=h.clientHeight;x.fillStyle='#8fb4ff';P.forEach(([a,b,s])=>x.fillRect(a*c.width,((b-t*s/90000)%1+1)%1*c.height,2,2));if(!calm)requestAnimationFrame(d)})();
const map=$('map');map.setAttribute('viewBox','0 -90 600 440');
map.insertAdjacentHTML('afterbegin','<path d="M300 -20L300 105"/>');const n=document.createElementNS(NS,'g');n.innerHTML='<rect x="190" y="-70" width="220" height="50" rx="12"/><text x="300" y="-39">User / clinical input</text>';map.append(n);
const info=$('info');info.insertAdjacentHTML('afterend','<p><small>Architecture representation only. It is not a validated medical decision system.</small></p>');
[...map.querySelectorAll('g')].slice(0,6).forEach((g,i)=>g.onpointerenter=g.onclick=()=>document.querySelectorAll('.ag button')[i].click());
const run=$('run').parentElement,box=document.createElement('div');box.innerHTML='<div class="flow" id="multi"></div><button class="btn" id="run2">Run the agent simulation</button><p id="step" aria-live="polite">Simulation, no live model.</p>';run.lastElementChild.replaceWith(box);
const S=[['Orchestrator','The task is split into parts.'],['Specialized agents','Each agent handles its own part.'],['Aggregation','The findings are combined.'],['Final output','One reviewable answer is returned.']];
S.forEach(s=>{const e=document.createElement('span');e.textContent=s[0];$('multi').append(e)});
let T=[];$('run2').onclick=()=>{T.forEach(clearTimeout);T=S.map((s,i)=>setTimeout(()=>{[...$('multi').children].forEach((e,j)=>e.classList.toggle('lit',i==j));$('step').textContent='Simulation: '+s[1]},i*900))};
const f=$('mail'),st=document.createElement('p');st.setAttribute('role','status');f.append(st);const send=f.onsubmit;
f.onsubmit=e=>{e.preventDefault();if(!$('n').value.trim()||!$('msg').value.trim()){st.textContent='Enter your name and a message.';return}send(e);st.textContent='Opening your email app. Press send there to deliver the message.'}}
initInteractions();
