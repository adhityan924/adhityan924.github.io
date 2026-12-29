window.scienceCases = {
  "orbitwatch": {
    "title": "How close will Apophis come to Earth?",
    "intro": "OrbitWatch lets skywatchers compare an asteroid’s distance at a chosen time with its closest predicted pass.",
    "decision": "A Python gateway requests a day of positions from JPL Horizons and checks the spacing before caching the track. The browser interpolates between samples so the map and distance readout follow the same clock.",
    "technical": "Local interpolation keeps playback smooth without querying JPL on every frame. Positions between samples are estimates, so I request two-minute intervals for passes within 100,000 km and ten minutes otherwise.",
    "product": "A saved encounter lets everyone replay the same flyby. Distances start at Earth’s center, and newer observations can change the prediction.",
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
    "decision": "A browser worker tests 32 sets of ten control weights on the same 12 descents. The seven best scores shape the next generation. I select a controller on 48 validation flights, then test it on 200 unseen starts.",
    "technical": "Direct search tuned steering and thrust together and landed all 200 standard flights. It used six times as many training flights as the neural policies, which only chose braking profiles. That makes a direct ranking unfair.",
    "product": "The fuel comparison exposes a reliability cost. Raising the fuel penalty saved 95 kg per attempt on average but cost 11 landings in 200 stress tests.",
    "inspect": "Compare PPO, discrete SAC and Double DQN under Standard and Stress. Switch to Learning to see how policy search improved over 32 rounds.",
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
    "product": "High confidence alone leaves just 4% of detections to review. Weaker signals disappear, and several remaining pixels may still represent one fire.",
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
    "decision": "The search keeps Kepler’s original timestamps, including gaps. For each trial period from one to six days, it stacks observations by their place in the orbit and scores how consistently the star dims.",
    "technical": "I split each trial orbit into 160 bins and refine the strongest peak with 480. That saves computation over a full fine-grained search, but a narrow dip can get lost in the first pass.",
    "product": "Four known planets give students a catalog answer to check. Without stars that lack a transit, they cannot estimate how often the search raises false alarms.",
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
    "technical": "I favored availability over a synchronized snapshot. When buoy updates stop, aircraft and space station tracking still work. The layers can now show different points in time.",
    "product": "Grouping aircraft makes busy corridors easy to spot at a glance. You lose individual flight paths, and the map cannot distinguish quiet airspace from gaps in receiver coverage.",
    "inspect": "Compare Missing field and Offline feed. What can a buoy tell you about wave height when its wind reading is missing?",
    "stack": [
      "Python",
      "ThreadPoolExecutor",
      "Spatial aggregation",
      "JavaScript"
    ],
    "mode": "Saved snapshot with on-demand refresh"
  },
  "resonance": {
    "title": "What makes a reflected wave flip?",
    "intro": "Resonance lets physics students strike a virtual drum and measure how waves return from its edges.",
    "decision": "A finite-difference solver updates a 97 by 97 grid 240 times per simulated second. A movable probe records the membrane’s displacement even when the 3D view reaches its height limit.",
    "technical": "I kept the physics step independent of the display refresh rate. The same pulse follows the same calculation on different screens, but a slow frame can require several solver steps to catch up.",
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
    "technical": "I aligned laps by distance instead of elapsed time so both drivers reach the same corner under one cursor. Between timing lines the alignment depends on estimated positions.",
    "product": "Fans can locate a gain in a braking zone. The brake signal only shows on or off, so they cannot compare pedal pressure.",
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
    "product": "Fans can isolate a wing change, but the original wing angles and fuel loads are unknown. Recorded lap gaps cannot validate a setup prediction.",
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
    "technical": "I used completed goal events instead of inferring scores from ball coordinates. A tracking gap at the line cannot erase a goal, but the score now depends on the event log’s accuracy.",
    "product": "Nearest-player regions make open space easy to see. They ignore speed and direction, so the closest player may arrive second.",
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
    "decision": "The tracker maps clusters of shirt colors onto the field using four pitch corners. It predicts player motion between frames and ranks passes by the closest an opponent comes to each passing lane.",
    "technical": "I chose high-quality resizing for browser uploads. In a separate browser test on the SoccerTrack clip, it cut false detections from 549 to 237 but matched 11 fewer labeled positions than the default setting.",
    "product": "Analysts can select a player to explore passing lanes in their own footage. Without annotated ball positions, the replay leaves possession unknown.",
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
