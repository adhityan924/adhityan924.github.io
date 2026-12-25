const comparisons={
  relay:{
    heading:'What changes under load?',
    unit:'On-time completions per second · Higher is better',
    note:'Median of three local GPT-2 trials on an Apple M4 Pro CPU. Each trial offered 20 requests.',
    labels:['Static','Continuous','Chunked','Adaptive'],
    options:[
      ['36 requests/s',[13.33,20.11,12.57,19.56],'Both continuous and adaptive completed all 60 requests on time. Continuous had the higher median rate.'],
      ['72 requests/s',[10.86,18.34,10.35,20.90],'Adaptive rejected six requests. Continuous finished six late. Both delivered 54 on time.']
    ]
  },
  fieldwork:{
    heading:'How far ahead?',
    unit:'Mean absolute error in daily rentals · Lower is better',
    note:'Final 90 days of the UCI Bike Sharing data, H. Fanaee-T, 2013. CC BY 4.0.',
    labels:['Selected model','Last week'],
    options:[
      ['1 day',[994.7,1450.5],'Demand ridge reduced the average miss by about 456 rentals per day.'],
      ['3 days',[1450.5,1450.5],'Repeating last week won validation, so both bars represent the same prediction.'],
      ['7 days',[1314.1,1450.5],'Calendar ridge improved on repeating last week by about 136 rentals per day.']
    ]
  },
  tracegraph:{
    heading:'Did the graph help?',
    unit:'Held-out transactions at each model’s validation cutoff',
    note:'Elliptic data, Weber et al. (2019). Only the 16,670 labeled test transactions count here.',
    labels:['Local features','With parents'],
    options:[
      ['Illicit labels found',[675,548],'Using local features alone caught 127 more illicit labels.'],
      ['False alarms',[201,613],'The model with parent features flagged 412 more legitimate transactions.']
    ]
  }
}
function comparison(id){
  const chart=comparisons[id]
  return chart?`<div class="comparison"><h3>${chart.heading}</h3><div class="tabs">${chart.options.map(([name],i)=>`<button data-chart="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div><p>${chart.unit}</p><div class="plot" aria-live="polite"></div><p>${chart.note}</p></div>`:''
}
function plot(id,i){
  const chart=comparisons[id]
  if(!chart)return
  const [,values,conclusion]=chart.options[i]
  const maximum=Math.max(...chart.options.flatMap(row=>row[1]))
  document.querySelectorAll('[data-chart]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.chart===i))
  document.querySelector('.plot').innerHTML=values.map((n,j)=>`<div><span>${chart.labels[j]}</span><i style="--length:${n/maximum*100}%"></i><b>${id==='relay'?n.toFixed(2):n.toLocaleString('en-US')}</b></div>`).join('')+`<p>${conclusion}</p>`
}
