const cover=$('.cover')
$('.face').insertAdjacentHTML('afterend',`<img class="face colorLayer" alt="" src="media/portrait.png">
  <div class="lens" aria-hidden="true"></div>
  <div class="portraitControls">
    <button class="colorMode" aria-pressed="false">Color</button>
    <button class="sheetMode" aria-expanded="false" aria-controls="contactSheet">Project prints</button>
  </div>
  <div id="contactSheet" hidden>${primaryIds.map((id,i)=>`<a href="#case/${id}" style="--print:${i}">${art([2,0,1,3][i])}<b>${num(i)} / ${find(id).name} ${ne}</b></a>`).join('')}</div>`)
const color=$('.colorMode'),prints=$('.sheetMode'),sheet=$('#contactSheet')
function paintLens(event){
  if(!sheet.hidden||reduced.matches||event.target!==cover||cover.classList.contains('inColor')){
    cover.classList.remove('inspecting')
    return
  }
  const rect=$('.colorLayer').getBoundingClientRect()
  const box=cover.getBoundingClientRect()
  const u=event.clientX-rect.left,v=event.clientY-rect.top
  if(u<rect.width*.26||u>rect.width*.76||v<0||v>rect.height){
    cover.classList.remove('inspecting')
    return
  }
  cover.style.setProperty('--px',u+'px')
  cover.style.setProperty('--py',v+'px')
  cover.style.setProperty('--cx',event.clientX-box.left+'px')
  cover.style.setProperty('--cy',event.clientY-box.top+'px')
  cover.classList.add('inspecting')
}
cover.onpointermove=paintLens
cover.onpointerdown=paintLens
cover.onpointerleave=()=>cover.classList.remove('inspecting')
color.onclick=()=>{
  cover.classList.remove('inspecting')
  color.setAttribute('aria-pressed',cover.classList.toggle('inColor'))
}
function setPrints(open){
  sheet.hidden=!open
  prints.setAttribute('aria-expanded',open)
  prints.textContent=open?'Hide prints':'Project prints'
  if(!open)prints.focus({preventScroll:true})
}
prints.onclick=()=>setPrints(sheet.hidden)
cover.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!sheet.hidden)setPrints(false)
})
sheet.querySelectorAll('a').forEach((link,i)=>link.addEventListener('click',()=>choose(i)))

const negatives=[
 ['San Francisco','I’m Adhi','I build software alongside the people who use it. At Alaris, that means sitting with security analysts to see how they decide which alerts need attention.','Experience','See my experience','bay'],
 ['AI infrastructure','Engineer','I build agents that investigate alerts. Then I work on the less visible part of the job, making the models behind those agents faster and cheaper to run.','case/relay','Inside Relay','silicon'],
 ['Formula 1','Race fan','I follow Formula 1 for the strategy. With Splitline, I can stop two laps at the same corner and see which driver brakes first.','case/splitline','Compare two laps','speed'],
 ['Orbital mechanics','Explorer','I wanted to see where a nearby asteroid was coming from. OrbitWatch puts its predicted path and distance from Earth on the same clock.','case/orbitwatch','Track an asteroid','space']
]
scene.dataset.chapter='Profile'
mountScene('About me in four photographs',`<div class="darkroom">
  <div class="lightbox">
    <div class="negative"><div class="photoBackdrop"></div><img src="media/portrait.png" alt="Adhityan Arvind"></div>
    <div class="positive" aria-hidden="true"><div class="photoBackdrop"></div><img src="media/portrait.png" alt=""></div>
    <div class="reticle" aria-hidden="true"></div>
    <span class="filmGuide" aria-hidden="true">${arrow}${arrow}</span>
    <input type="range" min="0" max="100" value="41" aria-label="Reveal photograph in color">
    <div class="filmLabel"><span></span><span>Drag to reveal color</span></div>
  </div>
  <div class="filmCopy">
    <div class="exposure" aria-live="polite"></div>
    <div class="contactStrip"><p>Choose a frame to meet another side of me.</p>
    <div class="proofs">${negatives.map(([tag,,,,,key],i)=>`<button class="${key}" aria-label="${tag}"><i class="photoBackdrop"></i><small>${num(i)}</small></button>`).join('')}</div></div>
  </div>
</div>`,'Develop film')
const filmEntry=$('.cover .primary')
filmEntry.setAttribute('aria-describedby','filmHint')
filmEntry.insertAdjacentHTML('afterend',`<a id="filmHint" href="#Explore">Scroll to explore ${arrow}</a>`)
$('#filmHint').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  enterScene()
}
const exposure=$('.exposure'),lightBox=$('.lightbox'),revealSlide=$('.lightbox input')
function develop(){
  lightBox.style.setProperty('--division',revealSlide.value+'%')
  revealSlide.setAttribute('aria-valuetext',revealSlide.value+'% color')
}
let lastWheel=-Infinity,stopAt=Infinity
window.addEventListener('wheel',event=>{
  if(event.ctrlKey||event.deltaY<=0||event.defaultPrevented||document.querySelector('dialog[open]')){
    lastWheel=-Infinity
    return
  }
  if(event.timeStamp-lastWheel>150){
    const next=[scene,$('#Experience')].find(el=>el.getBoundingClientRect().top>innerHeight*.35)
    stopAt=next?scrollY+next.getBoundingClientRect().top:Infinity
  }
  lastWheel=event.timeStamp
  const unit=[1,18,innerHeight][event.deltaMode]
  if(event.cancelable&&scrollY+event.deltaY*unit>=stopAt){
    event.preventDefault()
    if(scrollY<stopAt)window.scrollTo({top:stopAt,behavior:reduced.matches?'instant':'smooth'})
  }
},{passive:false})
function exposeOnScroll(){
  const top=lightBox.getBoundingClientRect().top
  if(top<0)return
  const progress=1-top/innerHeight
  if(progress<=0)return
  revealSlide.value=canMove()?Math.min(64,Math.round(12+progress*68)):41
  develop()
}
revealSlide.oninput=()=>{
  window.removeEventListener('scroll',exposeOnScroll)
  develop()
}
window.addEventListener('scroll',exposeOnScroll,{passive:true})
develop()
connectButtons($$('.proofs button'),i=>{
  const [subject,title,copy,target,action,key]=negatives[i]
  lightBox.className='lightbox '+key
  $('.filmLabel span').textContent='AA / 35 MM  ·  '+num(i)
  exposure.innerHTML=`<small>Frame ${num(i)} / ${subject}</small><h2>${title}<i>.</i></h2><p>${copy}</p>${sceneLink(target,action)}`
  animateScene($('.positive'),[{opacity:0},{opacity:1}],650)
  animateScene(exposure,[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0'}])
})
