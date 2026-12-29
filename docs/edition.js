(()=>{
  const header=document.querySelector('main header')
  const personal=!!document.querySelector('#home')
  const search=document.createElement('button')
  search.className='findStudy'
  search.setAttribute('aria-label','Find a project')
  search.setAttribute('aria-keyshortcuts','/')
  search.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg><kbd>/</kbd>'
  header.querySelector('nav').after(search)
  document.addEventListener('keydown',e=>{
    if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]'))return
    e.preventDefault()
    search.click()
  })
  search.onclick=()=>{
    if(personal){location.hash='directory';return}
    paintDialog(`<section class="finder"><h2 id="dialogTitle">Find a project</h2>
      <input type="search" placeholder="Name, technology or topic" aria-label="Find a project">
      <div class="matches"></div><button data-open="Archive">All projects ${arrow}</button></section>`)
    const field=panel.querySelector('input')
    const matches=panel.querySelector('.matches')
    const suggested=['relay','agentops','strata','mesh'].map(find)
    field.oninput=()=>{
      const term=field.value.trim().toLowerCase()
      const hits=term?allRows.filter(p=>matchesStudy(p,term)):suggested
      matches.innerHTML=hits.map(p=>`<a ${projectLink(p)}>${p.images?.Overview?photo(p):''}<span>${p.name}<small>${topic(p)}${p.repo?' · GitHub':''}</small></span>${ne}</a>`).join('')||'<p role="status">No projects found. Try a project name or a tool like Python.</p>'
      matches.scrollTop=0
    }
    field.oninput()
    field.focus()
    panel.querySelector('.finder').onkeydown=e=>{
      const items=[field,...matches.querySelectorAll('a')]
      const i=items.indexOf(e.target)
      if(i<0)return
      if(e.key==='Enter'&&e.target===field&&!e.isComposing){
        e.preventDefault()
        items[1]?.click()
        return
      }
      if(!['ArrowUp','ArrowDown'].includes(e.key))return
      e.preventDefault()
      items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
    }
  }

  const sky=document.querySelector('.portal,.constellation')
  if(sky){
    const routes=personal?['M36 35Q58 23 62 48T44 61','M65 41Q66 58 51 62T38 49','M50 68Q33 62 38 45T59 42']:
      ['M29 21Q58 11 74 35T56 75','M82 35Q88 61 65 71T26 50','M17 61Q10 38 39 28T74 50','M62 80Q28 87 24 55T56 27']
    sky.insertAdjacentHTML('afterbegin',`<svg class="flightPaths" viewBox="0 0 100 100" aria-hidden="true">${routes.map(d=>`<path d="${d}" pathLength="1"/>`).join('')}</svg>`)
    const points=sky.querySelectorAll('.star,.beacon')
    points.forEach((el,i)=>{
      const id=personal?el.dataset.id:primaryIds[i]
      const path=sky.querySelectorAll('.flightPaths path')[i]
      const peek=document.createElement('span')
      peek.className='peekStudy'
      peek.setAttribute('aria-hidden','true')
      peek.innerHTML=`<img src="media/${id}.jpg" alt="">`
      el.append(peek)
      const update=()=>path.classList.toggle('lit',el.matches(':hover,:focus-visible'))
      for(const event of ['pointerenter','pointerleave','focus','blur'])el.addEventListener(event,update)
    })
    if(!personal){
      document.querySelectorAll('.v1 footer [data-open]').forEach((b,i)=>{
        b.addEventListener('click',()=>{
          const index=i===2?2:0
          const job=document.querySelectorAll('.roleList button')[index]
          if(job)job.click()
          else document.querySelectorAll('.timeline details').forEach((d,j)=>d.open=j===index)
        })
      })
    }
  }
  if(personal)return
  if($('.dock')){
    $('.dock').innerHTML=`<strong>Recents</strong>${['agentops','strata','relay'].map((id,i)=>`<a href="#case/${id}" style="--folder:${['#ff985f','#88c3ff','#9bdd96'][i]}">${folder}${find(id).name}</a>`).join('')}`
  }
  if($('.stripFilm')){
    $('.stripFilm').innerHTML=`<strong>Open a study</strong>${primaryIds.slice(0,4).map((id,i)=>`<a href="#case/${id}"><i>${num(i)}</i><img src="media/${id}.jpg" alt="">${find(id).name}</a>`).join('')}`
  }
  if($('.reel')){
    const rail=document.createElement('div')
    rail.className='frames'
    rail.innerHTML=gallery.map(([name,id],i)=>`<button aria-label="Show ${name}"><img src="media/${id}.jpg" alt=""></button>`).join('')
    $('.reel').before(rail)
    const markers=[...rail.children]
    markers.forEach((b,i)=>b.onclick=()=>rotate(i))
    const mark=()=>markers.forEach((b,i)=>b.setAttribute('aria-pressed',active===i))
    new MutationObserver(mark).observe($('#featured'),{childList:true})
    mark()
  }
  if($('.paperScroll')){
    const note=$('.pitch i')
    note.outerHTML=`<svg class="inkMark" viewBox="0 0 156 51" aria-hidden="true"><path d="M4 35C61 11 142 6 130 15S32 33 39 39Q128 24 149 31" pathLength="1"/></svg>`
  }
})()
