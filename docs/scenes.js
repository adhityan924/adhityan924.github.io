const scene=document.createElement('section')
scene.id='About'
if(location.hash==='#Explore')history.replaceState(null,'','#About')
scene.tabIndex=-1
root.before(scene)
const canMove=()=>!reduced.matches&&!page.classList.contains('paused')
function animateScene(el,frames,duration=550){
  if(canMove())return el.animate(frames,{duration,easing:'cubic-bezier(.19,.85,.24,1)'})
}
function connectButtons(buttons,render){
  function select(i,activated=false){
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    render(i,activated)
  }
  buttons.forEach((button,i)=>{
    button.onclick=event=>select(i,event.isTrusted)
    button.onkeydown=e=>{
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key]
      if(!step)return
      e.preventDefault()
      const index=(i+step+buttons.length)%buttons.length
      select(index,true)
      buttons[index].focus({preventScroll:true})
    }
  })
  select(0)
  return select
}
const sceneLink=(href,label)=>`<a class="sceneLink" href="#${href}">${label} ${ne}</a>`
