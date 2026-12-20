/* =====================================================================
   PROJECTS — edit this file to change what the site shows.
   Every project here gets a card on projects.html and its own page at
   project.html?p=<id>.

   id        short name used in the page link (no spaces)
   title     project name
   meta      who / when, shown under the title on the card
   summary   one or two sentences under the title on the project page
   headline  the one-line result shown in bold on the card
   tags      tools shown as pills
   cover     image used on the card
   card      three short bullets shown on the card
   gallery   photos on the project page: { src, caption, fit }
             fit:'contain' shows the whole image (use it for drawings);
             leave it out to crop the photo to fill its frame.
             Use src:'' for an empty slot that says "Add a photo".
   design    "Design Process" bullets
   outcome   "Outcome" bullets
   links     buttons at the bottom: [label, url]
   ===================================================================== */

window.PROJECTS = [
{
  id: 'smart-pet-door',
  title: 'Smart Pet Door',
  meta: 'ME 100 final project with Angel Sanchez Llamas, Fall 2026',
  summary: 'A sliding pet door that opens only when the pet’s collar and an animal are both at the door, logs every trip in or out, and sends updates to the owner’s phone.',
  headline: 'Opens only for the right pet and logs every trip in or out',
  tags: ['MicroPython', 'ESP32', 'SolidWorks', '3D Printing', 'Blynk IoT'],
  cover: 'assets/img/pet-door/door-front.jpg',
  card: [
    'Built a 12 × 15 in sliding panel on a 2020 V-slot rail, driven by a NEMA 17 stepper and GT2 belt.',
    'Programmed two ESP32s in MicroPython: a collar beacon and a door controller linked over ESP-NOW.',
    'Sent the pet’s location, a timestamped trip log and alerts to a Blynk phone app over Wi-Fi.'
  ],
  gallery: [
    { src: 'assets/img/pet-door/door-front.jpg', caption: 'Finished door from the outside, with the ultrasonic sensor housing above the opening' },
    { src: 'assets/img/pet-door/door-back-rail.jpg', caption: 'Inside of the door: stepper, V-slot rail, battery and wiring' },
    { src: 'assets/img/pet-door/collar.jpg', caption: 'Collar ESP32 in its 3D-printed case, tested on a stand-in pet' },
    { src: 'assets/img/pet-door/belt-drive.jpg', caption: 'Belt-drive layout: NEMA 17, GT2 belt and V-slot gantry plate', fit: 'contain' },
    { src: 'assets/img/pet-door/perfboard.jpg', caption: 'Perfboard layout for the door controller', fit: 'contain' },
    { src: 'assets/img/pet-door/breadboard.jpg', caption: 'Early breadboard test of the sensors and stepper driver' }
  ],
  design: [
    'Researched pet sitters, flap doors and microchip doors, and found none that combines secure access, remote monitoring and a record of where the pet is.',
    'Chose a two-check scheme, like two-factor login: the door opens only when the collar’s ID is close enough and an ultrasonic sensor sees an animal at the door.',
    'Measured the collar’s signal strength (RSSI) by hand to set a threshold of about 2 ft, which needed no GPS and was more precise than GPS.',
    'Designed and 3D-printed the motor mount, the sensor housings tilted 45° downward and the collar case in SolidWorks.',
    'Added two IR break beams to tell an exit from an entry and to stop and reopen the panel if the pet is in the way.',
    'Kept all safety logic on the door ESP32 so the door still works when Wi-Fi drops.'
  ],
  outcome: [
    'The door opened only with the collar present and an animal detected, and logged each trip as in or out.',
    'It detected the pet about 1–1.5 ft from the door, with the collar sending its ID 10 times a second. The panel took about 8 s to slide open.',
    'When an unknown animal was outside, the door stayed locked and the owner got an alert.',
    'We fixed noisy RSSI and false ultrasonic readings with moving averages, and fixed a bad sensor baseline by letting the door settle at startup.',
    'We showed it working in a live demo to the ME 100 professor and GSIs.'
  ],
  links: [['MicroPython code on GitHub', 'https://github.com/AngelLlamas/ME100-Smart-Pet-Door']]
},
{
  id: 'landing-gear-test-rig',
  title: 'Landing Gear Test Rig',
  meta: 'Cal Aero SAE, Mechanical Structures team, Fall 2026',
  summary: 'A modular rig built from T-slot framing to hold the team’s landing gear and test the loads it takes.',
  headline: 'Picked the design the team could actually build on schedule',
  tags: ['SolidWorks', 'T-Slot Framing', 'Design Selection'],
  cover: '',
  card: [
    'Designed the rig assembly in SolidWorks from T-slot framing, a custom plate and bar, and off-the-shelf fasteners.',
    'Compared teammates’ designs on cost, build time and how easy they were to manufacture.',
    'Chose the easier-to-build design even though it cost more, because manufacturing was the limiting factor.'
  ],
  gallery: [
    { src: '', caption: 'Rig assembly in SolidWorks (add a screenshot)' },
    { src: '', caption: 'Plate and bar detail (add a screenshot)' },
    { src: '', caption: 'Built rig or drawing sheet (add a photo)' }
  ],
  design: [
    'Laid out the frame from T-slot extrusions joined with corner brackets, so the rig can be taken apart and changed for new gear designs.',
    'Modeled a custom plate and bar to hold the landing gear, and used routing clamps and U-bolts sized from the supplier’s load tables.',
    'Compared the team’s design options on cost, build time and manufacturing feasibility.',
    'Kept both teammates involved after the decision so their ideas carried into the final design.',
    'Add: the loads the rig applies and how you checked the rig against them.'
  ],
  outcome: [
    'Picked the design that was easier to manufacture, which kept the rig on schedule.',
    'Add: what the rig has tested so far, and any numbers (loads, deflection, weight).',
    'Add: what you would change in the next version.'
  ],
  links: []
},
{
  id: 'data-center-exergy',
  title: 'Exergy Analysis of a Liquid-Cooled Data Center',
  meta: 'ME 40 final project with Boyi Hu and Deetya Srivatsavaya, Fall 2026',
  summary: 'A MATLAB model of how chip temperature changes the exergy destroyed in a liquid-cooled GPU server, and how much can be saved by cooling with hot water and reusing the heat.',
  headline: 'About 15% less exergy destroyed when chips run at 85 °C instead of 35 °C',
  tags: ['MATLAB', 'Thermodynamics', 'Exergy Analysis'],
  cover: 'assets/img/exergy/chip-sweep.jpg',
  card: [
    'Modeled single-phase water cold plates with energy, entropy and exergy balances, using water properties from Table A-4.',
    'Swept chip temperature from 35 °C to 85 °C and ambient temperature from 0 °C to 35 °C.',
    'Modeled IBM Aquasar-style hot-water cooling with 25–100% of the heat reused to heat a building.'
  ],
  gallery: [
    { src: 'assets/img/exergy/chip-sweep.jpg', caption: 'Exergy destroyed in the chip and cold plate falls as chip temperature rises', fit: 'contain' },
    { src: 'assets/img/exergy/heat-reuse.jpg', caption: 'Useful exergy sent to a building for different shares of heat reused', fit: 'contain' },
    { src: 'assets/img/exergy/chip-sweep-v1.jpg', caption: 'Earlier run of the chip temperature sweep', fit: 'contain' }
  ],
  design: [
    'Set up the problem: data centers turn almost all their electricity into heat and throw most of it away.',
    'Split the model into four MATLAB files: inputs, the exergy model, balance checks, and tables and plots, all run from one Live Script.',
    'Assumed steady flow, a uniform chip temperature and compressed-liquid water, and checked that every destruction term equals T₀·S_gen.',
    'Wrote a sweep helper that reruns the model for one changing input at a time.',
    'Compared four candidate sites in the continental US for the hot-water and heat reuse design.'
  ],
  outcome: [
    'Raising chip temperature from 35 °C to 85 °C cut exergy destroyed in the chip and cold plate from about 5.3 kW to 4.5 kW (about 15% less).',
    'The outlet water reaches the 45 °C a building can use once chips run at about 60 °C.',
    'With all the heat reused, about 0.75 kW of useful exergy reached the building at 85 °C.',
    'Exergy destroyed rises in direct proportion to ambient temperature, so cooler sites waste less.'
  ],
  links: []
},
{
  id: 'air-fryer-cad',
  title: 'Air Fryer CAD Assembly',
  meta: 'Personal project, Fall 2026',
  summary: 'A full SolidWorks model of my own air fryer: five parts, a mated assembly, an exploded view and a seven-sheet drawing set.',
  headline: '5 parts, a mated assembly and a 7-sheet drawing set',
  tags: ['SolidWorks', 'Engineering Drawings', 'Assembly'],
  cover: 'assets/img/air-fryer/cover.jpg',
  card: [
    'Modeled the body, basket, plate, handle and power cord as separate parts.',
    'Mated the parts into one assembly with an exploded view and a bill of materials.',
    'Made a dimensioned drawing for every part, with section and detail views.'
  ],
  gallery: [
    { src: 'assets/img/air-fryer/assembly.jpg', caption: 'Exploded assembly in SolidWorks', fit: 'contain' },
    { src: 'assets/img/air-fryer/assembly-drawing.jpg', caption: 'Assembly drawing with the bill of materials', fit: 'contain' },
    { src: 'assets/img/air-fryer/body-drawing.jpg', caption: 'Air fryer body: key dimensions and fillets', fit: 'contain' },
    { src: 'assets/img/air-fryer/basket-drawing.jpg', caption: 'Basket drawing with section and detail views', fit: 'contain' },
    { src: 'assets/img/air-fryer/plate-drawing.jpg', caption: 'Plate with its air-flow hole pattern', fit: 'contain' },
    { src: 'assets/img/air-fryer/handle-drawing.jpg', caption: 'Handle and its connection to the basket', fit: 'contain' }
  ],
  design: [
    'Chose my own air fryer as the subject, with freedom to make my own design choices.',
    'Modeled each part as its own SolidWorks part, starting with the body and building the basket and plate to fit inside it.',
    'Mated the parts so the basket slides into the body and the handle locks onto the basket.',
    'Worked through setbacks with the curved surfaces, fillets and mates until the parts fit with no interference.'
  ],
  outcome: [
    'Finished a complete assembly with an exploded view and a 5-item bill of materials.',
    'Made a 7-sheet drawing set: one assembly sheet and a dimensioned drawing for each part.',
    'Add: what you learned or would change next time.'
  ],
  links: []
},
{
  id: 'sfo-fitness-center-piping',
  title: 'Plumbing Design for an Airport Fitness Center',
  meta: 'Mechanical Engineering Intern, San Francisco International Airport, Summer 2026',
  summary: 'Sized and routed the domestic water and sanitary waste piping for a new fitness center on SFO’s West Campus. My design went into the final mechanical drawing set.',
  headline: 'Design used in the final mechanical drawing set',
  tags: ['Revit', 'Pipe Sizing', 'Plumbing Design'],
  cover: '',
  card: [
    'Found the water flow for every fixture and added up the flow on each branch.',
    'Sized the cold water, hot water and sanitary waste pipes to those flows.',
    'Routed the piping in Revit around architectural conflicts and cut pipe length by 25%.'
  ],
  gallery: [
    { src: '', caption: 'Piping plan (add an image once SFO approves sharing it)' },
    { src: '', caption: 'Pipe sizing detail (add an image)' },
    { src: '', caption: 'Site or field photo (add a photo)' }
  ],
  design: [
    'Found the water flow for each fixture: lavatories, water closets, urinals, showers and floor drains.',
    'Added up the flow on each branch and sized the cold water, hot water and sanitary waste pipes to match.',
    'Routed the piping in Revit around architectural conflicts.'
  ],
  outcome: [
    'The design was used in the final mechanical drawing set for the project.',
    'Cut total pipe length by 25% compared with the first layout.',
    'Add: anything else the team said about the design.'
  ],
  links: []
},
{
  id: 'heat-distribution-plate',
  title: 'Heat Distribution in a Plate',
  meta: 'ENGN 38 project with Wilson Leung, December 2025',
  summary: 'A MATLAB program that finds and animates the steady-state temperature across a 10 × 10 plate with a finite-difference averaging method.',
  headline: 'Converged in 518 iterations to within 0.01 °C',
  tags: ['MATLAB', 'Numerical Methods', 'Simulation'],
  cover: 'assets/img/heat-plate/heat-map.jpg',
  card: [
    'Wrote three custom MATLAB functions: plate38, matrix_distribute38 and matrices_equiv.',
    'Updated each point to the average of its neighbors until no point changed by more than 0.01 °C.',
    'Animated the plate heating up as the solution converged.'
  ],
  gallery: [
    { src: 'assets/img/heat-plate/heat-map.jpg', caption: 'Steady-state temperature across the 10 × 10 plate', fit: 'contain' },
    { src: 'assets/img/heat-plate/tile.jpg', caption: '3D view of a heated plate', fit: 'contain' }
  ],
  design: [
    'Split the plate into a 10 × 10 grid with fixed edge temperatures and a heat source.',
    'Wrote matrix_distribute38 to set each interior point to the average of its four neighbors.',
    'Wrote matrices_equiv to stop the loop once every point changed by less than 0.01 °C.',
    'Wrote plate38 to run the loop and animate each step as a heat map.'
  ],
  outcome: [
    'With one heat source, the solution converged in 518 iterations.',
    'The animation shows heat spreading from the source until the plate settles.'
  ],
  links: [['Code on GitHub', 'https://github.com/Nolan-P2/heat-conduction-simulator']]
}
];
