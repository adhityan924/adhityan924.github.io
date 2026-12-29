const $ = q=>document.querySelector(q)
const $$ = q=>[...document.querySelectorAll(q)]
const data={...window.analyticsCases,...window.scienceCases,...window.operationsCases}
const chapters=[['top','Home'],['About','About me'],['Experience','Experience'],['Expertise','Expertise'],['Projects','Selected work'],['Archive','All projects'],['Contact','Contact']]
const labs=window.catalog.map(p=>({...p,...data[p.id]}))
const find=id=>labs.find(p=>p.id===id)
const num=i=>String(i+1).padStart(2,'0')
const root=$('#content')
const primaryIds={
  1:['orbitwatch','downrange','relay','pitchvision'],
  2:['downrange','resonance','orbitwatch','fieldwork'],
  3:['tracegraph','relay','day-planner','fieldwork','strata','money-planner'],
  4:['agentops','strata','relay','mesh','tracegraph','fieldwork'],
  5:['splitline','apexlab','pitchvision','flowcam'],
  6:['day-planner','money-planner','agentops','relay','meridian','querydesk'],
  7:['agentops','relay','downrange','orbitwatch','strata','pitchvision']
}[v]
const agentWorks=['access','daily','recall','forge','feedback']
const featuredStudies=[...agentWorks,'callbench','fraudlens','relay','strata','downrange','coil','agentops','orbitwatch','pitchvision']
const published=new Set([...featuredStudies,'day-planner','money-planner','fieldwork','tracegraph','querydesk','quantlab',
  'mesh','resonance','fabric','flowcam','evallab','harbor','fireline','transit','dispatch','current',
  'incident-assistant','splitline','descent','touchline','signal','apexlab'])
const experiences={
  callbench:{format:'Recorded run',action:'Inspect saved predictions',path:'callbench/'},
  coil:{format:'Browser simulation',action:'Try Snake policies',path:'coil/web/'},
  downrange:{format:'Browser simulation',action:'Run landing simulator',path:'downrange/web/'},
  orbitwatch:{format:'Interactive replay',action:'Replay saved orbits',path:'orbitwatch/'},
  pitchvision:{format:'Interactive replay',action:'Replay tracked positions',path:'pitchvision/web/'}
}
for(const id of agentWorks){
  experiences[id]={format:'Recorded run',action:'Inspect recorded run',path:'agent-works/#'+id}
}
const formatOf=p=>p.repo?'GitHub only':experiences[p.id]?.format||'Visual study'
function launch(p){
  const experience=experiences[p.id]
  return experience?external(experience.action,'https://adhityan924.github.io/'+experience.path):''
}
const githubMore=`<a class="githubMore" target="_blank" rel="noopener" href="${github}?tab=repositories">More projects on GitHub ${ne}</a>`
function projectLinks(p){
  if(!published.has(p.id))return ''
  const source=agentWorks.includes(p.id)?'agent-works/tree/main/'+p.id:p.id
  return `<div class="studyLinks">${launch(p)}${external('View source on GitHub',github+'/'+source)}</div>`
}
const topic=p=>`${p.domain} / ${p.field}`
const art=(i,kind='film')=>`<span aria-hidden="true" class="artwork ${kind} pos${i}"></span>`
const photo=(p,alt='')=>`<img src="media/${p.images.Overview}" alt="${alt}" loading="lazy">`
const goCase=(p,txt='Read case study')=>`<a class="go" href="#case/${p.id}">${txt} ${ne}</a>`
const tabStrip=()=>primaryIds.map((id,i)=>`<button data-choose="${i}" aria-pressed="${i===0}"><small>${num(i)}</small> ${find(id).name}</button>`).join('')
const more=`<a class="more" href="#Archive">All projects ${arrow}</a>`
const head=(label,title,tail=more)=>`<div class="heading"><div><small>${label}</small><h2>${title}</h2></div>${tail}</div>`
const intro=p=>`<small>${p.subject}</small><h3>${p.name}</h3><p>${p.intro}</p>${goCase(p)}`
const skills=p=>`<div class="tags">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div>`
const folder=`<svg viewBox="0 0 100 76" aria-hidden="true"><path d="M3 66V11Q3 4 10 4H36L46 14H84Q91 14 91 21V66Z" fill="var(--folder)"/><path d="M10 60V20H83V60Z" fill="#fffaf0"/><path d="M3 65 8 31Q9 25 15 25H90Q98 25 97 32L91 67Q90 72 83 72H10Q2 72 3 65Z" fill="var(--folder)"/></svg>`
const sectionNames={1:['Selected missions','Flight log','Off the clock','Open a channel'],2:['Field notes','Working history','About the author','Write to me'],3:['Project wall','In production','Behind the work','Get in touch'],4:['Selected work','Experience','About me','Get in touch'],5:['Pit wall','Career stats','Off track','Get in touch'],6:['Project files','Work history','About me','Say hello'],7:['Selected work','Experience','About me','Let’s talk']}[v]
function feature(){
  const items=primaryIds.map(find)
  const heading=head(v===5?'01 / Splitline · Monza, 2024':'01 / Projects',sectionNames[0])
  if(v===1)return heading+`<div class="mission"><div class="projectInfo" aria-live="polite"></div><div class="system"><div class="rings"><b></b><b></b><b></b></div><a class="planet"></a></div></div><div class="selector">${tabStrip()}</div>`
  if(v===2)return heading+`<div class="editions">${items.map((p,i)=>`<a class="print" href="#case/${p.id}"><div>${art(i,'ink')}<span class="editionNo">Vol. ${num(i)}</span></div><small>${p.subject}</small><h3>${p.name} ${ne}</h3><p>${p.title}</p></a>`).join('')}</div>`
  if(v===3||v===4)return heading+`<div class="wall">${items.map((p,i)=>`<a href="#case/${p.id}"><div>${photo(p)}</div><span><small>${num(i)}</small>${p.name} ${ne}</span></a>`).join('')}</div>`
  if(v===5)return heading+`<div class="garage"><div class="track"><div class="trackTop"><small>Italian GP / Qualifying</small><div>${window.lap.drivers.map((d,i)=>`<button title="${d.name}" data-driver="${i}" aria-pressed="${!i}">${d.code}</button>`).join('')}</div></div><svg viewBox="0 0 640 355" aria-label="Monza circuit with current sample position" role="img" class="circuit"></svg><div class="instruments"></div><input type="range" id="lap" min="0" aria-label="Lap sample"><div class="fine"><span>Drag to scrub the lap</span><a href="https://openf1.org/" target="_blank" rel="noopener">OpenF1 · Recorded data ${ne}</a></div></div>
  <div class="pit"><div class="projectInfo" aria-live="polite"></div><div class="selector">${tabStrip()}</div></div></div>`
  if(v===6)return heading+`<div class="os"><div class="bar"><i></i><i></i><i></i><strong>My projects</strong><span>6 folders</span></div><div class="files"><div class="folders">${items.map((p,i)=>`<button data-choose="${i}" aria-pressed="${!i}" style="--folder:${['#ffaa42','#86caae','#90bafd','#ff916c','#d4adff','#fee065'][i]}">${folder}<span>${p.name}</span></button>`).join('')}${githubMore}</div><div class="projectInfo" aria-live="polite"></div></div></div>`
  return heading+`<div class="folio"><div class="selector" role="group" aria-label="Preview a project">${items.map((p,i)=>`<button data-choose="${i}" aria-pressed="${!i}" aria-controls="preview"><small>${num(i)}</small><span>${p.name}</span></button>`).join('')}</div><div id="preview" class="projectInfo" aria-live="polite"></div></div>`
}
function choose(i){
  const p=find(primaryIds[i])
  $$('[data-choose]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.choose===i))
  const info=$('.projectInfo')
  if(v===1){
    $('.planet').innerHTML=art(i)
    $('.planet').href='#case/'+p.id
    $('.planet').setAttribute('aria-label','Open '+p.name)
    $('.rings').style.rotate=i*65+'deg'
  }
  if(v===7){
    info.setAttribute('aria-live','polite')
    const action=launch(p)
    info.innerHTML=`<a href="#case/${p.id}">${photo(p)}<span><strong>${p.name}</strong><b>Read case study ${ne}</b></span></a><small>${topic(p)} · ${formatOf(p)}</small><p>${p.intro}</p>${action?`<div class="studyLinks">${action}</div>`:""}${skills(p)}`
  }
  else if(v===6)info.innerHTML=`<a href="#case/${p.id}">${photo(p,p.name+" interface")}</a><small>${p.subject}</small>${goCase(p,'Open '+p.name)}`
  else info.innerHTML=intro(p)
  if(!reduced.matches)info.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280})
}
const schools=[['Carnegie Mellon University','MS in Computer Software Engineering','2024 to 2025'],['PSG College of Technology','BTech in Information Technology','2017 to 2021'],['Sarala Birla Academy','Indian School Certificate','2017']]
const mail='adhityan.arvind@gmail.com'
const socials=[['LinkedIn','https://www.linkedin.com/in/adhityan-arvind/'],['GitHub',github],['LeetCode','https://leetcode.com/u/adhityanarvind/']]
const external=(txt,url)=>`<a target="_blank" rel="noopener" href="${url}">${txt} ${ne}</a>`
const timeline=stories.map(([date,title,where,body],i)=>`<details ${i===0?'open':''}><summary><time>${date}</time><div>${title}<span>${where}</span></div></summary><p>${body}</p></details>`).join('')
root.innerHTML=`<section id="Projects" tabindex="-1">${feature()}</section>
<section id="Archive" tabindex="-1">${head('02 / Directory','All projects','<label class="search"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg><input type="search" aria-label="Search projects" placeholder="Search projects or tools"></label>')}
<div class="chips"><select aria-label="Domain" id="domain"><option value="">All domains</option></select>
<select aria-label="Technical field" id="field"><option value="">All technical fields</option></select>
<select aria-label="Project format" id="format"><option value="">All formats</option></select>
<button id="onGitHub" aria-pressed="false">Public code only</button><button data-reset hidden>Clear filters</button></div>
<div class="count" aria-live="polite"></div><div class="results"></div><div class="indexLinks"><button class="expand"></button>${githubMore}</div></section>
<section id="Experience" tabindex="-1">${head('03 / Experience',sectionNames[1],cv)}<div class="timeline">${timeline}</div></section>
<section id="Contact" tabindex="-1"><div class="farewell"><img src="media/portrait-1800.png" alt=""></div>${head('05 / Contact',sectionNames[3],'')}<a class="mail" href="mailto:${mail}">${mail} ${ne}</a>
<div class="social">${socials.map(([label,url])=>external(label,url)).join('')}${cv}</div>
<div class="byline"><span>Adhityan Arvind · San Francisco</span><a href="#top">Back to top ${arrow}</a></div></section>`
if($('.projectInfo'))choose(0)
const repositoryDetails={
  CredAI:{domain:'Personal finance',field:'Full-stack engineering',stack:['React','TypeScript','SwiftUI']},
  AcademicPaperAgent:{domain:'Research',field:'Knowledge graphs',stack:['TypeScript','LangChain','Claude','pdf-parse']},
  AudioProctorSystem:{domain:'Education',field:'Audio processing',stack:['Python','LangChain','OpenAI','FastAPI','Docker']},
  DoorDashAgent:{domain:'Customer support',field:'Retrieval engineering',stack:['Python','LangChain','Streamlit','LangFlow']},
  leetcode:{domain:'Education',field:'Algorithms',stack:['Java','Data structures','Algorithms']},
  MicrosoftCodeFundoProject:{domain:'Civic technology',field:'Blockchain',stack:['Solidity','Ethereum','Azure','Raspberry Pi']},
  OneHubSolutionForFarmers:{domain:'Agriculture',field:'Mobile engineering',stack:['Java','Android','Room','MVVM']},
  SEM:{domain:'Life sciences',field:'Machine learning',stack:['Python','TensorFlow','scikit-learn','Pandas']},
  huggingfacecode:{domain:'Research',field:'Natural language processing',stack:['Python','Transformers','PyTorch','Jupyter']},
  'Multivariate-time-series-auto-labeling-agent':{domain:'Research',field:'AI agents',stack:['Python','LangChain','FastAPI','ChromaDB','NumPy']}
}
const directoryIds=[...new Set([...primaryIds,...featuredStudies])]
const allRows=[...directoryIds.map(find),...labs.filter(p=>!directoryIds.includes(p.id)),...repositories.filter(([,,repo])=>v!==7||repo!=='resume-analyzer')
  .map(([name,subject,repo])=>({name,subject,repo,...repositoryDetails[repo]}))]
const domain=$('#domain'),field=$('#field'),formatFilter=$('#format'),onGitHub=$('#onGitHub')
let expanded=false
for(const select of [domain,field,formatFilter]){
  const options=[...new Set(allRows.map(p=>select===formatFilter?formatOf(p):p[select.id]))].sort()
  for(const value of options)select.add(new Option(value,value))
  select.onchange=()=>{expanded=false;list()}
}
onGitHub.onclick=()=>{
  onGitHub.setAttribute('aria-pressed',onGitHub.getAttribute('aria-pressed')!=='true')
  expanded=false
  list()
}
const archiveSearch=$('#Archive input[type=search]')
function resetArchive(){
  domain.value=field.value=formatFilter.value=archiveSearch.value=''
  onGitHub.setAttribute('aria-pressed','false')
  expanded=false
  list()
}
const projectLink=p=>p.repo?`href="${github}/${p.repo}" target="_blank" rel="noopener"`:`href="#case/${p.id}"`
const searchTerms={
  relay:'LLM inference GPT2 KV cache',mesh:'distributed LLM inference GPT2 KV cache',
  strata:'RAG retrieval augmented generation',evallab:'RAG AI evaluation evals human in the loop',
  agentops:'LLM human in the loop', 'incident-assistant':'LLM human in the loop',
  callbench:'LLM fine tuning',fabric:'LLM GPU simulation',
  fieldwork:'machine learning',splitline:'Formula 1',apexlab:'Formula 1'
}
const normalize=text=>text.toLowerCase().replace(/[-‐‑–\s]+/g,' ').trim()
const searchIndex=new Map(allRows.map(p=>[p,normalize([
  p.name,p.subject,topic(p),formatOf(p),p.mode,p.title,p.intro,...p.stack,
  p.decision,p.technical,searchTerms[p.id]
].join(' '))]))
function matchesStudy(p,term){
  if(!term)return true
  const text=searchIndex.get(p)
  const query=normalize(term)
  if(query==='f1')return text.includes('formula 1')
  if(query==='ml')return text.includes('machine learning')
  if(query==='rl')return text.includes('reinforcement learning')
  if(/^[a-z0-9]{1,3}$/.test(query))return text.split(/[^a-z0-9]+/).includes(query)
  return query.length>0&&text.includes(query)
}
function list(){
  const q=archiveSearch.value.trim().toLowerCase()
  const publishedOnly=onGitHub.getAttribute('aria-pressed')==='true'
  const filtered=allRows.filter(p=>(!domain.value||domain.value===p.domain)
    &&(!field.value||field.value===p.field)
    &&(!formatFilter.value||formatFilter.value===formatOf(p))
    &&(!publishedOnly||p.repo||published.has(p.id))&&matchesStudy(p,q))
  $('.chips [data-reset]').hidden=!(domain.value||field.value||formatFilter.value||publishedOnly||q)
  const visible=expanded?filtered:filtered.slice(0,6)
  $('.count').textContent=filtered.length===1?'1 result':visible.length===filtered.length?`${filtered.length} results`:`${visible.length} of ${filtered.length} results`
  $('.results').innerHTML=visible.map(p=>`<a ${projectLink(p)}><strong>${p.name}<br><span class="labLink">${formatOf(p)}</span></strong><span>${v===7?`${p.intro||p.subject}<em>${p.stack.join(' · ')}</em>`:p.subject}</span><small class="discipline">${p.domain} <i>/</i> ${p.field}</small>${ne}</a>`).join('')||`<p>No matches. Change a filter or clear the search.</p>`
  $('.expand').hidden=filtered.length<=6
  $('.expand').textContent=expanded?'Show fewer':'Show all '+filtered.length+' results'
}
$('.expand').onclick=()=>{
  const previous=$$('.results a').length
  expanded=!expanded
  list()
  if(expanded)$$('.results a')[previous]?.focus()
  else{
    archiveSearch.focus({preventScroll:true})
    $('#Archive').scrollIntoView()
  }
}
archiveSearch.oninput=()=>{expanded=false;list()}
list()


const portfolioTitle=document.title
let current=null,studyPosition=null
const closeButton='<button class="close" aria-label="Close">×</button>'
function paintDialog(html){
  panel.innerHTML=closeButton+html
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  panel.querySelector('.close').focus({preventScroll:true})
}
const studyGroups=[
  ['agentops','evallab','strata','relay','mesh','fabric','harbor','incident-assistant'],
  ['access','recall','daily','forge'],
  ['feedback','callbench','fraudlens','tracegraph'],
  ['downrange','coil','descent','resonance'],
  ['pitchvision','touchline','flowcam'],
  ['orbitwatch','transit','meridian','fireline'],
  ['signal','quantlab','fieldwork'],
  ['apexlab','splitline'],
  ['querydesk','dispatch','current'],
  ['day-planner','money-planner']
]
function showCase(p){
  current=p
  document.title=p.name+' | '+portfolioTitle
  const inStory=$('#story')?.open
  const group=studyGroups.find(ids=>ids.includes(p.id))
  const next=group&&find(group[(group.indexOf(p.id)+1)%group.length])
  const caption=p.id==='fraudlens'?'Evaluation screenshot':['splitline','descent','evallab'].includes(p.id)?'Earlier screenshot':'Screenshot'
  const image=p.images.Overview
  const overview=image?`<a class="shot" href="media/${image}" target="_blank" rel="noopener">
    <span><small>${caption}</small>Full image ${ne}</span><img src="media/${image}" alt="${p.name} ${caption.toLowerCase()}"></a>`:''
  paintDialog(`<section class="reader"><small>${p.name} · ${topic(p)} · ${formatOf(p)}</small><h2 id="dialogTitle">${p.title}</h2><p>${p.intro}</p>${projectLinks(p)}${comparison(p)}${skills(p)}
  <div class="notes">
    <div><h3>Architecture</h3><p>${p.decision}</p><small>${p.mode}</small></div>
    <div><h3>Technical trade-off</h3><p>${p.technical}</p></div>
    <div><h3>Product trade-off</h3><p>${p.product}</p></div>
  </div>
  ${overview}
  <div class="readerend"><button data-close>${inStory?'Back to story':'Return to portfolio'}</button>${inStory||!next?'':goCase(next,'Related · '+next.name)}</div></section>`)
  if(inStory)panel.querySelector('.close').setAttribute('aria-label','Close study and return to story')
  if(p.id==='downrange'&&v===7)flightReview(panel.querySelector('.lab'))
  plot(p.id,0)
}
function closeDialog(){
  if(current){
    if(history.state?.study){
      history.back()
      return
    }
    history.replaceState(null,'',location.href.split('#')[0]+returnAnchor)
    current=null
    document.title=portfolioTitle
  }
  panel.close()
}
function mobileMenu(){
  paintDialog(`<section class="mobileMenu"><h2 id="dialogTitle">${home}</h2>${['Projects','Archive','Experience','About','Contact'].map(k=>btn((k==='Archive'?'Project archive':k)+ne,k,'')).join('')}${cv}</section>`)
}
let returnAnchor=''
function navigate(){
  const hash=location.hash
  const p=hash.startsWith('#case/')&&find(hash.slice(6))
  if(p){showCase(p);return}
  if(panel.open)panel.close()
  document.title=portfolioTitle
  current=null
  if(studyPosition!==null&&hash===returnAnchor){
    window.scrollTo({top:studyPosition,behavior:'instant'})
    studyPosition=null
    return
  }
  studyPosition=null
  const target=document.getElementById(hash.slice(1))
  returnAnchor=target?hash:''
  if(target)target.focus({preventScroll:true})
}
window.addEventListener('hashchange',navigate)
panel.addEventListener('cancel',e=>{e.preventDefault();closeDialog()})
document.addEventListener('click',e=>{
  if(e.target===panel||e.target.closest('.close,[data-close]'))return closeDialog()
  const study=e.target.closest('a[href^="#case/"]')
  if(study&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault()
    if(current)history.replaceState(history.state,'',study.hash)
    else{
      studyPosition=scrollY
      history.pushState({study:true},'',study.hash)
    }
    navigate()
    return
  }
  const b=e.target.closest('button')
  if(!b)return
  const {choose:pos,open}=b.dataset
  if(pos!==undefined){
    choose(+pos)
    if(v===7&&e.detail&&innerWidth<=670){
      const preview=$('.projectInfo')
      if(preview.getBoundingClientRect().top>innerHeight*.56)preview.scrollIntoView({behavior:canMove()?'smooth':'instant',block:'center'})
    }
  }
  if(b.hasAttribute("data-chart"))plot(current.id,+b.dataset.chart)
  if(b.hasAttribute('data-reset')){
    resetArchive()
    archiveSearch.focus()
  }
  if(open){
    if(open==='Menu')return mobileMenu()
    if(panel.open)closeDialog()
    const id=open==='Work'?'Projects':open
    if(location.hash==='#'+id)document.getElementById(id).scrollIntoView()
    else location.hash=id
  }
})
navigate()
if(returnAnchor)document.getElementById(returnAnchor.slice(1)).scrollIntoView({behavior:'instant'})
