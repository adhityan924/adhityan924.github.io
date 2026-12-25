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
  function measure(){
    document.body.classList.remove('developing')
    positions=pages.map(el=>el.getBoundingClientRect().top+scrollY)
    maxScroll=Math.max(1,document.documentElement.scrollHeight-innerHeight)
    const relative=(el,top)=>{
      const rect=el.getBoundingClientRect()
      return {x:rect.left,y:rect.top+scrollY-top,w:rect.width,h:rect.height}
    }
    source=relative(face,Math.max(0,positions[1]-innerHeight))
    destination=relative(print,positions[1])
    windowBox=relative($('.negative'),positions[1])
    paint()
  }
  function developCover(){
    const height=Math.min(innerHeight,positions[1])
    const remaining=positions[1]-scrollY
    const t=1-remaining/height
    if(!sheet.hidden&&t>=.49)setPrints(false,false)
    if(!canMove()||t<=0||t>=.999||!source.w||!destination.w){
      document.body.classList.remove('developing')
      return
    }
    const move=smooth(clamp((t-.02)/.72))
    const reveal=smooth(clamp((t-.16)/.41))
    const finish=smooth(clamp((t-.72)/.24))
    document.body.classList.add('developing')
    page.style.setProperty('--lift',(height-remaining)+'px')
    page.style.setProperty('--fade',1-smooth(clamp(t/.48)))
    scene.style.setProperty('--lift',-remaining+'px')
    scene.style.setProperty('--fade',reveal)
    scene.style.setProperty('--ink',smooth(clamp((t-.25)/.4)))
    scene.style.setProperty('--finish',finish)
    scene.style.setProperty('--rise',(1-move)*62+'px')
    page.style.setProperty('--touch',t<.49?'auto':'none')
    scene.style.setProperty('--touch',t<.49?'none':'auto')
    const x=mix(source.x,destination.x,move)
    const y=mix(source.y,destination.y,move)
    const w=mix(source.w,destination.w,move)
    const h=mix(source.h,destination.h,move)
    const crop=smooth(clamp((t-.22)/.52))
    const edges=[0,1-(windowBox.x+windowBox.w-destination.x)/destination.w,
      1-(windowBox.y+windowBox.h-destination.y)/destination.h,(windowBox.x-destination.x)/destination.w]
    floating.style.transform=`translate3d(${x}px,${y}px,0) scale(${w/source.w},${h/source.h})`
    floating.style.width=source.w+'px'
    floating.style.clipPath='inset('+edges.map(v=>Math.max(0,v)*crop*100+'%').join(' ')+')'
    floating.style.opacity=1-finish
    floating.style.filter=`grayscale(${cover.classList.contains('inColor')?0:1-move}) contrast(${1.15-move*.15})`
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
    if($('#story')?.open)$('#story').close()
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
    go(target)
  },true)
  document.addEventListener('focusin',event=>{
    if(!document.body.classList.contains('developing')||!event.target.matches(':focus-visible'))return
    if(page.contains(event.target))window.scrollTo({top:0,behavior:'instant'})
    if(scene.contains(event.target))window.scrollTo({top:positions[1],behavior:'instant'})
  })
  const observer=new ResizeObserver(measure)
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
