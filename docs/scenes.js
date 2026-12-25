const scene=document.createElement('section')
scene.id='Explore'
scene.tabIndex=-1
root.before(scene)
const canMove=()=>!reduced.matches&&!page.classList.contains('paused')
function animateScene(el,frames,duration=550){
  if(canMove())return el.animate(frames,{duration,easing:'cubic-bezier(.19,.85,.24,1)'})
}
function mountScene(label,markup,enter,entry=page.querySelector('.primary')){
  scene.setAttribute('aria-label',label)
  scene.innerHTML=markup
  entry.removeAttribute('data-open')
  entry.innerHTML=enter+' '+arrow
  entry.onclick=()=>enterScene()
  if(location.hash==='#Explore')navigate()
  if(returnAnchor)document.getElementById(returnAnchor.slice(1)).scrollIntoView({behavior:'instant'})
}
function enterScene(){
  portfolioFlow.openScene()
}
function connectButtons(buttons,render){
  function select(i){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    render(i)
  }
  buttons.forEach((button,i)=>{
    button.onclick=()=>select(i)
    button.onkeydown=e=>{
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key]
      if(!step)return
      e.preventDefault()
      const index=(i+step+buttons.length)%buttons.length
      select(index)
      buttons[index].focus({preventScroll:true})
    }
  })
  select(0)
  return select
}
const sceneLink=(href,label)=>`<a class="sceneLink" href="#${href}">${label} ${ne}</a>`
