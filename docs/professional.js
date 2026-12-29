(()=>{
const nav=['About','Experience','Expertise','Archive']
const bar=page.querySelector('header')
const brand=bar.querySelector('.brand')
brand.innerHTML=`<span class="avatar"><img src="media/portrait-1800.png" alt=""></span>${home}`
bar.querySelector('nav').innerHTML=nav.map(item=>btn(item==='Archive'?'All projects':item,item,'')).join('')+(v===3?btn('Contact','Contact',''):'')
const menuButton=bar.querySelector('.smallmenu')
menuButton.removeAttribute('data-open')
menuButton.onclick=()=>paintDialog(`<section class="mobileMenu"><h2 id="dialogTitle">${home}</h2>
 ${chapters.map(([id,title])=>btn(title+ne,id,'')).join('')}<div class="menuLinks">${cv}${socials.slice(0,2).map(([name,url])=>external(name,url)).join('')}</div></section>`)

const copy={
  1:'I work with security teams to build AI agents that investigate alerts. I also build the infrastructure that runs them.',
  2:'I sit with security analysts to learn how they trace an alert. Then I build the tools they use to investigate it.',
  3:'I build AI agents for security teams and the model servers behind them.',
  5:'I build AI systems for security analysts. Off the clock, I use race telemetry to understand Formula 1 strategy.',
  6:'I build AI tools with security teams, from the first customer interview to the production rollout.',
  7:'I work with security analysts to build AI agents that investigate alerts.'
}
if(v===3){
  $('.hero h1').innerHTML='Adhityan<br>Arvind<span>.</span>'
  $('.hero h1').insertAdjacentHTML('afterend',`<p class="value">${copy[v]}</p>`)
}else{
  $(v===7?'.cover aside p':'.hero p').textContent=copy[v]
}
if(v===6)$('.hero h1 em').textContent='Adhityan Arvind.'
if(v===7)$('.cover h1').setAttribute('aria-label',home)

const roles=[
  [v===7?'Alaris':'Security AI','San Francisco','Jan 2026 to present','22 min to under 6 min','per alert','I work directly with security analysts, from the first customer interview to deployment. My agents gather evidence for review, cutting triage from 22 minutes to under six.','Prompt caching and context compression cut inference costs by 80%, to under $2 per investigation.'],
  ['K-Nex','Remote','Jun to Aug 2025','<200 ms','semantic query time','I built a retrieval assistant for thousands of legal documents. Teams could search by meaning and get answers through a FastAPI service.','I also turned lease terms into structured data, cutting manual legal review by 90%.'],
  ['Deutsche Bank','Bangalore','Jul 2021 to Jul 2024','5M+','customer profiles supported','I helped move a customer data platform to cloud microservices. A Spring Boot search service cut lookups from 15 seconds to five.','Kafka and Elasticsearch handled more than 17 million records per day. Risk analysts saw query times fall from eight seconds to two.'],
  ['Goyotta Software Labs','Coimbatore','Dec 2019 to Apr 2020','30%','improvement in crop recommendation accuracy','I led an intern team building tools for farmers. We paired a decision tree with government agricultural data to recommend crops.','We connected soil moisture sensors to a mobile app so farmers could manage irrigation remotely.']
]
const career=$('#Experience')
career.innerHTML=head('01 / Experience','Where I’ve worked',cv)+`<div class="impact">${stats.map(([number,label,company])=>`<div><b>${number}</b><span>${label}<small>${company}</small></span></div>`).join('')}</div>
<div class="careerGrid">
 <div class="roleList">${roles.map(([name,city,date],i)=>`<button aria-controls="roleDetail"><span>${name}<small>${city} · ${date}</small></span>${arrow}</button>`).join('')}</div>
 <div id="roleDetail" aria-live="polite"></div>
</div>`
connectButtons($$('.roleList button'),i=>{
  const [name,,date,metric,unit,task,result]=roles[i]
  const box=$('#roleDetail')
  const highlight=metric.replace('<','&lt;')
  box.innerHTML=`<small class="roleDate">${name} · ${date}</small><div class="roleOutcome">${highlight} <span>${unit}</span></div><h3>${stories[i][1]}</h3><p>${task}</p><p>${result}</p>`
  animateScene(box,[{opacity:.35,translate:'0 10px'},{opacity:1,translate:'0'}],340)
})

const domains=[
  ['AI agents','agentops',['Support ticket','Route request','Check source','Human review'],'When the agent cannot back a claim with evidence, approval stops. I designed the handoff so a support engineer can inspect the source before sending a reply.'],
  ['LLM inference','relay',['Requests','Scheduler','KV cache','Token stream'],'On a local CPU, I compared four scheduling policies. Continuous batching delivered 20.11 on-time completions per second at 36 requests per second, versus 13.33 for static batching.'],
  ['Distributed systems','mesh',['Prompt','Coordinator','CPU workers','Recovery'],'I stopped a worker during generation. The surviving pipeline rebuilt its cache from committed tokens. All eight recorded outputs matched the unsplit decoder on the same host.'],
  ['Machine learning','fieldwork',['Bike rentals','Time split','Five models','90-day test'],'I tested five forecasting approaches. A ridge model reduced one-day error by 31.4% against last week’s count. At three days, repeating last week won validation.'],
  ['Retrieval','strata',['Manuals','Chunking','Retrieval','Reranking'],'I changed the way four manuals were split, then tested the same 16 questions. Keeping sections together found every expected passage after reranking.'],
  ['Fine-tuning','callbench',['Define tools','Write examples','Tune Qwen','Grade calls'],'I compared prompting with fine-tuning on 48 finance requests. Small adapters got five more calls exactly right than six worked examples. The biggest failure was guessing missing details.'],
  ['Reinforcement learning','downrange',['Flight state','Decision','Reward','Stress test'],'I compared how different controllers brake on the same simulated descents. Harder conditions erased most of the advantage over a simple fixed choice.'],
  ['Infrastructure','fabric',['Model layout','GPU memory','Fit check','Time estimate'],'I modeled two layouts on eight GPUs. One lowered estimated peak memory from 87.64 to 69.46 GB. The simulation still estimated 64 seconds to the slowest first token.']
]
const decisions=[
  ['What did the customer ask, and what evidence is available?', 'Which tool can answer this request?', 'Does the source support the proposed reply?', 'Can the reviewer verify every claim before sending?'],
  ['How often do new prompts arrive?', 'Can a waiting prompt join as soon as another one finishes?', 'How much context can stay in memory for the next token?', 'How many requests finish before their deadline?'],
  ['Which tokens must both versions process?', 'Where do the decoder layers split?', 'What happens when a worker stops mid-request?', 'Does the recovered output match the unsplit decoder?'],
  ['How many rentals should we expect tomorrow?', 'Which observations were available at prediction time?', 'Which method wins at each forecast horizon?', 'Does it beat last week’s count on unseen days?'],
  ['Which manuals can this reader see?', 'Should a passage stop at a word limit or a section boundary?', 'Do keywords or meaning find the right text?', 'Does reading the question and passage together improve the first result?'],
  ['What information does each tool need?', 'When should the model ask for more details?', 'Which weights should learn the output format?', 'Did it get the tool and every value right?'],
  ['How fast is the booster falling?', 'How much braking should the controller apply?', 'What happens when fuel costs more?', 'Does the policy hold up in gusts?'],
  ['How are the layers divided across eight devices?', 'Which device holds the most state?', 'Does each stage fit within its memory budget?', 'How long could a user wait for the first token?']
]
const marks=[
  'M19 24l12-6m-7 9 12-6m-7 9 12-6',
  'M18 24h8l5-6h10m-15 6 5 6h10',
  'M20 21l10-5 10 5-10 5zm0 5 10 5 10-5',
  'M19 24l8 4 13-10'
]
function model(j){
  const tile='M4 24 30 11 56 24 30 37Z'
  return `<svg class="diagram" viewBox="0 0 60 54" aria-hidden="true">
    <path d="${tile}" transform="translate(0,12)"/><path d="${tile}" transform="translate(0,6)"/>
    <g><path d="${tile}"/><path d="${marks[j]}" fill="none" stroke-width="2"/></g></svg>`
}
const expertise=document.createElement('section')
expertise.id='Expertise'
expertise.tabIndex=-1
expertise.innerHTML=head('02 / Technical expertise','How I build',external('GitHub',github))+`<p class="principle">When I sit with a security analyst, I ask which decisions they’d trust an agent to make and what evidence they’d want to see first.</p><div class="domainTabs">${domains.map(([name])=>`<button aria-controls="workbench">${name}</button>`).join('')}</div>
 <div id="workbench" aria-live="polite"></div>`
const selectDomain=connectButtons([...expertise.querySelectorAll('.domainTabs button')],i=>{
  const [,id,steps,decision]=domains[i]
  const project=find(id)
  const bench=expertise.querySelector('#workbench')
  bench.innerHTML=`<div class="pipeline" aria-label="System flow">
    ${steps.map((step,j)=>`<div><button aria-controls="question">${model(j)}${step}</button></div>`).join('')}
    </div>
    <p id="question"></p>
    <div class="engineering"><div><small>${project.name} / ${project.mode}</small><h3>${project.title}</h3>
    <p>${decision}</p>${skills(project)}${goCase(project,'Compare results')}</div>
    <a class="evidenceShot" href="#case/${id}">${photo(project)}</a></div>`
  connectButtons([...bench.querySelectorAll('.pipeline button')],j=>{
    bench.querySelector('#question').textContent=decisions[i][j]
  })
  bench.querySelector('img').loading='eager'
  animateScene(bench,[{opacity:.3,translate:'0 14px'},{opacity:1,translate:'0'}],400)
})
if(v!==7)selectDomain(({1:2,2:3,3:1,5:4,6:0})[v])

root.prepend(career,expertise)
if(v!==7)expertise.after(scene)
const tabs=expertise.querySelector('.domainTabs')
const marker=document.createElement('i')
tabs.append(marker)
function alignTab(){
  const target=tabs.querySelector(':focus-visible')||tabs.querySelector('button:hover')||tabs.querySelector('[aria-pressed=true]')
  marker.style.width=target.offsetWidth+'px'
  marker.style.transform='translate('+target.offsetLeft+'px,'+(target.offsetTop+target.offsetHeight)+'px)'
}
for(const action of ['pointerover','pointerleave','focusin','focusout','click']){
  tabs.addEventListener(action,()=>requestAnimationFrame(alignTab))
}
new ResizeObserver(alignTab).observe(tabs)
alignTab()
$('#Projects .heading small').textContent=v===5?'03 / Monza · 2024':'03 / Projects'
$('#Archive .heading small').textContent='04 / Project directory'
$('#Contact .heading small').textContent='06 / Contact'
$('#Contact .heading').insertAdjacentHTML('afterend','<p class="hello">Have a customer problem you want to solve together?</p>')
if(returnAnchor)document.getElementById(returnAnchor.slice(1)).scrollIntoView({behavior:'instant'})
})()
