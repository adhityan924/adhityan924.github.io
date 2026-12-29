const v=Number(document.querySelector("main").className.slice(1))
const page = document.querySelector('main')
const panel = document.querySelector('dialog')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const resume = 'https://drive.google.com/viewerng/viewer?url=https%3A%2F%2Fadhityan924.github.io%2FAdhityan_FDE_Final.pdf'
const github = 'https://github.com/adhityan924'
const arrow = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const ne = `<i class="ne">${arrow}</i>`
const aa = '<svg class="aa" viewBox="0 0 53 36" fill="currentColor" aria-hidden="true"><path d="M0 34 17 2h8l-3.7 7L8.2 34zm13 0L30 2h6l17 32h-9L33 12 21 34zm12 0 5-9h7l5 9z"/></svg>'
const menu = '<button class="smallmenu" data-open="Menu">Menu</button>'
const btn = (name,target='Projects',cls='primary')=>`<button class="${cls}" data-open="${target}">${name}</button>`
const links = (items=['Projects','Experience','About'])=>`<nav>${items.map(i=>btn(i,i,'')).join('')}</nav>`
const contact = btn('Get in touch '+ne,'Contact','contact')
const cv = `<a class="cv" href="${resume}" target="_blank" rel="noopener">Résumé PDF ${ne}</a>`
const work = btn('Explore work '+arrow)
const tag = 'Forward Deployed Engineer'
const place = 'San Francisco, CA'
const home = 'Adhityan Arvind'
const stats = [['70%','Less triage time','Alaris'],['80%','Lower inference cost','Alaris'],['5M+','Customer profiles','Deutsche Bank']]
const proof = stats.map(([n,label])=>`<button data-open="Experience"><b>${n}</b>${label}</button>`).join('')
const repositories = [
  ['CredAI','AI credit insights and cash flow analysis for web and iOS.','CredAI'],
  ['Academic Knowledge Graph','A document agent that maps the relationships in academic papers.','AcademicPaperAgent'],
  ['Audio Proctor','Real-time analysis of spoken exam content with Python and FastAPI.','AudioProctorSystem'],
  ['DoorDash Agent','Customer support answers grounded in product documentation.','DoorDashAgent'],
  ['LeetCode','Java algorithms and data structure exercises.','leetcode'],
  ['Voting systems','A blockchain voting prototype for the Microsoft CodeFundo hackathon.','MicrosoftCodeFundoProject'],
  ['One Hub for Farmers','A mobile tool for crop planning, weather and market prices.','OneHubSolutionForFarmers'],
  ['Gene expression analysis','Machine learning for biomarker discovery.','SEM'],
  ['Résumé Analyzer','Résumé analysis and feedback, currently in development.','resume-analyzer'],
  ['Hugging Face experiments','Experiments with transformers, PyTorch and language processing.','huggingfacecode'],
  ['Time series labeling','An agent for labeling patterns in multivariate data.','Multivariate-time-series-auto-labeling-agent']
]
const gallery = [['OrbitWatch','orbitwatch','Near-Earth asteroid tracking'],['Downrange','downrange','Reusable rocket landing simulation'],['QuantLab','quantlab','Market forecasting and model comparison'],['PitchVision','pitchvision','Computer vision and player tracking'],['TraceGraph','tracegraph','Transaction network analysis'],['Relay','relay','Comparing four scheduling policies on a CPU'],['Resonance','resonance','Interactive wave simulation']]
page.innerHTML = `<header><span class="brand">${aa} ${home}</span>${links(['Work','Experience','About'])}${btn('Contact '+ne,'Contact','contact')}${menu}</header>
<div class="cover"><h1>Adhityan</h1><img class="face" width="1800" height="1200" fetchpriority="high" alt="Adhityan Arvind" src="media/portrait-1800.png">
<section><div class="eyebrow"><i></i>${place}</div><h2>Forward<br>Deployed<br>Engineer<span>.</span></h2>${btn('Selected work '+arrow)}</section>
<aside><p></p><a class="coverImpact" href="#Experience"><strong>${stats[0][0]}</strong><span>less triage time at ${stats[0][2]}</span></a>${cv}</aside></div>
<footer class="stripFilm"></footer>`
page.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType==='touch')return
  page.style.setProperty('--x',e.clientX/innerWidth-.5)
  page.style.setProperty('--y',e.clientY/innerHeight-.5)
})
const stories=[
  ['2026 to present','Forward Deployed Engineer','San Francisco','Built autonomous investigation agents with security teams. Triage time fell from 22 minutes to under six. Prompt caching and context compression reduced inference cost by 80%.'],
  ['2025','AI Product Engineering Intern','Knex LLC · Remote','Built a lease extraction API and a search assistant that retrieved relevant passages in under 200 milliseconds.'],
  ['2021 to 2024','Software Development Engineer II','Deutsche Bank · Bangalore','Migrated a customer data platform to cloud microservices, supporting over five million profiles. Improved search with Spring Boot and Kafka.'],
  ['2019 to 2020','Product Intern','Goyotta Software Labs · Coimbatore','Led a team building crop recommendations and connected irrigation tools for farmers.']
]
