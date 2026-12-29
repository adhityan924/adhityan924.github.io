function flightReview(after){
  const {examples,weights,economy,validation,scores,simulate,clearance,rad}=landingModel
  const policies=[
    ['On/off rules','rules','No training. Four altitude bands set speed limits. The engine fires above each limit and coasts below it. Side jets steer against drift.'],
    ['Hand-set',0,'The starter varies thrust continuously using ten hand-set weights. Its weak settings make it brake too late or steer too little. This is a starting point, not an optimized baseline.'],
    ['Generation 10',10,'After 3,840 training flights, the controller has learned to slow down and steer toward the pad. Strong gusts still expose mistakes.'],
    ['Trained',32,'After 12,288 training flights, this controller balances braking, tilt and drift. It landed 165 of 200 stress flights before fine-tuning. Excess tilt caused 27 of the 35 failures.'],
    ['Fuel saver',null,'Fuel saver trains for 6,144 more flights after round 32. The Trained replay stops at 32. Choose Fuel tradeoff to compare policies trained for the same number of flights.']
  ]
  const results=[landingModel.ruleScores(),...scores]
  const reason={
    'Off pad':'A landing foot missed the pad.',
    'Hard landing':'Vertical speed exceeded 2.5 m/s.',
    'Lateral drift':'Sideways speed exceeded 1.25 m/s.',
    'Excess tilt':'Tilt exceeded 6° at contact.',
    'Excess spin':'Spin exceeded 10° per second.',
    'Landed':'Both feet reached the pad within all four motion limits.'
  }
  const el=document.createElement('section')
  el.className='flightReview'
  after.after(el)
  el.innerHTML=`<div class="flightHeader"><h3>Fly the same descent</h3><select aria-label="Landing scenario">${Object.keys(examples).map(k=>`<option>${k}</option>`).join('')}</select></div>
    <div class="flyTabs">${policies.map(([name],i)=>`<button data-policy="${i}">${name}</button>`).join('')}</div>
    <div class="flightGrid">
      <div class="flyPanel">
        <svg viewBox="0 0 320 210" role="img" aria-label="Descent to the landing pad. Dotted lines show the other controllers.">
          <path d="M15 64H305M15 128H305M15 192H305M160 8V192" stroke="#484945" stroke-dasharray="3 4"/>
          <path d="M132 192h56" stroke="white" stroke-width="3"/>
          <g fill="#bbbdb5" font-size="10"><text x="8" y="59">100 m</text><text x="8" y="123">50 m</text><text x="160" y="205" text-anchor="middle">PAD</text></g>
          <g class="paths" fill="none"/>
          <g class="vehicle"><path fill="#ff9462" d="M-2 6L0 16 2 6Z"/><path fill="#d1ff45" d="M0 -11Q3 -9 3 -4V2L6 8 2 6H-2L-6 8 -3 2V-4Q-3 -9 0 -11"/></g>
        </svg>
        <div class="telemetry"></div>
        <div class="flyControl"><button>Replay</button><input type="range" min="0" aria-label="Flight time"></div>
      </div>
      <div class="flySummary" aria-live="polite"></div>
    </div>
    <div class="flyLegend">2× replay · Rules and direct policy search only. Dotted lines show alternatives. Horizontal distances are enlarged.</div>
    <details><summary>How did it learn? Explore 32 generations</summary>
      <p>Every round, 32 controllers try the same 12 starts. They earn points for landing and lose points for drift, speed, tilt, spin and fuel. The top seven shape the next round. Drag to select a saved round, then press Replay. The fuel saver starts at round 32 and trains separately.</p>
      <label>Training generation <output></output><input type="range" min="0" max="32" value="32" aria-label="Training generation"></label>
      <div class="trainingCurve" aria-hidden="true">${validation.map(n=>`<i style="height:${Math.max(2,n/48*100)}%"></i>`).join('')}</div>
      <div class="trainingScore"></div>
    </details>`
  const get=s=>el.querySelector(s)
  const scenario=get('select'),time=get('.flyControl input'),replay=get('.flyControl button'),generation=get('details input')
  const buttons=[...el.querySelectorAll('[data-policy]')]
  const x=s=>160+3.5*s.x,y=s=>192-1.28*Math.max(0,clearance(s))
  let frame,run,selected=32
  function stop(){
    cancelAnimationFrame(frame)
    frame=null
    replay.textContent=+time.value===+time.max?'Replay':'Play'
  }
  function seek(index){
    const s=run.frames[index]
    time.value=index
    time.setAttribute('aria-valuetext',s.t.toFixed(2)+' seconds')
    get('.vehicle').setAttribute('transform',`translate(${x(s)} ${y(s)-8}) rotate(${s.theta/rad})`)
    get('.vehicle path').setAttribute('opacity',index===+time.max?0:s.throttle)
    get('.telemetry').textContent=`${s.t.toFixed(1)} s  /  Thrust ${index===+time.max?0:Math.round(100*s.throttle)}%  /  Tilt ${(s.theta/rad).toFixed(1)}°`
  }
  function play(){
    if(frame)return stop()
    if(+time.value===+time.max)seek(0)
    const from=performance.now()-run.frames[+time.value].t*500
    replay.textContent='Pause'
    function step(t){
      if(!panel.open||!el.isConnected)return stop()
      const i=Math.min(+time.max,Math.max(0,Math.floor((t-from)/25)))
      seek(i)
      if(i===+time.max)return stop()
      frame=requestAnimationFrame(step)
    }
    frame=requestAnimationFrame(step)
  }
  function draw(round,animate=false){
    selected=round
    stop()
    const active=policies.findIndex(([,n])=>n===round)
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active))
    const simulateRound=n=>simulate(examples[scenario.value],n==='rules'?n:n===null?economy:weights[n],true)
    run=simulateRound(round)
    const path=(r,focus)=>`<polyline points="${r.frames.map(s=>x(s).toFixed(2)+','+y(s).toFixed(2)).join(' ')}" stroke="${focus?'#ceff40':'#90928a'}" stroke-width="${focus?2.5:1.25}" stroke-dasharray="${focus?'none':'3 4'}"/>`
    get('.paths').innerHTML=policies.filter(([,n])=>n!==round).map(([,n])=>path(simulateRound(n),false)).join('')+path(run,true)
    const n=round==='rules'?0:round??32
    generation.value=n
    get('details output').textContent=n
    get('.trainingScore').textContent=round==='rules'?'On/off rules use no training. Move the slider to switch to a learned controller.':`Round ${n} · ${validation[n]} of 48 validation landings · ${(384*n).toLocaleString('en-US')} training flights${round===null?' before fuel tuning':''}`
    el.querySelectorAll('.trainingCurve i').forEach((bar,i)=>bar.classList.toggle('past',i<=n))
    const stats=active<0?`Validation · ${validation[n]} / 48 landed`:`Landed out of 200 per test set<br>Standard ${results[active][0]} &nbsp; · &nbsp; Stress ${results[active][1]}`
    get('.flySummary').innerHTML=`<small>${scenario.value} / ${active<0?'Generation '+n:policies[active][0]}</small><strong class="outcomeLabel">Final outcome</strong><h4>${run.status}</h4>
      <b>${Math.abs(run.final.x).toFixed(2)} m from center · ${Math.round(run.burn)} kg burned</b>
      <p>${reason[run.status]||run.status} ${active<0?'The rules stay the same. Training changes ten weights that control braking, steering and the side jets.':policies[active][2]}</p><div>${stats}</div>`
    time.max=run.frames.length-1
    seek(+time.max)
    stop()
    if(animate&&!reduced.matches)play()
  }
  buttons.forEach((button,i)=>button.onclick=()=>draw(policies[i][1],true))
  scenario.onchange=()=>draw(selected,true)
  generation.oninput=()=>draw(+generation.value)
  time.oninput=()=>{seek(+time.value);stop()}
  replay.onclick=play
  draw(selected)
}
