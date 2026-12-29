const cover=$('.cover')
$('.face').insertAdjacentHTML('afterend',`<img class="face colorLayer" alt="" src="media/portrait-1800.png">
  <div class="lens" aria-hidden="true"></div>
`)
function paintLens(event){
  if(event.pointerType==='touch'||reduced.matches||event.target!==cover){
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
cover.onpointerleave=()=>cover.classList.remove('inspecting')

const negatives=[
 ['About Adhi','I’m Adhi','I’ve spent over four years building software, from banking systems to AI agents. As a forward deployed engineer, I work at the intersection of product, engineering and customer needs.\nI think AI will bring software engineers closer to customers. If AI saves me an afternoon of coding, I want to spend it watching a customer try the prototype. That’s when I find out what I missed.','Experience','See my experience','bay','Adhi'],
 ['AI infrastructure','Engineer','At work, I build agents that investigate security alerts. In Relay, my own model server, I tested how scheduling and caching affect the wait for a reply.','case/relay','Inside Relay','silicon','AI'],
 ['F1 racing','Race fan','I follow Formula 1 for the strategy. At Monza, Norris trailed Piastri after two sectors. I built Splitline to see where he made up the time.','case/splitline','Compare sector times','speed','F1'],
 ['Space','Explorer','I wanted to see where a nearby asteroid was coming from. OrbitWatch puts its predicted path and distance from Earth on the same clock.','case/orbitwatch','Compare close approaches','space','Space']
]
scene.setAttribute('aria-label','About me')
scene.innerHTML=`<div class="darkroom">
  <div class="lightbox">
    <div class="negative"><div class="photoBackdrop"></div><img src="media/portrait-1800.png" alt="Adhityan Arvind"></div>
    <div class="positive" aria-hidden="true"><div class="photoBackdrop"></div><img src="media/portrait-1800.png" alt=""></div>
    <div class="reticle" aria-hidden="true"></div>
    <span class="filmGuide" aria-hidden="true">${arrow}${arrow}</span>
    <input type="range" min="0" max="100" value="${matchMedia('(max-width:800px)').matches?82:62}" aria-label="Reveal photograph in color">
    <div class="filmLabel"><span></span><span>Drag to compare</span></div>
  </div>
  <div class="filmCopy">
    <div class="kicker">02 / About me</div><div class="exposure" aria-live="polite"></div>
    <div class="contactStrip"><p id="frameHint">Four sides of me. <strong>Pick a frame.</strong></p>
    <div class="proofs" role="group" aria-labelledby="frameHint">${negatives.map(([tag,,,,,key,caption])=>`<button class="${key}" aria-label="${tag}"><i class="photoBackdrop"></i><small>${caption}</small></button>`).join('')}</div></div>
  </div>
</div>
<div class="bioDetails">
  <div><small>Off the clock</small><h3>Beyond the keyboard.</h3>
  <p>I love public speaking. My favorite part is helping someone else get past stage fright. On weekends, I’m usually working on my tennis backhand or second-guessing a Formula 1 pit stop.</p>
  <a class="offTrack" href="#case/splitline">Compare qualifying laps at Monza ${ne}</a></div>
  <div><small>Education</small>${schools.map(([name,study,when])=>`<div class="school"><div>${name}<span>${study}</span></div><time>${when}</time></div>`).join('')}</div>
</div>`
const exposure=$('.exposure'),lightBox=$('.lightbox'),revealSlide=$('.lightbox input')
function develop(){
  lightBox.style.setProperty('--division',revealSlide.value+'%')
  revealSlide.setAttribute('aria-valuetext',revealSlide.value+'% color')
}
revealSlide.oninput=develop
develop()

lightBox.onpointerdown=event=>{
  if(!event.isPrimary||event.button!==0)return
  const {left,width}=lightBox.getBoundingClientRect()
  const handle=event.target.closest('.filmGuide')
  const offset=handle ? event.clientX-left-width*revealSlide.valueAsNumber/100 : 0
  let dragging=!!handle
  lightBox.setPointerCapture(event.pointerId)
  lightBox.onpointermove=lightBox.onpointerup=point=>{
    if(point.pointerId!==event.pointerId)return
    if(!dragging&&point.type==='pointermove'){
      const dx=Math.abs(point.clientX-event.clientX)
      if(dx<5||dx<Math.abs(point.clientY-event.clientY))return
      dragging=true
    }
    revealSlide.valueAsNumber=(point.clientX-left-offset)*100/width
    develop()
  }
  lightBox.onlostpointercapture=point=>{
    if(point.pointerId!==event.pointerId)return
    lightBox.onpointermove=lightBox.onpointerup=lightBox.onlostpointercapture=null
  }
}
const frames=$$('.proofs button')
if(canMove()){
  const hint=new IntersectionObserver(([entry])=>{
    if(entry.intersectionRatio<.8)return
    hint.disconnect()
    if(!canMove()||$('.proofs').matches(':focus-within'))return
    frames.forEach((button,i)=>button.animate([
      {translate:'0 0'},{translate:'0 -5px'},{translate:'0 0'}
    ],{duration:440,delay:i*95,easing:'ease-in-out'}))
  },{threshold:.8})
  hint.observe($('.proofs'))
}
const selectPortrait=connectButtons(frames,(i,activated)=>{
  const [subject,title,copy,target,action,key]=negatives[i]
  lightBox.className='lightbox '+key
  $('.filmLabel span').textContent='AA / 35 MM  ·  '+num(i)
  exposure.innerHTML=`<small>Frame ${num(i)} / ${subject}</small><h2>${title}<i>.</i></h2><p>${copy.replace('\n','</p><p>')}</p>${sceneLink(target,action)}`
  if(activated){
    const strip=$('.contactStrip').getBoundingClientRect()
    const delta=Math.min(exposure.getBoundingClientRect().bottom+16-innerHeight,strip.top-56)
    const remaining=document.body.classList.contains('developing')?page.offsetHeight-scrollY:0
    const distance=remaining+Math.max(0,delta)
    if(distance>0)window.scrollBy({top:distance,behavior:canMove()?'smooth':'instant'})
    animateScene($('.positive'),[{opacity:0},{opacity:1}],650)
  }
  animateScene(exposure,[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0'}])
})
