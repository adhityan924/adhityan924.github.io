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
 ['San Francisco','I’m Adhi','I’ve spent over four years building software, from banking systems to AI agents. Today I work at the intersection of product, engineering and customer needs.\nAs AI makes it faster to write code, I think more of an engineer’s job is figuring out what’s worth building. That’s why I sit with security analysts at Alaris. Together, we decide what an agent can handle and when a person should step in.','Experience','See my experience','bay'],
 ['AI infrastructure','Engineer','I build agents that investigate alerts. Then I work on the less visible part of the job, making the models behind those agents faster and cheaper to run.','case/relay','Inside Relay','silicon'],
 ['Formula 1','Race fan','I follow Formula 1 for the strategy. With Splitline, I can stop two laps at the same corner and see which driver brakes first.','case/splitline','Compare two laps','speed'],
 ['Orbital mechanics','Explorer','I wanted to see where a nearby asteroid was coming from. OrbitWatch puts its predicted path and distance from Earth on the same clock.','case/orbitwatch','Track an asteroid','space']
]
scene.setAttribute('aria-label','About me')
scene.innerHTML=`<div class="darkroom">
  <div class="lightbox">
    <div class="negative"><div class="photoBackdrop"></div><img src="media/portrait-1800.png" alt="Adhityan Arvind"></div>
    <div class="positive" aria-hidden="true"><div class="photoBackdrop"></div><img src="media/portrait-1800.png" alt=""></div>
    <div class="reticle" aria-hidden="true"></div>
    <span class="filmGuide" aria-hidden="true">${arrow}${arrow}</span>
    <input type="range" min="0" max="100" value="62" aria-label="Reveal photograph in color">
    <div class="filmLabel"><span></span><span>Drag to reveal color</span></div>
  </div>
  <div class="filmCopy">
    <div class="kicker">02 / About me</div><div class="exposure" aria-live="polite"></div>
    <div class="contactStrip"><p>Choose a frame to meet another side of me.</p>
    <div class="proofs">${negatives.map(([tag,,,,,key],i)=>`<button class="${key}" aria-label="${tag}"><i class="photoBackdrop"></i><small>${num(i)}</small></button>`).join('')}</div></div>
  </div>
</div>
<div class="bioDetails">
  <div><small>Off the clock</small><h3>Beyond the keyboard.</h3>
  <p>I love helping people get past stage fright. On weekends, I’m usually working on my tennis backhand or second-guessing a Formula 1 pit stop.</p>
  <a class="offTrack" href="#case/splitline">Compare two laps at Monza ${ne}</a></div>
  <div><small>Education</small>${schools.map(([name,study,when])=>`<div class="school"><div>${name}<span>${study}</span></div><time>${when}</time></div>`).join('')}</div>
</div>`
const exposure=$('.exposure'),lightBox=$('.lightbox'),revealSlide=$('.lightbox input')
function develop(){
  lightBox.style.setProperty('--division',revealSlide.value+'%')
  revealSlide.setAttribute('aria-valuetext',revealSlide.value+'% color')
}
revealSlide.oninput=()=>{
  develop()
}
develop()
connectButtons($$('.proofs button'),i=>{
  const [subject,title,copy,target,action,key]=negatives[i]
  lightBox.className='lightbox '+key
  $('.filmLabel span').textContent='AA / 35 MM  ·  '+num(i)
  exposure.innerHTML=`<small>Frame ${num(i)} / ${subject}</small><h2>${title}<i>.</i></h2><p>${copy.replace('\n','</p><p>')}</p>${sceneLink(target,action)}`
  if(scene.contains(document.activeElement)&&document.activeElement.matches('.proofs button')&&lightBox.getBoundingClientRect().top<44){
    window.scrollTo({top:page.offsetHeight,behavior:canMove()?'smooth':'instant'})
  }
  animateScene($('.positive'),[{opacity:0},{opacity:1}],650)
  animateScene(exposure,[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0'}])
})
