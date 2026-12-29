(()=>{
  const pages=chapters.map(([id])=>document.getElementById(id))
  const rail=document.createElement('nav')
  rail.className='chapterRail'
  rail.setAttribute('aria-label','Portfolio chapters')
  rail.innerHTML=`<div class="railMark">${aa}<span>Adhityan Arvind</span></div>
    ${chapters.map(([id,label],i)=>`<a href="#${id}" aria-label="${label}"><i>${num(i)}</i><span>${label}</span></a>`).join('')}
    <div class="railLinks">${cv}${socials.slice(0,2).map(([label,url])=>external(label,url)).join('')}</div>`
  const mobile=document.createElement('button')
  mobile.className='chapterButton'
  mobile.setAttribute('aria-haspopup','dialog')
  mobile.onclick=()=>$('.smallmenu').click()
  document.body.append(rail,mobile)
  rail.onpointerleave=()=>rail.classList.remove('dismissed')
  rail.onfocusin=()=>rail.classList.remove('dismissed')
  const stops=[...rail.querySelectorAll(':scope > a')]
  pages.forEach((el,i)=>{
    const label=el.querySelector('.heading small')
    if(label)label.textContent=num(i)+' / '+({Projects:'Case studies',Archive:'Directory'}[el.id]||chapters[i][1])
  })
  const opening=document.createElement('div')
  opening.className='opening'
  page.before(opening)
  opening.append(page,scene)
  const compact=matchMedia('(max-width:800px)')
  const face=$('.cover .face')
  const print=$('.negative img')
  const floating=document.createElement('img')
  floating.src=face.src
  floating.alt=''
  floating.className='travelPrint'
  document.body.append(floating)

  let positions=[],maxScroll=0,source,destination,windowBox,active=-1,frame=0
  const clamp=v=>Math.max(0,Math.min(1,v))
  const smooth=t=>t*t*(3-2*t)
  const mix=(a,b,t)=>a+(b-a)*t
  let height=0
  function measure(){
    const top=page.getBoundingClientRect()
    const about=scene.getBoundingClientRect()
    positions=pages.map(el=>el.getBoundingClientRect().top+scrollY)
    positions[0]=0
    positions[1]=top.height
    maxScroll=Math.max(1,document.documentElement.scrollHeight-innerHeight)
    height=Math.min(innerHeight,top.height)
    opening.style.setProperty('--run',height+'px')
    opening.style.setProperty('--pin',height-top.height+'px')
    const relative=(el,box,offset=0)=>{
      const rect=el.getBoundingClientRect()
      return {x:rect.left,y:rect.top-box.top+offset,w:rect.width,h:rect.height}
    }
    source=relative(face,top,height-top.height)
    destination=relative(print,about)
    windowBox=relative($('.negative'),about)
    floating.style.width=source.w+'px'
    paint()
  }
  function developCover(){
    const remaining=positions[1]-scrollY
    const t=1-remaining/height

    const mobile=compact.matches
    const edge=windowBox.y+windowBox.h
    if(!canMove()||t<=0||t>=1||source.y<0||!source.w||!destination.w||(mobile&&edge>=height)){
      document.body.classList.remove('developing')
      return
    }
    const move=smooth(clamp(t/(mobile ? .58 : .66)))
    const reveal=mobile ? smooth(clamp((t-.58)/.15)) : smooth(clamp((t-.78)/.17))
    document.body.classList.add('developing')
    if(mobile){
      const iris=smooth(clamp(t/.34))
      page.style.setProperty('--title',1-smooth(clamp(t/.18)))
      const travel=height-edge
      const slide=travel*smooth(clamp((t-.18)/.64))
      page.style.setProperty('--lift',-slide+'px')
      page.style.setProperty('--cut',t<.18 ? '-80px' : edge+slide+'px')
      scene.style.setProperty('--rise',travel-slide+'px')
      scene.style.setProperty('--iris',iris*80+'%')
      scene.style.setProperty('--finish',move===1 ? 1 : 0)
    }else{
      page.style.setProperty('--lift',(height-remaining)+'px')
      scene.style.setProperty('--lift',-remaining+'px')
      scene.style.setProperty('--rise',(1-move)*34+'px')
      page.style.setProperty('--fade',1-smooth(clamp(t/.29)))
      scene.style.setProperty('--fade',smooth(clamp((t-.17)/.28)))
      scene.style.setProperty('--ink',smooth(clamp((t-.29)/.30)))
      scene.style.setProperty('--finish',smooth(clamp((t-.66)/.12)))
    }
    scene.style.setProperty('--reveal',reveal)
    page.style.setProperty('--touch',mobile||t<.22?'auto':'none')
    scene.style.setProperty('--touch',t<(mobile ? .58 : .45) ? 'none' : 'auto')
    const x=mix(source.x,destination.x,move)
    const settle=source.y<windowBox.y?smooth(clamp(t/.3)):move
    const y=mix(source.y,destination.y,settle)
    const h=mix(source.h,destination.h,move)
    const scale=h/source.h
    const crop=mobile ? smooth(clamp(t/.22)) : smooth(clamp((t-.04)/.34))
    const edges=[windowBox.y-y,x+source.w*scale-windowBox.x-windowBox.w,
      y+h-windowBox.y-windowBox.h,windowBox.x-x]
    floating.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale})`
    floating.style.clipPath='inset('+edges.map(v=>Math.max(0,v)*crop/scale+'px').join(' ')+')'
    if(mobile){
      floating.style.opacity=move===1 ? 0 : 1
      floating.style.filter=`grayscale(${1-move}) contrast(${1.15-move*.15})`
      const bottom=100*(1-Math.max(0,edges[2])*crop/h)
      const feather=30*(1-smooth(clamp((t-.08)/.13)))
      floating.style.maskImage=`linear-gradient(black ${bottom-feather}%,transparent ${bottom}%)`
    }else{
      floating.style.opacity=1-reveal
      floating.style.filter=`grayscale(1) contrast(${1.15+move*.05})`
      floating.style.maskImage=`linear-gradient(90deg,black ${67+move*34}%,transparent ${91+move*14}%)`
    }
  }
  function paint(){
    frame=0
    developCover()
    const progress=clamp(scrollY/maxScroll)
    const current=progress>.998?pages.length-1:Math.max(0,positions.findLastIndex(y=>y<=scrollY+innerHeight*.4))
    if(current!==active){
      active=current
      stops.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
      mobile.innerHTML=`<i>${num(current)}</i><span>${chapters[current][1]}</span><span class="menuWord">Menu</span><b></b>`
      mobile.setAttribute('aria-label','Open menu, current section '+chapters[current][1])
    }
    for(const el of [rail,mobile]){
      el.classList.toggle('present',scrollY>positions[1]-.4*innerHeight)
      el.style.setProperty('--progress',progress)
    }
  }
  function schedule(){
    if(!frame)frame=requestAnimationFrame(paint)
  }
  function go(target){
    const idx=pages.indexOf(target)
    if(idx<0)return
    if(panel.open)panel.close()
    if(target.id==='Archive')resetArchive()
    const story=$('#story')
    if(story?.open){
      story.close()
      if(target.id==='Expertise')target.querySelector('.domainTabs button').click()
    }
    if((target===scene||target===page)&&!$('.proofs button:first-child[aria-pressed=true]'))selectPortrait(0)
    if(location.hash!=='#'+target.id)history.pushState(null,'','#'+target.id)
    navigate()
    window.scrollTo({top:positions[idx],behavior:canMove()?'smooth':'instant'})
  }
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button||event.ctrlKey||event.shiftKey||event.metaKey||event.altKey)return
    const link=event.target.closest('a[href^="#"],button[data-open]')
    if(!link)return
    const target=document.getElementById(link.dataset.open||link.hash?.slice(1))
    if(!pages.includes(target))return
    event.preventDefault()
    event.stopPropagation()
    if(rail.contains(link)&&event.detail)rail.classList.add('dismissed')
    if(link.classList.contains('coverImpact'))$('.roleList button').click()
    go(target)
  },true)
  document.addEventListener('focusin',event=>{
    if(!document.body.classList.contains('developing')||!event.target.matches(':focus-visible'))return
    if(page.contains(event.target))window.scrollTo({top:0,behavior:'instant'})
    if(scene.contains(event.target))window.scrollTo({top:positions[1],behavior:'instant'})
  })
  const observer=new ResizeObserver(measure)
  observer.observe(document.body)
  pages.forEach(el=>observer.observe(el))
  for(const event of ['resize','pageshow'])window.addEventListener(event,measure)
  window.addEventListener('scroll',schedule,{passive:true})
  reduced.addEventListener('change',schedule)
  face.addEventListener('load',measure)
  document.fonts.ready.then(measure)
  measure()
  const initial=pages.findIndex(el=>location.hash==='#'+el.id)
  if(initial>=0)window.scrollTo({top:positions[initial],behavior:'instant'})
})()
