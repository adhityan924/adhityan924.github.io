const portfolioFlow=(()=>{
  const q=s=>document.querySelector(s)
  const html=document.documentElement
  const preference=matchMedia('(prefers-reduced-motion: reduce)')
  const cover=q('#home,#top')
  const scene=q('#Explore')
  const canMove=()=>!preference.matches&&!html.classList.contains('paused')&&!cover.matches('.paused,.still')
  const sheets=[...document.querySelectorAll('#Explore,#content>section,main>.chapter,body>footer#contact')]
  const names={Explore:scene?.dataset.chapter||'Explore',Experience:'Career',Expertise:'Systems',Projects:'Projects',Archive:'Index',About:'About',Contact:'Contact',work:'Work',experience:'Career',about:'About',contact:'Contact'}
  const panels=[cover,...sheets]
  const number=n=>String(n+1).padStart(2,'0')
  const sections=sheets.map((el,i)=>{
    el.classList.add('leaf')
    if(cover.classList.contains('v7')){
      const heading=el.querySelector('.heading small')
      if(heading)heading.textContent=heading.textContent.replace(/^\d+/,number(i))
    }
    const edge=document.createElement('nav')
    edge.className='folioEdge'
    edge.setAttribute('aria-label',names[el.id]+' chapter navigation')
    const first=Math.min(Math.max(0,i-1),sheets.length-3)
    edge.innerHTML=`<a href="#${cover.id}" class="monogram">Cover</a>`+
      sheets.map((page,j)=>`<a href="#${page.id}" aria-label="${names[page.id]}" ${sheets.length>4&&(j<first||j>first+2)?'class="wide"':''} ${j===i?'aria-current="location"':''}><span>${number(j)}</span><b>${names[page.id]}</b></a>`).join('')
    el.prepend(edge)
    return {el,edge}
  })
  const positions=[]
  let frame=0
  function measure(){
    for(const [i,el] of panels.entries()){
      let top=0
      for(let node=el;node;node=node.offsetParent)top+=node.offsetTop
      positions[i]=top
    }
    paint()
  }
  function paint(){
    frame=0
    const height=innerHeight
    const moving=canMove()
    sections.forEach(({el,edge},i)=>{
      const prev=panels[i]
      const y=positions[i+1]-scrollY
      const travel=Math.min(height,positions[i+1]-positions[i])
      const depth=moving?Math.min(1,Math.max(0,1-y/travel)):0
      const near=y<height&&y>0
      if(depth>0&&depth<1){
        prev.style.setProperty('--shrink',1-.084*depth)
        prev.style.setProperty('--shade',depth*.42)
        prev.classList.add('receding')
      }else if(prev.classList.contains('receding')){
        prev.classList.remove('receding')
      }
      if(near||el.hasAttribute('data-rising')){
        el.toggleAttribute('data-rising',near&&moving)
        edge.style.setProperty('--arrive',near&&moving?Math.min(1,(height-y)/Math.min(310,height*.48)):1)
      }
    })
  }
  function schedule(){
    if(!frame)frame=requestAnimationFrame(paint)
  }
  const observer=new ResizeObserver(measure)
  for(const panel of panels)observer.observe(panel)
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',measure)
  window.addEventListener('pageshow',measure)
  preference.addEventListener('change',schedule)
  const motionObserver=new MutationObserver(schedule)
  for(const el of [cover,html])motionObserver.observe(el,{attributes:true,attributeFilter:['class']})
  measure()

  let subject
  function clearSubject(){
    subject?.style.removeProperty('view-transition-name')
    subject=null
    html.classList.remove('returning')
  }
  let running
  function change(from,to,update,reverse=false){
    if(running){
      running.skipTransition()
      clearSubject()
      running=null
    }
    if(!canMove()||!document.startViewTransition){update();return}
    const name='subject'
    const source=from&&from.getBoundingClientRect()
    const carry=source&&source.bottom>0&&source.top<innerHeight&&to
    if(carry){subject=from;from.style.viewTransitionName=name}
    html.classList.toggle('returning',reverse)
    const transition=document.startViewTransition(()=>{
      if(transition!==running)return
      if(carry)from.style.removeProperty('view-transition-name')
      update()
      if(carry){subject=to;to.style.viewTransitionName=name}
    })
    running=transition
    transition.finished.then(()=>{
      if(transition!==running)return
      clearSubject()
      running=null
    })
  }
  const subjects={
    2:['.folioPrint','.foldMap'],
    3:['.helix [data-pos="0"] img','.board0 img'],
    5:['.race','.planView'],
    6:['.desktop figure','.workstation'],
    7:['.cover.inColor .colorLayer,.cover:not(.inColor) .face','.lightbox']
  }
  function visit(el){
    if(location.hash!=='#'+el.id)history.pushState(null,'','#'+el.id)
    if(q('#content'))navigate()
    else route()
    window.scrollTo({top:positions[panels.indexOf(el)],behavior:'instant'})
    paint()
    if(!el.hasAttribute('tabindex'))el.tabIndex=-1
    el.focus({preventScroll:true})
  }
  function transfer(reverse=false){
    const pair=subjects[v]?.map(q)||[]
    const target=reverse?cover:scene
    if(reverse)pair.reverse()
    if(v===1&&!reverse){
      visit(scene)
      animateScene(scene,[{opacity:.2,scale:1.07},{opacity:1,scale:1}],550)
      return
    }
    change(pair[0],pair[1],()=>{
      visit(target)
      if(v===3&&!reverse&&canMove()){
        const start=getComputedStyle(q('.board0')).translate
        scene.querySelectorAll('.plane:not(.board0)').forEach((plane,i)=>{
          plane.animate([{translate:start},{translate:getComputedStyle(plane).translate}],{
            duration:620,delay:240+i*65,fill:'backwards',easing:'cubic-bezier(.19,.85,.24,1)'
          })
        })
      }
    },reverse)
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
    const a=e.target.closest('a[href^="#"],button[data-open]')
    if(!a||!a.closest('.folioEdge,.byline,.base,header,.mobileMenu,.mobileLinks,.sceneLink,.actions'))return
    const id=a.dataset.open||a.hash?.slice(1)
    const target=document.getElementById(id==='Work'?'Projects':id)
    if(!panels.includes(target))return
    e.preventDefault()
    e.stopPropagation()
    if(Math.abs(positions[panels.indexOf(target)]-scrollY)<1&&!a.closest('dialog'))return
    if(target===cover&&scene?.contains(a))return transfer(true)
    const reverse=positions[panels.indexOf(target)]<scrollY
    change(null,null,()=>visit(target),reverse)
  },true)
  if(location.hash&&panels.some(el=>'#'+el.id===location.hash)){
    window.scrollTo({top:positions[panels.findIndex(el=>'#'+el.id===location.hash)],behavior:'instant'})
    paint()
  }
  return {openScene:()=>transfer(),canMove}
})()
