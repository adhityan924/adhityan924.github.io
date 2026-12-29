(()=>{
const nav=['About','Experience','Expertise','Archive']
const bar=page.querySelector('header')
const brand=bar.querySelector('.brand')
brand.innerHTML=`<span class="avatar"><img src="media/portrait-1800.png" alt=""></span>${home}`
bar.querySelector('nav').innerHTML=nav.map(item=>btn(item==='Archive'?'All projects':item==='About'?'About me':item,item,'')).join('')+(v===3?btn('Contact','Contact',''):'')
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
  7:'I work with customers to build AI they can trust and control.'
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
  ['Knex LLC','Remote','Jun to Aug 2025','<200 ms','to retrieve relevant passages','I built a search assistant that let legal teams describe a clause in plain language and find it across thousands of documents.','I also built a FastAPI service that extracted lease terms into structured JSON, cutting manual legal review by 90%.'],
  ['Deutsche Bank','Bangalore','Jul 2021 to Jul 2024','5M+','customer profiles supported','I helped move a customer data platform to cloud microservices. A Spring Boot search service cut lookups from 15 seconds to five.','Kafka and Elasticsearch handled more than 17 million records per day. Risk analysts saw query times fall from eight seconds to two.'],
  ['Goyotta Software Labs','Coimbatore','Dec 2019 to Apr 2020','30%','improvement in crop recommendation accuracy','I led an intern team building tools for farmers. We paired a decision tree with government agricultural data to recommend crops.','We connected soil moisture sensors to a mobile app so farmers could manage irrigation remotely.']
]
const career=$('#Experience')
career.innerHTML=head('01 / Experience','Where I’ve worked',cv)+`<div class="impact">${stats.map(([number,label,company])=>`<div><b>${number}</b><span>${label}<small>${company}</small></span></div>`).join('')}</div>
<div class="careerGrid">
 <div class="roleList">${roles.map(([name,city,date],i)=>`<button aria-controls="roleDetail"><span>${name}<small>${city} · ${date}</small></span>${arrow}</button>`).join('')}</div>
 <div id="roleDetail" aria-live="polite"></div>
</div>`
connectButtons($$('.roleList button'),(i,activated)=>{
  const [name,,date,metric,unit,task,result]=roles[i]
  const box=$('#roleDetail')
  const highlight=metric.replace('<','&lt;')
  box.innerHTML=`<small class="roleDate">${name} · ${date}</small><div class="roleOutcome">${highlight} <span>${unit}</span></div><h3>${stories[i][1]}</h3><p>${task}</p><p>${result}</p>`
  if(activated&&innerWidth<=800){
    box.scrollIntoView({behavior:canMove()?'smooth':'instant',block:'nearest'})
  }
  animateScene(box,[{opacity:.35,translate:'0 10px'},{opacity:1,translate:'0'}],340)
})

const domains=[
  ['AI agents','agentops',['Support ticket','Route request','Check source','Human review'],'A quote can be accurate and still answer the wrong question. I built a human review step so the reviewer can compare the draft with its source. When the manual has no answer, the system blocks approval and offers escalation.'],
  ['AI evaluation','evallab',['Baseline','Error checks','Human review','Adoption'],'I tested two ways to answer questions from manuals. Adding keyword search and reranking raised the score from 13 to 21 passes on the same 21 questions. Median response time rose by 38 ms. I’d use that result to start a pilot and see whether people actually save time.'],
  ['LLM inference','relay',['Requests','Scheduler','KV cache','Token stream'],'On a local CPU, I compared four scheduling policies. Continuous batching delivered 20.11 on-time completions per second at 36 requests per second, versus 13.33 for static batching.'],
  ['Distributed systems','mesh',['Prompt','Coordinator','CPU workers','Recovery'],'I stopped a worker during generation. The surviving pipeline rebuilt its cache from committed tokens. All eight recorded outputs matched the unsplit decoder on the same host.'],
  ['Machine learning','fieldwork',['Bike rentals','Time split','Five models','90-day test'],'I tested five forecasting approaches. A ridge model reduced one-day error by 31.4% against last week’s count. For three-day forecasts, using the previous week’s count gave the lowest validation error.'],
  ['Retrieval','strata',['Manuals','Chunking','Search','Reranking'],'I changed the way four manuals were split, then tested the same 16 questions. With sections kept intact, the top reranked passage contained the expected phrase for all 16 questions.'],
  ['Fine-tuning','callbench',['Define tools','Write examples','Tune Qwen','Grade calls'],'I compared prompting with fine-tuning on 48 finance requests. With LoRA adapters, Qwen got 34 calls exactly right, up from 29 with six examples in the prompt. It failed all eight clarification cases.'],
  ['Reinforcement learning','downrange',['Flight state','Decision','Reward','Stress test'],'I compared how different controllers brake on the same simulated descents. Harder conditions erased most of the advantage over a simple fixed choice.'],
  ['Infrastructure','fabric',['Model layout','GPU memory','Fit check','Time estimate'],'I modeled two layouts on eight GPUs. One lowered estimated peak memory from 87.64 to 69.46 GB. Even with that layout, the last request waited about 64 seconds for its first token in the simulation.']
]
const decisions=[
  ['A customer asks how long a prompt can be. An incorrect limit could make their next request fail.',
   'The prompt limit is a documented rule. The planner searches the manual and asks the model to quote the relevant passage.',
   'The model’s quote failed verification. The system recovered the sentence about the 256-token limit directly from the manual.',
   'The reviewer checks that the limit applies to the customer’s question before approving the draft. The local app records the decision without sending a reply.'],
  ['I ran both systems on the same questions. A correct result could be a supported answer or a refusal when the manuals had no answer.',
   'The new system correctly declined all five unsupported questions, up from two. It also passed every case the original system got right.',
   'A reviewer can inspect both answers and their sources side by side. Disagreeing with a score leaves the original test result intact.',
   'In a pilot, I’d track how many first-time users return the next week, then compare time per task and correction rates with the previous workflow.'],
  ['The load test sends short and long prompts to a local GPT-2 server at two different request rates.',
   'Continuous batching fills each free slot immediately. A long answer can keep streaming while a new prompt joins.',
   'The prefix cache reuses attention keys and values for identical leading tokens. Sharing 48 of 51 prompt tokens cut the first-token wait from 15.8 to 9.09 ms.',
   'The HTTP stream sends updated text and elapsed time after every token. The benchmark also checks the gaps between tokens.'],
  ['Eight prompts produce 184 tokens per run. Each layout receives the same workload.',
   'The coordinator assigns a prompt to the pipeline with the smaller total output budget so far.',
   'Each pipeline uses two workers. Each worker runs six GPT-2 layers and keeps its own attention cache.',
   'After a failure, the surviving pipeline replays the prompt and saved tokens. With the same scheduler, a worker failure increased median generation time by 224.4 ms.'],
  ['The target is the total number of daily rentals. Station-level demand needs a different dataset.',
   'I chose models on earlier dates and saved the final 90 days for testing.',
   'The selection changes with the forecast horizon. At three days, repeating last week beat the more complex alternatives in validation.',
   'The next-day model missed by 995 rentals per day on average, compared with 1,451 for the weekly baseline.'],
  ['Strata masks common sensitive patterns and filters passages by role before ranking. A local role selector demonstrates the filter.',
   'With the same reranker, splitting by section found the right passage first on 16 questions. Fixed windows got 15.',
   'BM25 scores term matches. MiniLM embeds text for semantic search. Reciprocal rank fusion combines positions in both lists.',
   'A second model scores up to 20 passages against the question. First-place hits rose from 13 to 16 on this test.'],
  ['Each tool defines the arguments it accepts. The grader checks names, types and values without making a real call.',
   'Six examples gave Qwen the right tool on 37 of 48 requests. Eight of those calls had argument errors.',
   'LoRA trains low-rank adapter matrices while keeping the base weights frozen. The experiment used 260 training requests and 48 test requests.',
   'The tuned model got 34 complete calls right. It failed all eight tests that required asking for missing information.'],
  ['The simulator tracks descent speed, sideways drift, tilt and rotation as the booster approaches the pad.',
   'Direct policy search tunes thrust and steering. In a separate test, neural policies choose a braking profile once per second while steering stays fixed.',
   'With equal fine-tuning budgets, the higher fuel penalty reduced mean burn per stress attempt from 542.2 to 477.3 kg. Landings fell from 159 to 154 out of 200.',
   'On training seed 4182, PPO landed 27 of 200 stress flights versus 26 for fixed profile A. The ranking varied across seeds.'],
  ['The simulator compares two replicas with two GPUs per stage against one replica with four GPUs per stage.',
   'Each device needs memory for weights, cached attention keys and values, and runtime overhead.',
   'The two-way split exceeded the memory budget, so the simulator withheld its timing estimate.',
   'With four GPUs per stage, the last of 128 long prompts waited an estimated 63.89 seconds for its first token.']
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
expertise.innerHTML=head('02 / Technical expertise','How I build','')+`<p class="principle">I start with a customer’s workflow. With a CEO or product lead, I define what better looks like, such as faster replies without more errors. With engineers, I turn past failures into tests. To earn trust, I show people the evidence and let them overrule the AI. Then I check whether they keep using it and spend less time on rework.</p><div class="domainTabs">${domains.map(([name])=>`<button aria-controls="workbench">${name}</button>`).join('')}</div>
 <div id="workbench" aria-live="polite"></div>`
const selectDomain=connectButtons([...expertise.querySelectorAll('.domainTabs button')],i=>{
  const [,id,steps,decision]=domains[i]
  const project=find(id)
  const bench=expertise.querySelector('#workbench')
  const imageLabel=id==='evallab'?'Earlier screenshot':'Screenshot'
  bench.innerHTML=`<div class="pipeline" aria-label="System flow">
    ${steps.map((step,j)=>`<div><button aria-controls="stepResult">${model(j)}${step}</button></div>`).join('')}
    </div>
    <p id="stepResult"></p>
    <div class="engineering"><div><small>${project.name} / ${project.mode}</small><h3>${project.title}</h3>
    <p>${decision}</p>${skills(project)}${goCase(project,'Compare results')}</div>
    <a class="evidenceShot" target="_blank" rel="noopener" href="media/${project.images.Overview}" aria-label="${imageLabel} of ${project.name}">${photo(project)}<span>${imageLabel} ${ne}</span></a></div>`
  connectButtons([...bench.querySelectorAll('.pipeline button')],j=>{
    bench.querySelector('#stepResult').textContent=decisions[i][j]
  })
  bench.querySelector('img').loading='eager'
  animateScene(bench,[{opacity:.3,translate:'0 14px'},{opacity:1,translate:'0'}],400)
})
if(v!==7){
  const initial={1:'mesh',2:'fieldwork',3:'relay',5:'strata',6:'agentops'}[v]
  selectDomain(domains.findIndex(([,id])=>id===initial))
}

root.prepend(career,expertise)
if(v!==7)expertise.after(scene)
const tabs=expertise.querySelector('.domainTabs')
const marker=document.createElement('i')
tabs.append(marker)
function alignTab(){
  const target=tabs.querySelector('[aria-pressed=true]')
  marker.style.width=target.offsetWidth+'px'
  marker.style.transform='translate('+target.offsetLeft+'px,'+(target.offsetTop+target.offsetHeight)+'px)'
}
new MutationObserver(alignTab).observe(tabs,{subtree:true,attributeFilter:['aria-pressed']})
new ResizeObserver(alignTab).observe(tabs)
alignTab()
$('#Projects .heading small').textContent=v===5?'03 / Monza · 2024':'03 / Projects'
$('#Archive .heading small').textContent='04 / Project directory'
$('#Contact .heading small').textContent='06 / Contact'
$('#Contact .heading').insertAdjacentHTML('afterend','<p class="hello">Have a customer problem you want to solve together?</p>')
if(returnAnchor)document.getElementById(returnAnchor.slice(1)).scrollIntoView({behavior:'instant'})
})()
