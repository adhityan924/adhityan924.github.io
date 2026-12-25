window.scienceCases = {
  "orbitwatch": {
    "title": "How close will Apophis come to Earth?",
    "intro": "OrbitWatch lets skywatchers compare an asteroid’s distance at a chosen time with its closest predicted pass.",
    "decision": "A Python gateway checks the spacing of every position sample from JPL Horizons before caching the track. The browser interpolates between samples, so the map and distance readout can follow one clock without a network request every second.",
    "limit": "The distances are predictions measured from Earth’s centre and can change as observations improve.",
    "inspect": "Replay Apophis at closest approach and switch Earth to true scale.",
    "stack": [
      "Python",
      "JavaScript",
      "Cubic interpolation",
      "JPL Horizons"
    ],
    "mode": "Saved JPL predictions in the demo, with fresh queries available locally"
  },
  "downrange": {
    "title": "How does a booster learn to land?",
    "intro": "I trained a controller to land a simulated booster on a narrow pad. I compared direct policy search with PPO, discrete SAC and Double DQN. On each descent it corrects thrust and steering 20 times a second.",
    "decision": "I used reinforcement learning through direct policy search. A browser worker tests 32 sets of ten control weights on the same 12 descents. The seven highest scores guide the next generation. I select a checkpoint on 48 separate flights and evaluate it on 200 more.",
    "limit": "The search controller landed 200 of 200 standard flights. PPO landed 82, discrete SAC 66 and Double DQN 74 on one seed. Search trained on six times more flights and could also tune steering. The results apply to this planar simulation.",
    "inspect": "Compare On/off rules and Trained here. Open the live demo, select Training and switch to PPO. Compare generation 0 with 32. The neural policy picks a braking profile each second while a fixed controller steers.",
    "stack": [
      "JavaScript",
      "Web Workers",
      "Three.js",
      "Cross-entropy search",
      "PPO",
      "Discrete SAC",
      "Double DQN"
    ],
    "mode": "Simulated flights"
  },
  "fireline": {
    "title": "Which hotspots keep showing up?",
    "intro": "Fireline helps analysts explore a week of satellite heat detections across South America.",
    "decision": "The map bounds, satellite pass and confidence filters determine which observations enter the hourly chart. Moving the 24-hour window changes the points on the map while keeping the full week visible for comparison.",
    "limit": "Several pixels can capture the same event, so detection counts cannot establish the number of fires.",
    "inspect": "Zoom into a cluster and compare the daytime and nighttime peaks.",
    "stack": [
      "Python",
      "Canvas",
      "Spatial filtering",
      "Hourly aggregation"
    ],
    "mode": "Archived NASA FIRMS observations"
  },
  "transit": {
    "title": "How long is a year on another planet?",
    "intro": "Transit helps astronomy students recover a planet’s orbital period from tiny, repeating dips in starlight.",
    "decision": "The search preserves gaps in Kepler’s observations and tests periods from one to six days. It stacks measurements by their position in each trial orbit, scores the dips and refines the strongest peak before comparing it with NASA’s catalog.",
    "limit": "The four examples all host known planets, so they cannot establish a false alarm rate.",
    "inspect": "Select a second peak and watch how the dips line up across orbits.",
    "stack": [
      "Python",
      "FITS",
      "Phase folding",
      "Binned box search"
    ],
    "mode": "Archived Kepler photometry"
  },
  "meridian": {
    "title": "How fresh is each layer of the globe?",
    "intro": "Meridian gives explorers a single globe for aircraft concentrations, buoy readings and the space station’s position.",
    "decision": "The server fetches three feeds concurrently and groups aircraft into two-degree cells before returning counts. If one feed fails, its previous readings and timestamp stay visible while the other layers update.",
    "limit": "Coverage varies by region, so a blank patch can mean that no receiver reported there.",
    "inspect": "Refresh the globe and compare a buoy’s timestamp with the marine layer’s latest reading.",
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
    "decision": "A finite-difference solver advances a 97 by 97 grid in fixed steps of 1/240 second, independent of display speed. A movable probe records the full displacement even when the 3D view reaches its height limit.",
    "limit": "The model assumes a uniform membrane with small displacements and perfectly reflecting edges.",
    "inspect": "Run Pulse with Fixed and Free edges and compare the first returning wave.",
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
    "decision": "The pipeline integrates speed over time to estimate the distance each car travelled. It aligns both laps at the sector timing lines so one cursor can compare braking, throttle and elapsed time through a corner.",
    "limit": "The positions between timing lines are estimates, and the brake channel only records whether the pedal was pressed.",
    "inspect": "Follow Norris and Verstappen from sector one into sector two as the lead changes.",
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
    "decision": "The simulator estimates corner curvature along a recorded lap and uses it to weigh the cost of drag against the benefit of extra grip. It recalculates time at each sample so a gain in a bend can be compared with a loss on the next straight.",
    "limit": "The reference wing angles and fuel loads are assumptions because the recorded laps omit those settings.",
    "inspect": "Change only the rear wing at Monza, then repeat the comparison in rain.",
    "stack": [
      "JavaScript",
      "Track curvature estimation",
      "Aerodynamic modelling"
    ],
    "mode": "Simulation over OpenF1 telemetry"
  },
  "touchline": {
    "title": "How did four passes break a 2–2 tie?",
    "intro": "Touchline lets coaches replay the build-up to a shot and inspect the space around each player.",
    "decision": "Player positions and match events share a frame number at 25 frames per second. The score changes when a recorded goal event ends, which preserves a goal even when the ball disappears from tracking at the line.",
    "limit": "The nearest-player regions measure distance alone and cannot account for speed or direction.",
    "inspect": "Open the 80:41 goal and follow the four passes from Home 6 to Home 12.",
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
    "decision": "The tracker detects clusters of shirt colours and uses four pitch corners to map them onto the field. It uses velocity to match players across frames, then ranks passing lanes by the smallest gap between each line and an opponent.",
    "limit": "Possession requires annotated ball positions, so it remains unknown for uploaded videos.",
    "inspect": "Pause the reconstructed replay, select a player and inspect the clearance on a passing lane. Compare it with the next frame.",
    "stack": [
      "JavaScript",
      "Colour segmentation",
      "Inverse bilinear mapping",
      "Motion prediction"
    ],
    "mode": "Reconstructed SoccerTrack positions or your own video"
  }
}
