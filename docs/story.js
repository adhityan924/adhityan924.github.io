(()=>{
  const roleNames=['Alaris','K-Nex','Deutsche Bank','Goyotta Software Labs']
  const jobMarks=['alaris.svg','knex.svg','deutsche.svg',null]
  const schoolMarks=['cmu.png','psg.png','sba.png']
  const mark=file=>file?`<img class="institution" alt="" src="media/marks/${file}">`:'<b class="institution" aria-hidden="true">G</b>'
  const palette=['#d1ff45','#afc5ff','#ff865e','#f5bddf']
  const work=[
    ['<6 min','Alert triage','I built investigation agents with security analysts. The agents gathered evidence. Analysts kept the final say.'],
    ['<200 ms','Semantic queries','I built a search assistant for legal teams. They could find a clause across thousands of documents by describing its meaning.'],
    ['5M+','Customer profiles','I helped move a banking platform to cloud microservices. A lookup that took 15 seconds came down to five.'],
    ['30%','Gain in crop accuracy','My team used a decision tree to recommend crops and soil moisture sensors to guide irrigation.']
  ]
  const releases=[
    ['agentops','I built a support agent that shows its sources. If it can’t back up a reply, the engineer can’t approve it.','#d1ff45'],
    ['strata','When a manual changes, what happens to the citations? I reuse unchanged embeddings and trace each answer to the new line numbers.','#efaeff'],
    ['relay','I ran four scheduling policies on one CPU. The tradeoff gets interesting when a new prompt arrives halfway through someone else’s answer.','#9ccaff'],
    ['orbitwatch','I put JPL’s predicted asteroid paths and the distance from Earth on one clock. Scrub forward to see a close approach.','#ff9265'],
    ['downrange','I scored thousands of simulated flights to teach a booster to land. On the same approach, it went from missing by 17.2 m to landing 9 cm from center.','#b7b5ff'],
    ['pitchvision','I mapped players from overhead footage onto a pitch and ranked passing lanes by the space defenders left open.','#ceff5a']
  ]
  $$('.roleList button,.timeline summary span').forEach((el,i)=>{
    if(el.matches('span')&&!i)el.textContent='Alaris · San Francisco'
    el.insertAdjacentHTML('afterbegin',mark(jobMarks[i]))
  })
  $$('.school').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',mark(schoolMarks[i])))
  const play=document.createElement('button')
  play.className='storyPlay'
  cover.append(play)
  const reader=document.createElement('dialog')
  reader.id='story'
  reader.setAttribute('aria-label','Adhityan Arvind, a portfolio in motion')
  document.body.append(reader)
  const label=t=>`<div class="caption">${t}</div>`
  const portrait=`<div class="portraitPrint"><div class="bay"><i class="photoBackdrop"></i></div><img width="1800" height="1200" src="media/portrait-1800.png" alt="Adhityan Arvind"></div>`
  const frames=[
    ['Introduction','filmIntro',8100,`<div class="copy">${label('San Francisco, CA')}<h2>Hi, I’m <br>Adhi<i>.</i></h2><p>I’m a forward deployed engineer. I work with customers to decide what to build, then write the code and see it through to launch.</p></div>${portrait}`],
    ['Background','filmSchool',5900,`<div class="copy">${label('Education')}<h2>Where I <br>learned<i>.</i></h2></div><div class="degrees">${schools.slice(0,2).map(([name,degree,date],i)=>`<div><div class="jobStamp">${mark(schoolMarks[i])}${label(date)}</div><h3>${name}</h3><p>${degree}</p></div>`).join('')}</div>`],
    ['Background','offDuty',7600,`<div class="copy">${label('A fun fact')}<h2>Off the <br>clock<i>.</i></h2><p>I love public speaking. The best part is helping someone else get over stage fright.</p><p>On weekends, I’m working on my tennis backhand or second-guessing a Formula 1 pit stop.</p><a href="#case/splitline">Compare two laps in Splitline ${ne}</a></div><div class="racePrint speed"><i class="photoBackdrop"></i><b>Monza / Splitline</b></div>`],
    ...work.map(([stat,metric,body],i)=>['Experience','job job'+i,i===0?8200:6500,`
      <div class="copy"><div class="jobStamp">${mark(jobMarks[i])}${label(stories[i][0]+' &nbsp; / &nbsp; '+['San Francisco','Remote','Bangalore','Coimbatore'][i])}</div>
      <h2>${roleNames[i]}<i>.</i></h2><h3>${stories[i][1]}</h3><p>${body}</p>
      <div class="jobReel">${roleNames.map((name,j)=>`<button data-frame="${j+3}" aria-pressed="${j===i}">${name.split(' ')[0]}</button>`).join('')}</div></div>
      <div class="metricArt"><canvas aria-hidden="true"></canvas><div>${!i?'<s>22 min</s>':''}<strong>${stat.replace('<','&lt;')}</strong>${label(metric)}</div></div>`,palette[i]]),
    ['Expertise','project',6900,`<div class="copy">${label('How I build')}<h2>Follow the<br>evidence<i>.</i></h2><p>I watch an analyst make a decision, then trace the steps back to the data. That’s how I decide what an agent can do and when a person needs to review it.</p><a href="#Expertise">Explore my approach ${ne}</a></div><figure class="screen"><img src="media/agentops.jpg" alt="AgentOps evidence review"><img src="media/agentops-phone.jpg" alt="Mobile review"></figure>`,'#ceff45'],
    ['Projects','contactPrints',5200,`<div class="reelPhotos">${[...releases.map(([id])=>id),'tracegraph','splitline','fieldwork','mesh'].map(id=>`<a href="#case/${id}" aria-label="${find(id).name}"><img src="media/${find(id).images.Overview}" alt=""><b>${find(id).name}</b></a>`).join('')}</div><h2>Selected <br>work<i>.</i></h2>`],
    ...releases.map(([id,desc,tint],i)=>{
      const project=find(id)
      return ['Projects','project',6800,`<div class="copy">${label(num(i)+' / '+num(releases.length-1)+' &nbsp; '+topic(project))}<h2>${project.name}<i>.</i></h2><p>${desc}</p><div class="filmStack">${project.stack.join(' · ')}</div>
        <a href="#case/${id}">Read the study ${ne}</a></div><figure class="screen"><img src="media/${project.images.Overview}" alt="${project.name} desktop"><img src="media/${project.images.Phone}" alt="${project.name} mobile"></figure>`,tint]
    }),
    ['All projects','filmSchool',5600,`<div class="copy">${label('Project archive')}<h2>Keep <br>exploring<i>.</i></h2><p>Search ${allRows.length} projects, from distributed inference to racing strategy.</p><a href="#Archive">Browse all projects ${ne}</a></div><div class="degrees">${['mesh','tracegraph','splitline'].map(id=>`<div><a href="#case/${id}"><h3>${find(id).name} ${ne}</h3><p>${find(id).title}</p></a></div>`).join('')}</div>`],
    ['Contact','outro',7300,`<div class="copy">${label('Adhityan Arvind / San Francisco')}<h2>Let’s <br>talk<i>.</i></h2><a class="address" href="mailto:${mail}">${mail} ${ne}</a><div class="links">${socials.slice(0,2).map(([k,url])=>external(k,url)).join('')}${cv}</div></div>${portrait}`]
  ]
  const seconds=Math.round(frames.reduce((total,f)=>total+f[2],0)/1000)
  play.innerHTML=`<i aria-hidden="true"></i>Play my story <span>${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}</span>`
  play.setAttribute('aria-haspopup','dialog')
  const chapters=[...new Set(frames.map(f=>f[0]))]
  const frameNames=['Introduction','Education','Off the clock',...roleNames,'How I build','Selected work',
    ...releases.map(([id])=>find(id).name),'All projects','Contact']
  reader.innerHTML=`<div class="filmStage"></div>
    <div class="filmHead"><b>Adhityan Arvind</b><div>${chapters.map(name=>`<button data-frame="${frames.findIndex(f=>f[0]===name)}">${name}</button>`).join('')}</div><button class="exitFilm">Exit story</button></div>
    <div class="filmFoot"><button class="transport"></button><select aria-label="Jump to a story chapter">${frameNames.map((name,i)=>`<option value="${i}">${num(i)} · ${name.replace(' Software Labs','')}</option>`).join('')}</select>
    <div class="tracks">${frameNames.map((name,i)=>`<button data-frame="${i}" aria-label="Frame ${i+1}, ${name}" title="${name}"><i></i></button>`).join('')}</div>
    <output></output><button class="backFrame" aria-label="Previous frame">${arrow}</button><button class="nextFrame" aria-label="Next frame">${arrow}</button></div>`
  const stage=reader.querySelector('.filmStage')
  const tracks=$$('#story .tracks button')
  const transport=$('#story .transport')
  const picker=$('#story select')
  const last=frames.length-1
  let index=0,elapsed=0,start=0,playing=false,raf,draw
  function weave(canvas,shape,tint){
    const ctx=canvas.getContext('2d')
    canvas.width=canvas.height=Math.min(1700,Math.max(700,innerWidth))
    const s=canvas.width/800
    ctx.setTransform(s,0,0,s,400*s,400*s)
    ctx.strokeStyle=tint
    return t=>{
      ctx.clearRect(-400,-400,800,800)
      const time=t*.00028
      for(let j=0;j<88;j++){
        const phase=j/88*Math.PI*2
        ctx.beginPath()
        ctx.globalAlpha=.4+.35*Math.cos(phase+time)
        ctx.lineWidth=1.15
        const n=[3,4,2,7][shape]
        for(let k=0;k<=180;k++){
          const a=k*Math.PI/90
          const wave=Math.sin(n*a+phase+time)
          const radius=261+46*wave+34*Math.cos(phase*2-time)+20*Math.cos((n+1)*a+time)
          const angle=a+.1*Math.cos(phase+time)
          ctx.lineTo(radius*Math.cos(angle),radius*Math.sin(angle))
        }
        ctx.closePath()
        ctx.stroke()
      }
    }
  }
  function dissolve(target){
    const face=$('.cover .face')
    if(reduced.matches||!face.naturalWidth||!target)return
    const moving=$('.travelPrint')
    const source=moving.getBoundingClientRect()
    const from=source.width?source:face.getBoundingClientRect(),to=target.getBoundingClientRect()
    if(matchMedia('(max-width:800px)').matches){
      const dx=from.x-to.x,dy=from.y-to.y
      target.animate([{maskSize:'100% 100%,100% 100%'},{maskSize:'100% 100%,100% 145%'}],
        {delay:575,duration:215,fill:'backwards'})
      target.animate([
        {transform:`translate3d(${dx}px,${dy}px,0) scale(${from.height/to.height})`},
        {transform:'none'}
      ],{duration:790,easing:'cubic-bezier(.4,0,.2,1)'})
      return
    }
    const surface=document.createElement('canvas')
    const ctx=surface.getContext('2d')
    if(!ctx)return
    const w=228,h=Math.round(w/1.5)
    surface.width=w
    surface.height=h
    ctx.drawImage(face,0,0,w,h)
    let rgba
    try{rgba=ctx.getImageData(0,0,w,h).data}catch{return}
    const bins=Array.from({length:16},()=>[])
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const offset=(y*w+x)*4
      if(rgba[offset+3]<100)continue
      const tone=rgba[offset+1]/255
      const angle=Math.random()*Math.PI*2
      const depth=.25+.65*tone+Math.random()*.4
      const speed=(.03+Math.random()*.36)*depth*innerHeight
      const a=x/w,b=y/h
      bins[Math.floor(tone*15)].push([from.x+a*from.width,from.y+b*from.height,to.x+a*to.width,to.y+b*to.height,speed*Math.cos(angle),speed*Math.sin(angle),depth])
    }
    surface.className='dust'
    surface.setAttribute('aria-hidden','true')
    surface.width=innerWidth
    surface.height=innerHeight
    reader.append(surface)
    const begin=performance.now()
    target.animate([{opacity:0,offset:0},{opacity:0,offset:.67},{opacity:1}],{duration:1700})
    function scatter(t){
      const f=Math.max(0,Math.min(1,(t-begin)/1700))
      if(f===1||!reader.open||!target.isConnected||target.closest('[inert]')||reduced.matches){surface.remove();return}
      const wave=Math.sin(Math.PI*f),p=f*f*(3-2*f)
      ctx.clearRect(0,0,surface.width,surface.height)
      ctx.globalAlpha=Math.min(1,(1-f)*5)*(1-.2*wave)
      bins.forEach((points,j)=>{
        ctx.fillStyle=j===14?'#d1ff45':`rgb(${j*17} ${j*17} ${j*17})`
        for(const [a,b,c,d,dx,dy,z] of points){
          const x=a+(c-a)*p+dx*wave,y=b+(d-b)*p+dy*wave
          const size=(from.width+(to.width-from.width)*p)/w*(.85-wave*z*.1)
          ctx.fillRect(x,y,size,size)
        }
      })
      requestAnimationFrame(scatter)
    }
    requestAnimationFrame(scatter)
  }
  function orbit(items){
    const compact=matchMedia('(max-width: 740px), (max-height: 510px)')
    let previous=0,angle=0
    return t=>{
      if(compact.matches||reduced.matches)return
      if(!items.some(a=>a.matches(':hover,:focus-visible')))angle+=(t-previous)*Math.PI/21000
      previous=t
      items.forEach((a,i)=>{
        const turn=angle+(i/items.length)*Math.PI*2
        const depth=Math.sin(turn)
        a.style.transform=`translate(-50%,-50%) translate(${Math.cos(turn)*38}vw, ${depth*28}vh) rotate(${7*Math.cos(turn)}deg) scale(${.91+depth*.15})`
      })
    }
  }
  function sync(){
    transport.textContent=elapsed>=frames[index][2]&&index===last?'Replay':playing?'Pause':'Play'
    reader.classList.toggle('stopped',!playing)
    $('#story output').textContent=num(index)+' / '+num(last)
    $('#story .backFrame').disabled=!index
    $('#story .nextFrame').disabled=index===last
    $$('#story .filmHead [data-frame]').forEach(b=>b.setAttribute('aria-pressed',frames[+b.dataset.frame][0]===frames[index][0]))
  }
  function display(i){
    const back=i<index
    index=i
    picker.value=i
    elapsed=0
    const [chapter,style,,body,tint='#d1ff45']=frames[i]
    const incoming=document.createElement('div')
    incoming.className='stillFrame '+style
    incoming.style.setProperty('--tint',tint)
    incoming.innerHTML=body
    const outgoing=stage.lastElementChild
    if(outgoing)stage.style.background='#161713'
    stage.append(incoming)
    if(outgoing)outgoing.inert=true
    if(!reduced.matches){
      const side=back?-1:1
      const options={duration:920,easing:'cubic-bezier(.75,0,.12,1)',fill:'both'}
      const wipe=chapter==='Projects'&&!!outgoing
      const intro=!outgoing||style==='outro'
      if(!outgoing)dissolve(incoming.querySelector('.portraitPrint img'))
      const axis=wipe?'X':'Y'
      const dir=wipe?side:side*(style.startsWith('job')?1:-1)
      const enter=intro?{clipPath:'circle(0% at 50% 44%)'}:{transform:`translate${axis}(${dir*100}%)`}
      if(!outgoing&&matchMedia('(max-width:800px)').matches){
        incoming.animate([{backgroundColor:'#dfded6'},{backgroundColor:'#161713'}],{duration:540})
        incoming.querySelector('.bay').animate([{opacity:0},{opacity:1}],{duration:550})
      }else{
        incoming.animate([enter,intro?{clipPath:'circle(92% at 50% 44%)'}:{transform:'none'}],options).finished.then(a=>a.cancel())
      }
      if(outgoing)outgoing.animate([{}, {transform:`translate${axis}(${-dir*14}%) scale(.94)`,filter:'brightness(.48)'}],options).finished.then(()=>outgoing.remove())
      incoming.querySelectorAll('.copy>*,.degrees>div,.screen img,.metricArt').forEach((el,j)=>{
        el.animate([{opacity:0,transform:'translateY(38px)'},{opacity:1,transform:'translateY(0)'}],{duration:780,delay:405+75*j,easing:'cubic-bezier(.15,.8,.25,1)',fill:'backwards'})
      })
    }else outgoing?.remove()
    if(i===0&&innerWidth>800){
      for(const [id] of releases){
        const preview=find(id).images
        for(const image of [preview.Overview,preview.Phone])new Image().src='media/'+image
      }
    }
    const canvas=incoming.querySelector('canvas')
    draw=canvas?weave(canvas,i-3,tint):style==='contactPrints'?orbit([...incoming.querySelectorAll('a')]):null
    draw?.(0)
    tracks.forEach((b,j)=>{
      b.setAttribute('aria-pressed',j===i)
      b.firstChild.style.transform=`scaleX(${j<i?1:0})`
    })
    sync()
  }
  function tick(t){
    if(!playing)return
    elapsed+=Math.max(0,t-start)
    start=t
    const duration=frames[index][2]
    tracks[index].firstChild.style.transform=`scaleX(${Math.min(1,elapsed/duration)})`
    if(!reduced.matches)draw?.(elapsed)
    if(elapsed>=duration){
      if(index===last){pause();return}
      display(index+1)
    }
    raf=requestAnimationFrame(tick)
  }
  function pause(){
    playing=false
    cancelAnimationFrame(raf)
    sync()
  }
  function run(){
    if(index===last&&elapsed>=frames[index][2])display(0)
    playing=true
    start=performance.now()
    sync()
    raf=requestAnimationFrame(tick)
  }
  function go(i){
    if(i<0||i>last)return
    pause()
    if(index!==i)display(i)
  }
  play.onclick=()=>{
    reader.showModal()
    display(0)
    if(!reduced.matches)run()
    transport.focus({preventScroll:true})
  }
  reader.onclose=()=>{
    pause()
    stage.replaceChildren()
    stage.style.background=''
    draw=null
  }
  $('#story .exitFilm').onclick=()=>reader.close()
  picker.onpointerdown=picker.onfocus=pause
  picker.onchange=()=>go(+picker.value)
  transport.onclick=()=>playing?pause():run()
  $('#story .backFrame').onclick=()=>go(index-1)
  $('#story .nextFrame').onclick=()=>go(index+1)
  reader.addEventListener('click',e=>{
    const b=e.target.closest('[data-frame]')
    if(b)go(+b.dataset.frame)
    if(e.target.closest('a'))pause()
  })
  stage.onfocusin=e=>{if(playing&&e.target.matches(':focus-visible'))pause()}
  reader.onkeydown=e=>{
    if(e.target===picker)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      go(index+(e.key==='ArrowLeft'?-1:1))
    }
  }
  let touch
  reader.ontouchstart=e=>{touch=e.touches[0]}
  reader.ontouchend=e=>{
    if(!touch)return
    const dx=e.changedTouches[0].clientX-touch.clientX
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY))go(index+(dx<0?1:-1))
    touch=null
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
  reduced.addEventListener('change',()=>{
    if(reduced.matches&&playing)pause()
  })
  window.addEventListener('resize',()=>{
    if(reader.open&&frames[index][1]==='contactPrints')draw?.(elapsed)
  })
  for(const [group,content] of [['.roleList','#roleDetail'],['.folio .selector','.projectInfo']]){
    $(group)?.addEventListener('click',e=>{
      if(reduced.matches||!e.target.closest('button'))return
      const box=$(content)
      box.animate([{clipPath:'inset(0 100% 0 0)',translate:'-18px 0'},{clipPath:'inset(0)',translate:'0 0'}],{duration:570,easing:'cubic-bezier(.2,.76,.15,1)'})
    })
  }
})()
