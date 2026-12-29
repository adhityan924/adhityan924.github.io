window.scienceCases = {
  "orbitwatch": {
    "title": "How close will Apophis come to Earth?",
    "intro": "OrbitWatch lets skywatchers compare an asteroid’s distance at a chosen time with its closest predicted pass.",
    "decision": "I fetch 24 hours of position samples from JPL Horizons, validate the time intervals and cache the track. The browser interpolates between samples to keep the 3D view and distance readout on the same simulation clock.",
    "technical": "Interpolation avoids a network request per frame but introduces error between samples. I request two-minute intervals for predicted passes under 100,000 km and ten-minute intervals otherwise, spending more bandwidth on the closest encounters.",
    "product": "The saved encounter makes a flyby repeatable, but later observations can revise the prediction. I label distances from Earth’s center so readers do not mistake them for altitude above the surface.",
    "inspect": "Compare Distance and Diameter for Apophis and Bennu. Which asteroid is larger, and which passes closer?",
    "stack": [
      "Python",
      "JavaScript",
      "Three.js",
      "Cubic interpolation",
      "JPL Horizons"
    ],
    "mode": "Saved JPL predictions in the demo, with fresh queries available locally"
  },
  "downrange": {
    "title": "How does a booster learn to land?",
    "intro": "I trained a simulated booster to land on a narrow pad. Its controller adjusts thrust and steering 20 times a second. The weights change between flights as it learns from touchdown speed, tilt and fuel use.",
    "decision": "I used the cross-entropy method to tune ten feedback weights between flights. Each generation tests 32 controllers on 12 shared starts and keeps the best seven. A separate experiment trains neural policies to choose a braking profile while a fixed controller steers.",
    "technical": "Direct policy search tuned thrust and steering over 12,288 training flights. The neural policies used 2,048 flights and controlled braking choices only. Comparing their landing totals directly would confound the algorithm, control authority and training budget.",
    "product": "I’d choose the lower fuel penalty when landing reliability matters. With equal training budgets, it landed 159 of 200 stress flights versus 154 for Fuel saver. On the 122 starts where both landed, Fuel saver used 64.9 kg less on average.",
    "inspect": "Compare braking policies under Standard and Stress. Learning tracks direct policy search. Fuel tradeoff holds the fine-tuning budget fixed and changes the fuel penalty.",
    "stack": [
      "JavaScript",
      "Web Workers",
      "Three.js",
      "Cross-entropy search",
      "PPO",
      "Discrete SAC",
      "Double DQN"
    ],
    "mode": "Simulated descents in a two-dimensional flight model"
  },
  "fireline": {
    "title": "What does a stricter hotspot filter hide?",
    "intro": "Fireline helps analysts explore a week of satellite heat detections across South America.",
    "decision": "The browser filters satellite pixels by map bounds, confidence and satellite pass, then counts the matches by hour. Moving the 24-hour window narrows the map while the chart keeps the full week in view.",
    "technical": "I kept all 39,316 detections in the browser. That avoids a server query on each filter change, but moving the map requires scanning the whole week again.",
    "product": "The high-confidence filter leaves 1,590 of 39,316 pixels to inspect. It also hides lower-confidence signals. Multiple pixels can represent one fire, so the count cannot establish the number of fires or their severity.",
    "inspect": "Compare Confidence and Pass. How many pixels survive the strictest filter? Across the full week, which pass recorded more pixels?",
    "stack": [
      "Python",
      "JavaScript",
      "Canvas",
      "Spatial filtering",
      "Hourly aggregation"
    ],
    "mode": "Archived NASA FIRMS observations"
  },
  "transit": {
    "title": "How long is a year on another planet?",
    "intro": "Transit helps astronomy students recover a planet’s orbital period from tiny, repeating dips in starlight.",
    "decision": "I fold the Kepler timestamps at trial periods from one to six days. For each period, a binned box search looks for a recurring dip in brightness while preserving gaps in the observations.",
    "technical": "I search 160 phase bins per trial, then refine the strongest peak with 480 bins. That reduces computation but can miss a narrow transit or refine a harmonic of the true orbital period.",
    "product": "The four selected stars all host known planets. They let students check recovered periods against a catalog. To estimate false alarms I’d also need examples without transits.",
    "inspect": "Compare Usable samples and Orbit. Which planet has the shortest published period, and how many measurements survived filtering for that planet?",
    "stack": [
      "Python",
      "JavaScript",
      "FITS",
      "Phase folding",
      "Binned box search"
    ],
    "mode": "Archived Kepler photometry"
  },
  "meridian": {
    "title": "How fresh is each layer of the globe?",
    "intro": "Meridian gives explorers a single globe for aircraft concentrations, buoy readings and the space station’s position.",
    "decision": "The server fetches three feeds concurrently and groups aircraft into two-degree cells. If a feed fails, its last reading keeps the original timestamp while the other layers continue to update.",
    "technical": "I refresh each feed independently. A delayed source cannot hold up the other layers, but the combined view may mix observations from different times. Each layer needs its own freshness indicator.",
    "product": "The map can keep showing the last buoy reading during an outage. I’d use that timestamp to decide whether the reading is still useful and avoid comparing stale marine data with current aircraft positions.",
    "inspect": "Compare Missing field and Offline feed. What can a buoy tell you about wave height when its wind reading is missing?",
    "stack": [
      "Python",
      "ThreadPoolExecutor",
      "Spatial aggregation",
      "JavaScript"
    ],
    "mode": "Illustrated feed failures · no public implementation linked"
  },
  "resonance": {
    "title": "What makes a reflected wave flip?",
    "intro": "Resonance lets physics students strike a virtual drum and measure how waves return from its edges.",
    "decision": "A finite-difference solver updates a 97 by 97 grid 240 times per simulated second. A movable probe records the membrane’s displacement even when the 3D view reaches its height limit.",
    "technical": "A fixed time step keeps the numerical solver independent of rendering speed. At lower frame rates it must run several updates per frame. Increasing the time step to catch up could destabilize the explicit solver.",
    "product": "Students can isolate the effect of edge motion. The model assumes a uniform membrane, small displacements and perfectly reflecting edges, so real drums can behave differently.",
    "inspect": "Compare Fixed edge and Free edge. Which one turns the first returning crest into a trough?",
    "stack": [
      "JavaScript",
      "Finite differences",
      "Typed arrays"
    ],
    "mode": "Numerical simulation"
  },
  "splitline": {
    "title": "Where did Norris gain time at Monza?",
    "intro": "Splitline lets racing fans compare two qualifying laps at the same point on the circuit.",
    "decision": "Python integrates each car’s speed over time to estimate distance and anchors both laps at the sector timing lines. The browser uses that shared distance to compare speed, throttle and elapsed time through a corner.",
    "technical": "I integrate speed with the trapezoidal rule and align sector boundaries across laps. Comparing at equal distance makes a corner easier to inspect, but positions between timing lines remain estimates.",
    "product": "Norris gained 130 ms on Piastri in the final sector. The timing identifies where the lead changed. An on/off brake signal cannot tell us how hard either driver braked or prove why the gap changed.",
    "inspect": "Compare Sector 2 and Sector 3. How did Norris turn a 21-millisecond deficit to Piastri into a 109-millisecond lead?",
    "stack": [
      "Python",
      "JavaScript",
      "Trapezoidal integration",
      "Interpolation"
    ],
    "mode": "2024 OpenF1 qualifying telemetry"
  },
  "apexlab": {
    "title": "Is more rear wing worth the drag?",
    "intro": "ApexLab lets racing fans test how car setup and rain might change a qualifying lap.",
    "decision": "The simulator estimates track curvature along a recorded lap. At each sample it adjusts elapsed time for drag, cornering grip, fuel and tires, then adds up the changes by sector.",
    "technical": "I reused the recorded racing line instead of solving for a new trajectory after each setup change. That keeps comparisons interactive but misses how a driver might adapt their line in rain.",
    "product": "A fan can vary rear wing angle while holding other inputs fixed. The recorded laps lack actual wing settings and fuel loads, so their time gaps provide context rather than a measure of prediction accuracy.",
    "inspect": "Compare Lap gap and Sector gap at Monza and Silverstone. Open Wing angle to see why a cornering gain can cost time on a straight.",
    "stack": [
      "JavaScript",
      "Track curvature estimation",
      "Aerodynamic modeling"
    ],
    "mode": "Simulation over OpenF1 telemetry"
  },
  "touchline": {
    "title": "How did four passes break a 2–2 tie?",
    "intro": "Touchline lets coaches replay the build-up to a shot and inspect the space around each player.",
    "decision": "Python packs tracking coordinates into fixed-size frames. The browser reads a frame directly by its byte offset and uses the same 25-frame-per-second clock to display players, passes and the score.",
    "technical": "I update the score at the end of each recorded goal event. A missing ball coordinate cannot erase a goal, but a mistimed event would shift the scoreboard even if the tracking data were accurate.",
    "product": "Voronoi regions show which player is nearest to each point. They assume equal reach in every direction. A player already running toward the ball may arrive first from farther away.",
    "inspect": "Compare Before shot and After shot at 80:41. Follow the four passes from Home 6 to Home 12 and check when the score changes.",
    "stack": [
      "Python",
      "JavaScript",
      "Voronoi diagrams",
      "Canvas"
    ],
    "mode": "Metrica Sports match replay"
  },
  "pitchvision": {
    "title": "Can a drone view reveal an open pass?",
    "intro": "PitchVision helps football analysts trace players from overhead footage and compare passing lanes on a pitch map.",
    "decision": "I group shirt-colored pixels, map detections to the pitch using four marked corners and match them to predicted player positions. For teammates within 40 m, I rank passing lanes by the nearest defender’s distance to the line segment.",
    "technical": "In a separate browser replay, high-quality resizing reduced false detections from 549 to 237 but matched 11 fewer labeled positions. I chose the cleaner overlay. The offline tracking benchmark uses a different processing path.",
    "product": "A coach can inspect an open lane, but the ranking uses a single frame. It ignores ball speed and defender reactions. With no ball labels the replay also leaves possession unknown, so the ranking is a prompt for review.",
    "inspect": "Compare Position checks and Quality. The offline tracker found 2,332 of 2,420 labeled positions. How often did it change a player’s identity?",
    "stack": [
      "JavaScript",
      "Color segmentation",
      "Inverse bilinear mapping",
      "Motion prediction"
    ],
    "mode": "Offline SoccerTrack evaluation and a separate browser replay check"
  }
}
