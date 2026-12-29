const charts = {}
function study(id, question, source, options, kind='Recorded results'){
  charts[id]={question,source,options,kind}
}
function metric(name, unit, labels, values, lesson, scale=0){
  return {name,unit,labels,values,lesson,scale}
}
function example(name, from, to, lesson){
  return {name,from,to,lesson}
}

const schedulers=['Static','Continuous','Chunked','Adaptive']
const retrieval=['Keyword','Vector','Rank fusion','Reranked']
const braking=['Fixed A','PPO','Discrete SAC','Double DQN']
const forecasts=['Fixed 50%','Frequency','Blend','Logistic','LSTM','Transformer','Window logistic','XGBoost']
study('relay','Which requests finish on time?','Local GPT-2 on CPU. Goodput counts requests per second that meet both targets. The first token must arrive within 500 ms and later tokens must average at most 80 ms each. Rates are medians of three 20-request trials. Other tabs use separate experiments.',[
  metric('36 req/s','On-time completions per second · higher is better',schedulers,[13.33,20.11,12.57,19.56],'Static batching waits for the whole group. Continuous batching fills a slot as soon as it opens. At this load, that change delivered 51% more on-time completions per second.',22),
  metric('72 req/s','On-time completions per second · higher is better',schedulers,[10.86,18.34,10.35,20.90],'Continuous batching and adaptive scheduling each met the latency targets on 54 of 60 requests across three trials. Adaptive admission rejected six requests and cleared the queue sooner. Continuous batching finished six late. These rates exclude retries.',22),
  metric('Prefix cache','Milliseconds to first token · lower is better',['Cold prefix','Shared prefix'],[15.8,9.09],'The prefix cache reused attention keys and values for 48 of 51 prompt tokens in complete pages. That cut the wait for the first token by 6.71 ms. Unrelated prompts cannot reuse that prefix.'),
  metric('Decoding','Milliseconds for 24 tokens · lower is better',['Greedy','Speculative'],[124.28,287.11],'A smaller draft proposes tokens and the full model checks them. Only 11 of 42 proposals survived. Checking them cost more than it saved.'),
  metric('Precision','Weight storage in MiB · lower uses less memory',['FP32','FP16','INT8'],[474.7,237.4,232],'I quantized 48 projection matrices to INT8. The CPU unpacked the weights before multiplication. Storage fell, but generation took 384 ms versus 118 ms with FP32.'),
  metric('Serving','Milliseconds for four requests · lower is better',['One worker','Two workers'],[467.12,307.10],'Two independent model copies shared the workload and returned identical outputs. They also had twice the CPU thread allowance.')
])
study('strata','Which passage answers the question?','Four public manuals, 16 known answerable questions. A hit means the first passage contains the expected phrase. Fusion combines keyword and vector ranks. A second model reorders the top candidates. This measures retrieval only.',[
  metric('By section','First-passage hits out of 16 · higher is better',retrieval,[13,11,13,16],'After rank fusion, a cross-encoder scored each question and passage together. First-place phrase hits rose from 13 to 16. Answer generation is scored separately.',16),
  metric('40 words','First-passage hits out of 16 · higher is better',retrieval,[11,12,12,15],'Cut each manual into consecutive 40-word passages. This makes 33 passages, but a boundary can cut an answer away from its context.',16),
  metric('With overlap','First-passage hits out of 16 · higher is better',retrieval,[8,10,12,12],'Each window repeats the previous ten words. That created 42 passages instead of 33. Extra context did not help here. Similar passages can compete for the same places.',16),
  metric('Compare splits','Reranked hits out of 16 · higher is better',['Fixed 40','Overlap 10','By section'],[15,12,16],'Hold the ranking pipeline constant. Section-aware passages got one more hit than fixed windows and four more than overlapping windows. Passage lengths and heading context also differ.',16)
])
study('downrange','Which controller lands the booster?','Each bar counts landings in 200 simulations. Standard and Stress compare braking policies with common steering and training seed 4182. Learning and Fuel tradeoff use direct policy search.',[
  metric('Standard','Successful landings · same steering',braking,[67,82,66,74],'Fixed A uses one braking profile. PPO clips its policy objective to discourage large updates. Discrete SAC rewards exploration as well as return. Double DQN separates action selection from target evaluation. PPO led on this seed.',200),
  metric('Stress','Successful landings · harder conditions',braking,[26,27,12,25],'Under stronger disturbances PPO beat the fixed choice by one landing. Rankings overlap across training seeds, so this is weak evidence of a general advantage.',200),
  metric('Learning','Standard landings · policy search',['Rules','Starter','Round 10','Round 32'],[34,0,134,200],'Start with ten control weights. Fly many variations, keep the best and sample again. After 32 rounds the controller landed every standard test flight. Harder flights still exposed failures.',200),
  metric('Fuel tradeoff','Stress landings · equal training budgets',['Control (0.02)','Fuel saver (0.25)'],[159,154],'Both started at round 32 and trained for 6,144 more flights with the same seed. Only the penalty per kg changed. Both landed on 122 starts, only Control on 37 and only Fuel saver on 32. Both failed on nine.',200)
],'Simulated flights')
const callMethods=['Names only','Definitions','Six examples','LoRA','INT8 + LoRA']
study('callbench','What did fine-tuning improve?','Qwen2.5-0.5B-Instruct. One run on 48 authored requests with new wording. No bank data or tool execution. The tuned models received the definitions prompt.',[
  metric('Exact calls','Correct tool and arguments out of 48 · higher is better',callMethods,[0,10,29,34,30],'Definitions tell the model which fields to return. Six examples teach the format. LoRA trains small additions to the model. It fixed eight misses from the examples run but lost three correct answers.',48),
  metric('Tool choice','Correct tool in a valid response out of 48',callMethods,[0,16,37,36,31],'Examples actually picked the right tool more often than LoRA. Fine-tuning helped with the arguments. It made two argument errors where examples made eight.',48),
  metric('Decisions','Exact decisions in each group of eight · LoRA',['Charges','Spending','Balance','Receipt','Ask for details','Decline'],[8,6,8,6,0,6],'The model handled every balance request that named an account. It failed all eight requests that needed clarification. A plausible reply can still invent important details.',8),
  metric('Storage','Weights and buffers in MiB · lower uses less storage',['Original','LoRA','INT8 + LoRA'],[942.3,943.3,602.7],'Storing frozen projections as eight-bit integers saved about 341 MiB. That version also lost four exact answers. These values exclude memory used while processing requests.'),
  metric('Test time','Seconds for 48 requests after warmup · lower is faster',callMethods,[15.75,11.52,10.20,5.98,8.91],'Time includes preparing prompts and generating replies in batches of eight. Prompt and response lengths differ. The compressed model converts its weights back for each calculation.')
])
study('fraudlens','Would you trade two misses for four fewer false alarms?','848 held-out messages, including 61 labeled phishing. Thresholds selected on separate validation data. One historical dataset, no live financial decisions.',[
  metric('Precision','Of the messages flagged, how many were phishing? (%)',['Word model','DistilBERT'],[86.21,92.31],'The word model looks for individual terms. DistilBERT reads each word in context. Of 52 texts the tuned model flagged, 48 were phishing. It raised four false alarms instead of eight.',100),
  metric('Recall','Share of phishing texts caught (%)',['Word model','DistilBERT'],[81.97,78.69],'Recall starts with all 61 phishing messages. The word model found 50. The transformer found 48. A team trying to miss fewer attacks might prefer the simpler model.',100),
  metric('F1 score','Balance of precision and recall (%)',['Word model','DistilBERT'],[84.03,84.96],'F1 combines precision and recall in one score. Less than one point separates these models. The cost of a missed warning matters more than a small lead.',100),
  metric('Training','Validation loss · lower is better',['Epoch 1','Epoch 2','Epoch 3','Epoch 4'],[.2141,.1781,.1611,.1741],'Each epoch is one pass over 3,960 messages. Training loss kept falling but validation loss rose on the fourth pass. I kept epoch three.'),
  metric('Timing','Elapsed seconds · Apple M4 Pro',['First loop','Repeat loop','Full repeat'],[43.58,43.88,51.37],'The full repeat includes the second loop. Only 7.68M of 66.96M weights were trainable during 496 updates. The extra time includes loading, preprocessing, the baseline and testing. Downloads are excluded.')
])
study('coil','Can a table learn to play Snake?','200 paired test starts after 5,750 training games. Both players saw the same starting seeds.',[
  metric('Apples','Mean apples per game',['Random','Q-learning'],[.17,24.46],'The snake stores a score for each possible turn in a situation. Reaching food raises the value of actions that led there. It outscored random play on all 200 starts.'),
  metric('Survival','Mean moves per game',['Random','Q-learning'],[24.64,303.59],'Staying alive gives the policy time to collect apples. The trained snake survived over twelve times as many moves on average.'),
  metric('Wall crashes','Games ending at the wall',['Random','Q-learning'],[184,13],'Wall crashes fell, but the longer snake ran into its own body 181 times. The next challenge is planning beyond the next turn.',200)
])
study('mesh','Where should the next prompt go?','Eight prompts and 184 output tokens per run. Medians of five local CPU runs on one host.',[
  metric('Throughput','Output tokens per second · higher is better',['One pipeline','Round robin','Least work','Worker failure'],[245.86,285.8,350.54,245.56],'Round robin takes turns. Least work sends each prompt to the pipeline with the smaller total output budget assigned so far. Balancing by work helped until a process had to rebuild the cache.'),
  metric('Duration','Total milliseconds · lower is better',['One pipeline','Round robin','Least work','Worker failure'],[748.4,643.8,524.9,749.3],'After a worker failed, the surviving pipeline replayed the prompt and committed tokens. Median generation time rose by 224.4 ms versus the intact least-work run. All eight outputs matched.')
])
study('evallab','Which pipeline passed more checks, and how long did it take?','21 known regression questions. The comparison uses the refreshed run. The earlier interface capture documents a previous result.',[
  metric('Passed','Correct outcomes out of 21',['Dense search','Hybrid pipeline'],[13,21],'Dense search uses meaning. Hybrid retrieval adds keyword matching and a second ranking step. It corrected eight failures without breaking an existing pass.',21),
  metric('Refusals','Unsupported questions correctly declined',['Dense search','Hybrid pipeline'],[2,5],'When a manual lacks evidence, declining is the correct outcome. The new pipeline declined all five unsupported requests.',5),
  metric('Latency','Median milliseconds per question',['Dense search','Hybrid pipeline'],[244.85,282.9],'The hybrid pipeline passed eight more cases. Its median response time was about 38 ms longer.')
])
study('quantlab','Does complexity improve a forecast?','15,840 settled forecasts across 22 instruments and three horizons. Overlapping observations. Historical research only.',[
  metric('Probability error','Brier score · lower is better',forecasts,[.25,.25575,.25885,.26085,.26169,.26617,.27116,.27394],'The Brier score averages squared differences between predicted probabilities and binary outcomes. The validation blend beat daily logistic regression, but a constant 50% forecast beat the blend.'),
  metric('Direction','Correct calls (%) · higher is better',forecasts,[47.92,52.48,52.24,51.08,51.5,50.74,50.2,49.85],'A 50% tie counts as a rise. Accuracy rewards picking the right side. It ignores confidence and the size of each move.',100),
  metric('Log loss','Penalty for confident errors · lower is better',forecasts,[.69315,.70551,.71284,.71857,.71966,.73217,.75304,.74991],'Log loss penalizes a confident miss more heavily than a tentative one. Here the most uncertain forecast won.')
])
study('fieldwork','When does a forecast help?','UCI Bike Sharing. Mean absolute error in daily rentals over the final 90 days. Models selected on earlier dates.',[
  metric('Tomorrow','Average miss in rentals · lower is better',['Last week','Demand ridge'],[1450.5,994.7],'A simple baseline copies last week. A ridge model fits a weighted combination of signals, shrinking extreme weights. It reduced the average miss by 456 rentals.',1500),
  metric('3 days','Average miss in rentals · lower is better',['Last week','Selected model'],[1450.5,1450.5],'Using the previous week’s count gave the lowest validation error. The two bars represent the same forecast, so there is no improvement.',1500),
  metric('7 days','Average miss in rentals · lower is better',['Last week','Calendar ridge'],[1450.5,1314.1],'Calendar features are known a week ahead. They helped by about 136 rentals per day on this test period.',1500)
])
study('tracegraph','Does knowing the neighbors help?','16,670 labeled Elliptic test transactions. Each model uses its validation cutoff. A label does not establish fraud.',[
  metric('Labels found','Illicit labels detected · higher is better',['Local features','With parents'],[675,548],'I chose each model’s threshold on validation data. With those thresholds, the model using upstream transfers detected 127 fewer labeled illicit transactions than the local model.'),
  metric('False alarms','Legitimate transactions flagged · lower is better',['Local features','With parents'],[201,613],'The graph model flagged 613 labeled legitimate transactions versus 201 for the baseline. Both counts exclude unlabeled transactions.')
])
study('harbor','Is the machine learning forecast useful?','Historical virtual machine traces. Mean absolute error in CPU cores one hour ahead. Hosting decisions are simulated.',[
  metric('Validation','Prediction error in CPU cores · lower is better',['Repeat last hour','Ridge model'],[.6924,.9769],'Use a validation period to choose the model. Repeating the most recent reading made smaller mistakes here.',1),
  metric('Unseen hours','Prediction error in CPU cores · lower is better',['Repeat last hour','Ridge model'],[.5299,.8497],'The simpler approach also won on later data. The planner adds room for unexpected demand instead of using the forecast as a hard limit.',1)
])
study('dispatch','Who gets reviewed first?','NYC service requests. A seven-day safety gap separates training and evaluation. Fifty reviews per day for 61 days.',[
  metric('Delays found','Delayed cases identified within the review budget',['Arrival order','Logistic model'],[565,1992],'The model ranks cases by predicted delay. With the same 3,050 reviews it surfaced 1,427 more delayed cases, yet selected no street-condition cases despite 1,838 delays in that category.'),
  metric('Review yield','Delayed cases per 100 reviews',['Arrival order','Logistic model'],[18.52,65.31],'Divide the delayed cases found by the number reviewed. This measures prioritization. It cannot show that a review prevented a delay.',100)
])
study('descent','Does lower early loss improve test accuracy?','Same initialization and training rows for the two neural networks. The test contains 36 wines.',[
  metric('Epoch 10','Training loss · lower is better',['Gradient descent','Momentum'],[.5704,.1548],'Gradient descent follows the current slope. Momentum also carries part of the previous update forward, which reduced early loss here.'),
  metric('Test','Correct classifications out of 36',['Linear baseline','Gradient descent','Momentum'],[34,35,35],'Both networks missed the same wine. Momentum gave its true class just 0.38% probability. Accuracy hides how confident that mistake was.',36)
])
study('signal','Can fees reverse the result?','Simulated EUR strategy. Percentage loss on a historical backtest. No trading or forecasts of future returns.',[
  metric('No fees','Loss (%) · shorter is better',['ML strategy','Momentum','Buy and hold'],[.99,2.67,2.27],'All three strategies lost money. The weekly model lost the least before transaction fees.',3.5),
  metric('0.01% fee','Loss (%) · shorter is better',['ML strategy','Momentum','Buy and hold'],[2.54,3.23,2.29],'The model placed 158 orders against two for buy and hold. Even a small cost on every order reversed their ranking.',3.5)
],'Historical simulation')
study('fabric','Can the same eight GPUs fit the model?','Modeled memory and timing for 128 requests of 8,192 prompt tokens. No physical GPU cluster was used.',[
  metric('Memory','Peak memory per GPU in GB · lower is better',['2 per stage','4 per stage'],[87.64,69.46],'Splitting computation across four devices per stage reduced peak demand by 18.18 GB. The larger split fits the simulated device.'),
  example('First token','Memory check fails','63.89 s to first token','For the two-way split the simulator withholds a time. Four-way splitting fits, but the last request still waits over a minute for its first token.')
],'Simulation')
study('orbitwatch','Is the larger asteroid also closer?','Snapshot of JPL nominal encounters on different dates. Distances are from Earth’s center. Values rounded.',[
  metric('Distance','Closest approach in kilometers',['Apophis','Bennu'],[38011,749162],'A close pass is the minimum separation along a predicted path. Apophis comes much closer in these two recorded encounters.'),
  metric('Diameter','Reported diameter in meters',['Apophis','Bennu'],[340,484.44],'Bennu is larger, yet passes farther away. Size alone cannot tell you the path or chance of impact.')
],'JPL snapshot')
study('splitline','Where did Norris find 109 milliseconds?','Monza qualifying, 2024. OpenF1 recorded Q3 laps. Drivers ran at different times.',[
  metric('Lap','Lap time in seconds · lower is faster',['Norris','Piastri','Russell'],[79.327,79.436,79.44],'The fastest lap combines three sectors. Russell made the fastest start among these three but finished third.'),
  metric('Sector 1','Time in seconds',['Norris','Piastri','Russell'],[26.492,26.407,26.296],'Norris trailed Piastri by 85 milliseconds after the opening sector.'),
  metric('Sector 2','Time in seconds',['Norris','Piastri','Russell'],[26.579,26.643,26.844],'Norris recovered 64 milliseconds. Piastri still led by 21 milliseconds.'),
  metric('Sector 3','Time in seconds',['Norris','Piastri','Russell'],[26.256,26.386,26.3],'Norris gained 130 milliseconds in the final sector and finished 109 milliseconds ahead of Piastri in qualifying.')
])
study('apexlab','How different are the reference laps?','2024 OpenF1 qualifying. Seven comparison laps at Monza and five at Silverstone. Gaps are observations, not setup prediction errors.',[
  metric('Lap gap','Mean absolute difference from reference in ms',['Monza','Silverstone'],[302,375],'Subtract the fastest time from each other lap. Average those gaps to see the scale of differences the setup model tries to explain.'),
  metric('Sector gap','Mean absolute sector difference in ms',['Monza','Silverstone'],[180,129],'A driver can gain in one sector and give it back in another. Sector differences can be larger at a track with a smaller overall lap gap.'),
  example('Wing angle','Higher downforce','More drag','More wing helps hold a corner but costs speed on straights. Compare changes against the same reference lap. The actual wing settings were not recorded.')
])
study('fireline','How much does the filter remove?','39,316 NOAA-20 VIIRS observations over South America in a seven-day NASA FIRMS snapshot. Each observation is a pixel, not a unique fire.',[
  metric('Confidence','Pixels remaining after each filter',['All','Nominal or high','High only'],[39316,36617,1590],'High confidence alone leaves about 4% of pixels. The filter changes which observations you see, not the underlying activity.'),
  metric('Pass','Observed pixels by satellite pass',['Day','Night'],[28893,10423],'Different observation times, weather and ground conditions can change what the sensor sees. Avoid reading this as a direct comparison of fire counts.')
],'Satellite snapshot')
const stars=['TrES-2 b','Kepler-5 b','HAT-P-7 b','Kepler-7 b']
study('transit','What survives cleaning the light curve?','One archived Kepler quarter. Each target starts with 4,354 sample slots. The targets are selected known planets.',[
  metric('Usable samples','Observations retained after filtering',stars,[3515,3734,2037,3637],'Reject bad measurements without closing the gaps in time. Stacking by orbit depends on the timestamps, even where observations are missing.',4354),
  metric('Orbit','Published period in days',stars,[2.47063,3.5484657,2.20474,4.8854892],'Fold the observations at a trial period. When repeated dips line up, the planet becomes easier to spot. These are catalog values for comparison.')
],'Kepler snapshot')
study('pitchvision','What can the tracker see?','Offline evaluation on the last 110 frames of a sampled SoccerTrack clip. Matches require a location within eight pixels. The first 40 frames informed tuning.',[
  metric('Position checks','Labeled player positions',['Matched','Missed'],[2332,88],'Of 2,420 labeled positions, the tracker located 2,332. That measures position detection, not whether a suggested pass was good.',2420),
  metric('Quality','Player detection rates (%)',['Precision','Recall'],[93.9,96.4],'Precision asks how often detections are real. Recall asks how many players were found. Ten identity changes show that finding a player is easier than tracking the same person.',100)
])
study('flowcam','What counts as a crossing?','Offline audit of 300 predecoded frames. Camera direction describes movement on the image. These counts lack independent traffic labels.',[
  metric('Direction','Estimated crossings',['Down','Up'],[35,61],'Count a track only when it changes sides of a line. A vehicle visible for several frames should still contribute one crossing.'),
  example('Counting unit','2,068 observations','96 crossings','Observations count repeated detections. A crossing is an event along a track. Dividing one by the other would not give detector accuracy.')
])
study('querydesk','Which rows reach the report?','NYC 311 transportation extract. The local SQL result is checked against a separate pass over cleaned rows.',[
  metric('Cleanup','Request records',['Imported','Usable'],[90906,90399],'A closing date earlier than creation makes duration meaningless. Excluding 506 reversed closures and one invalid timestamp removes 507 rows.'),
  example('March 6','1,061 total requests','437 signal reports','Restrict the day’s full count to one complaint type. Check that a subgroup never exceeds the total before using the chart.')
])
study('money-planner','Why does paying a bill leave spending room unchanged?','Fictional example ledger. Each change starts with the same opening balance.',[
  metric('Cash','Account balance after each choice (USD)',['Opening','Pay phone','Buy coffee'],[1294,1266,1289.5],'Both payments reduce cash. The phone bill costs $28 and coffee costs $4.50.'),
  metric('Available','Cash after commitments (USD)',['Opening','Pay phone','Buy coffee'],[594,594,589.5],'The phone bill was already reserved. Paying it reduces cash and the commitment by the same amount. Coffee comes out of unreserved money.')
],'Worked example')
study('touchline','When should a goal count?','Recorded match example at 80:41. Event timestamps and tracking positions share a 25-frame-per-second clock.',[
  metric('Before shot','Score before the goal',['Home','Away'],[2,2],'Home 6 recovers the ball. The pass sequence goes through 5, 3 and 13 to 12. Keep the score level until the shot event finishes.',3),
  metric('After shot','Score after the goal',['Home','Away'],[3,2],'The shot event advances the score once. A gap in ball tracking should never erase a goal.',3)
],'Match replay')
study('agentops','When should an agent ask for help?','Recorded local support walkthrough. An operator reviews replies. No messages are sent.',[
  example('Verified answer','Queue timeout','Cited answer','The model returned a verifiable quote about waiting requests. A reviewer can check that sentence against the manual.'),
  example('Fallback','Prompt length','256-token limit','The model failed the quote check. The tool recovered the sentence directly from the source, so the reviewer still had evidence.'),
  example('Escalation','GPU pricing','No approval','The manuals do not contain the price. With no source, the agent blocks approval and lets a person investigate.')
],'Recorded decisions')
study('day-planner','What happens when a task no longer fits?','Illustrative scheduling choices using a 45-minute study block. No personal calendar data.',[
  example('Open interval','60 minutes free','15 minutes left','Place the full 45-minute session in an open hour without disturbing fixed events.'),
  example('Running late','30 minutes free','Find another slot','The study session no longer fits. Keep the appointment fixed and try the next free interval. If none fits, defer the task.')
],'Worked example')
study('meridian','Which parts of a globe can you trust?','Illustration of feed and field failures. Station 46246 is from a recorded marine reading.',[
  example('Missing field','Waves at 6.1 m','Wind unknown','The buoy reported wave height without a wind reading. A missing measurement is different from calm conditions.'),
  example('Offline feed','Previous reading','Keep its timestamp','If marine updates fail, continue updating aircraft and the space station. The old time tells the reader which layer has gone stale.')
],'Data checks')
study('resonance','How does a wave bounce back?','Idealized boundary conditions from the wave simulator. The solver takes 240 steps per simulated second.',[
  example('Fixed edge','Incoming crest','Returning trough','A fixed end cannot move. The reflected displacement reverses sign so the two waves cancel at the boundary.'),
  example('Free edge','Incoming crest','Returning crest','A free edge can move. The returning pulse has the same sign. Compare the first return before later reflections mix together.')
],'Physics walkthrough')
study('current','Can you trust the trend?','Saved five-minute sample. Overlapping topics can count the same post. Missing samples are not zeros.',[
  example('Change','Games','20 more posts','Compare two complete windows of equal length. The difference tells you how much the count changed.'),
  example('Overlap','Games and Film','15 shared posts','Count posts carrying both topics. These 15 posts describe overlap, not another increase to add to the trend.'),
  example('Missing window','No earlier data','Change unavailable','A missing window tells us nothing about the earlier count. Treating it as zero would exaggerate growth.')
],'Recorded example')
study('incident-assistant','When is a rollback still valid?','Local incident workflow. The assistant suggests diagnostic actions. A human controls approval.',[
  example('Current revision','Same deployment','Review allowed','Check that the deployment under review is still current. The operator can make a decision and record the reason.'),
  example('Stale revision','Deployment changed','Block approval','Another deployment changed the problem. An earlier rollback decision may now target the wrong version. Refresh the evidence first.'),
  example('After approval','New observation','Compare error rate','A reading taken before approval cannot establish recovery. Check the time and revision before comparing error rates.')
],'Decision walkthrough')

function comparison({id,inspect}){
  const chart=charts[id]
  if(!chart)return ''
  return `<div class="lab" aria-label="Compare outcomes" role="group">
    <div class="labTitle"><span>${chart.kind}</span><b>${chart.options.length} views</b></div>
    <h3>${chart.question}</h3>
    <p class="prompt">${inspect}</p>
    <div class="labMenu">${chart.options.map(({name},i)=>`<button data-chart="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
    <div class="labBody" aria-live="polite" aria-atomic="true"></div>
    <div class="labSource">${chart.source}</div>
  </div>`
}
function plot(id,i){
  const item=charts[id]?.options[i]
  if(!item)return
  const {values,labels,unit,scale,from,to,lesson}=item
  const lab=document.querySelector('.lab')
  for(const b of lab.querySelectorAll('[data-chart]'))b.setAttribute('aria-pressed',+b.dataset.chart===i)
  const format=n=>n.toLocaleString('en-US',{maximumFractionDigits:7})
  const rows=values?`<div class="labUnit">${unit}</div>${values.map((n,k)=>`<div class="reading">
    <span>${labels[k]}</span><i aria-hidden="true"><em style="--score:${n/(scale||Math.max(...values))*100}%;--row:${k}"></em></i><strong>${format(n)}</strong>
    </div>`).join('')}`:`<div class="steps"><strong>${from}</strong><svg aria-hidden="true" viewBox="0 0 85 20"><path d="M1 10h80m-9-8 9 8-9 8"/></svg><strong>${to}</strong></div>`
  lab.querySelector('.labBody').innerHTML=`<div class="readings">${rows}</div><div class="lesson"><b>How to read this</b><p>${lesson}</p></div>`
}

study('access','What can a signed-in user do?','The login-only rule is illustrated offline. All five recorded calls used the full policy.',[
  metric('Permission checks','Accepted calls out of five',['Login alone','Checked access'],[5,2],'Login alone is a hypothetical rule. All five calls had valid logins. The real server also checked the requested action and report owner. It rejected three calls.',5),
  metric('Tool calls','Calls by outcome',['Assigned data','Other account','Missing scope'],[2,2,1],'The server allowed two requests. Knowing the report ID was insufficient for the two cross-account attempts. One additional read lacked permission.'),
  metric('Code reuse','Token grants from the first two sign-ins',['First exchange','Replayed code'],[2,0],'Each one-time code can be exchanged once. Retrying either used code failed, even with the correct verifier.')
],'Illustration and recorded results')
study('daily','What happens when a reader dies?','A two-request test with a healthy reader, followed separately by an accelerated outage drill.',[
  metric('Repeat requests','Reader launches for two requests on the same day',['Direct reads','Saved by date'],[2,1],'The second request reused the finished report. Both methods returned identical reports. This counts launches, not seconds saved.',2),
  metric('Recovery','Events by type',['Reader failures','Operator alert','Saved report'],[3,1,1],'Three interrupted reads exhausted the retry budget. A manual retry recovered the same job. Repeating that job returned the saved report.'),
  metric('Backoff','Delay before each automatic attempt in milliseconds',['Attempt 1','Attempt 2','Attempt 3'],[0,20,40],'The delay doubled before the final retry. The drill uses shorter delays than the regular scheduler so the failure can be reproduced quickly.')
])
study('recall','Can one agent find another agent’s decision?','One query, the same MiniLM model and a simulated next day. Ranking scores apply only to this search.',[
  example('Top result','Old advice first','New advice first','Both runs searched the same four texts. Independent notes returned the earlier prompt first. Grouping revisions by topic removed it before ranking, leaving the updated LoRA decision first.'),
  metric('Versions','Records after updating the recommendation',['Written','Active','Superseded','Cross-user hits'],[4,3,1,0],'One new version replaced the old routing recommendation in search. The audit history still contains the old version.'),
  metric('Search','Combined rank score · higher appears first',['Current choice','Related risk'],[0.478,0.3511],'The routing choice ranked first. The risk note was also relevant. Rank combines semantic similarity, exact words and time. It is not a probability.')
])
study('forge','Which changes reached the report?','Four local Git change requests. The builder and reviewer use deterministic rules. The HTTP checks use real recorded inputs.',[
  example('Probe','Example tests passed','Real report failed','The examples used nonzero values. The HTTP check used a recorded baseline of zero. The service could not divide by zero. Select Rollback to see how it recovered.'),
  metric('Outcomes','Changes by final outcome',['Kept','Blocked','Rolled back','Held'],[1,1,1,1],'One change survived. The tests rejected a second. A third reached the server and failed its health check. A change to existing units required approval.'),
  example('Rollback','Candidate HTTP 500','Restored HTTP 200','A ratio divided by a zero baseline. The pipeline restored the previous revision and checked its output against the expected scorecard.')
])
study('feedback','Which strategy earned promotion?','Five rounds on recorded outputs. The controller saw 24 trial and 12 validation cases before opening 12 reserved cases.',[
  metric('Holdout','Exact calls out of 12 reserved requests',['Definitions','Six examples'],[4,6],'The winning prompt fixed two cases with the same spending template. Six requests still failed. A larger and more diverse test is necessary.',12),
  metric('Trial','Exact calls out of 24 trial requests',['Definitions','Examples','LoRA','INT8','Names only'],[3,16,19,18,0],'LoRA led on trial data. Promotion also requires validation on different wording.',24),
  metric('Validation','Exact calls out of 12 validation requests',['Definitions','Examples','LoRA','INT8','Names only'],[3,7,6,6,0],'Both tuned variants lost a validation case relative to six examples. The controller kept the prompt. This is strategy selection using existing predictions.',12)
])
