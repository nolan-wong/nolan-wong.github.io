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
  meta: '',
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
    { src: 'assets/img/pet-door/report-preview.jpg', caption: 'ME 100 project report: The Smart Pet Door (full PDF linked below)', fit: 'contain' }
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
    'It detected the pet about 1–1.5 ft from the door, with the collar sending its ID 10 times a second. The panel took about 8 seconds to slide open.',
    'When an unknown animal was outside, the door stayed locked and the owner got an alert.',
    'We fixed noisy RSSI and false ultrasonic readings with moving averages, and fixed a bad sensor baseline by letting the door settle at startup.',
    'Demonstrated the complete system, from pet detection to owner notification, to a panel of engineering faculty.'
  ],
  links: [['MicroPython code on GitHub', 'https://github.com/AngelLlamas/ME100-Smart-Pet-Door'], ['Project report (PDF)', 'assets/docs/ME100_Smart_Pet_Door_Report.pdf'], ['Project video (YouTube)', 'https://youtu.be/xj35j-ZEvcM']]
},
{
  id: 'landing-gear-test-rig',
  title: 'Modular Landing Gear Test Rig',
  meta: 'Cal Aero SAE, Mechanical Structures team, Aug 2026 to present',
  summary: 'A modular test rig that mounts the team’s landing gear to a Smith machine, so weight can be added to or removed from the bar to measure how much load the gear can take.',
  headline: 'Built a modular test rig that lets different landing gear designs attach quickly and easily',
  tags: ['SolidWorks', 'Ansys', 'Hand Calculations', 'Load Testing'],
  cover: 'assets/img/landing-gear/smith-concept.jpg',
  card: [
    'Designed a plate that attaches to the landing gear and a U-bolt lock that secures the plate and gear to the Smith machine bar.',
    'Calculated landing impact force by hand to set a 35–60 lb load requirement, then ran Ansys simulations showing a safety factor of 2.8.',
    'Load tested the gear to 47 lb with no permanent deformation; deflection matched Ansys within 5%.'
  ],
  gallery: [
    { src: 'assets/img/landing-gear/smith-concept.jpg', caption: 'Concept: the landing gear hangs from the middle of the Smith machine bar, and the bar and weights slide down the rails so the gear takes the load', fit: 'contain' },
    { src: 'assets/img/landing-gear/bar-attachment.jpg', caption: 'Smith machine bar attachment that holds the rig on the bar', fit: 'contain' },
    { src: 'assets/img/landing-gear/routing-clamp.jpg', caption: 'Steel routing clamp (McMaster-Carr 9429T36) used in the rig', fit: 'contain' },
    { src: 'assets/img/landing-gear/u-bolt-spec.jpg', caption: 'U-bolt spec sheet (standard U-bolt with 4 hex nuts) used to size the clamps by pipe size and max load', fit: 'contain' },
    { src: '', caption: 'Ansys stress results (add a screenshot)' },
    { src: '', caption: 'Rig on the Smith machine (add a photo)' }
  ],
  design: [
    'Calculated the impact force of a landing by hand, setting the requirement that the rig hold at least 35 to 60 lb.',
    'Built the rig around a Smith machine, so weight plates can be added to or removed from the bar to change the load on the gear.',
    'Designed a plate that attaches directly to the landing gear, and a U-bolt lock, sized from the supplier’s spec sheet, that secures the plate and gear to the bar.',
    'Kept the rig modular, so different landing gear designs can be mounted and tested.',
    'Compared teammates’ designs on cost, build time and how easy they were to manufacture, and chose the easier-to-build design because manufacturing was the limiting factor.',
    'Conducted material analysis to select rig materials.'
  ],
  outcome: [
    'Built a modular test rig that lets different landing gear designs attach quickly and easily.',
    'Gave the team a way to apply large loads to the landing gear and measure its deflection and deformation under repeated loading.',
    'Manufactured the rig within a 2-month timeline, leaving the team time to test the landing gear before competition.',
    'Simulated the landing gear under load in Ansys and compared it with physical tests on the rig up to 47 lb, with measured deflection matching Ansys within 5%; the rig has a safety factor of 2.8.'
  ],
  links: [['U-bolt spec sheet (PDF)', 'assets/docs/U_Bolt_Spec_Fig137.pdf']]
},
{
  id: 'data-center-exergy',
  title: 'Exergy Analysis of a Liquid-Cooled Data Center',
  meta: '',
  summary: 'A MATLAB model of how chip temperature changes the exergy destroyed in a liquid-cooled GPU server, and how much can be saved by cooling with hot water and reusing the heat.',
  headline: 'About 15% less exergy destroyed when chips run at 85 °C instead of 35 °C',
  tags: ['MATLAB', 'Thermodynamics', 'Exergy Analysis'],
  cover: 'assets/img/exergy/chip-sweep.jpg',
  card: [
    'Led modeling on a 3-person team: a MATLAB exergy model of a liquid-cooled 8-GPU server (5.6 kW).',
    'Checked every run with 7 automated second-law checks, then swept chip and ambient temperature.',
    'Showed that 85 °C chips allow about 4 kW of waste heat to be reused for building heating.'
  ],
  gallery: [
    { src: 'assets/img/exergy/chip-sweep.jpg', caption: 'Exergy destroyed in the chip and cold plate falls as chip temperature rises', fit: 'contain' },
    { src: 'assets/img/exergy/heat-reuse.jpg', caption: 'Useful exergy sent to a building for different shares of heat reused', fit: 'contain' },
    { src: 'assets/img/exergy/water-exergy.jpg', caption: 'Exergy carried away by the outlet water rises with chip temperature', fit: 'contain' },
    { src: 'assets/img/exergy/chip-sweep-v1.jpg', caption: 'Earlier run of the chip temperature sweep', fit: 'contain' },
    { src: 'assets/img/exergy/live-script.jpg', caption: 'First page of the MATLAB Live Script (full PDF linked below)', fit: 'contain' }
  ],
  design: [
    'Set up the problem: data centers turn almost all their electricity into heat and throw most of it away.',
    'Led modeling on a team of 3 and built the model of a liquid-cooled 8-GPU server (5.6 kW) from control-volume energy and exergy balances.',
    'Split the model into four MATLAB files: inputs, the exergy model, balance checks, and tables and plots, all run from one Live Script.',
    'Assumed steady flow, a uniform chip temperature and compressed-liquid water, and validated every run with 7 automated second-law checks.',
    'Wrote a sweep helper that reruns the model for one changing input at a time.',
    'Compared four candidate sites in the continental US for the hot-water and heat reuse design.'
  ],
  outcome: [
    'All 7 automated energy, entropy and exergy checks passed for both the baseline and the hot-water case.',
    'Raising chip temperature from 35 °C to 85 °C cut exergy destroyed in the chip and cold plate from 5.27 kW to 4.49 kW (14.8% less).',
    'The outlet water reaches the 45 °C a building can use once chips run at about 60 °C.',
    'At 85 °C, reusing 80% of the heat delivered 4.26 kW of heat and 0.66 kW of useful exergy to the building; reusing all of it delivered 0.83 kW of exergy.',
    'Exergy destroyed rises in direct proportion to ambient temperature, about 16 to 18 W for every degree, so cooler sites waste less.'
  ],
  links: [['MATLAB code on GitHub', 'https://github.com/nolan-wong/nolan-wong.github.io/tree/main/code/me40-data-center-exergy'], ['Live Script (PDF)', 'assets/docs/ME40_Data_Center_Exergy_Live_Script.pdf']]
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
    'Chose my own air fryer as the subject and measured the real unit to get realistic dimensions for the CAD model.',
    'Modeled each part as its own SolidWorks part, starting with the body and building the basket and plate to fit inside it.',
    'Mated the parts so the basket slides into the body and the handle locks onto the basket.',
    'Worked through setbacks with the curved surfaces, fillets and mates until the parts fit with no interference.'
  ],
  outcome: [
    'Finished a complete assembly with an exploded view and a 5-item bill of materials.',
    'Made a 7-sheet drawing set: one assembly sheet and a dimensioned drawing for each part.',
    'Mated the parts to a 0.001 in tolerance, so every part fit with no interference and no unwanted play.'
  ],
  links: []
},
{
  id: 'sfo-fitness-center-piping',
  title: 'Plumbing Design for an Airport Fitness Center',
  meta: 'Mechanical Engineering Intern, San Francisco International Airport, Summer 2026',
  summary: 'Designed and sized the domestic cold water, hot water and sanitary waste piping for the toilet rooms of a new fitness center on SFO’s West Campus. My Revit sheets went into the design development set.',
  headline: 'Cut total pipe length by 25%; sheets used in the final drawing set',
  tags: ['Revit', 'Pipe Sizing', 'Plumbing Design'],
  cover: 'assets/img/sfo/water-detail.jpg',
  card: [
    'Found the water demand for every fixture and added up the flow on each branch.',
    'Sized the cold water, hot water, hot water return and sanitary waste piping to those flows.',
    'Routed the piping in Revit around architectural elements, cutting total pipe length by 25%.'
  ],
  gallery: [
    { src: 'assets/img/sfo/water-detail.jpg', caption: 'Cold water (blue), hot water (red) and hot water return (green) through the restrooms', fit: 'contain' },
    { src: 'assets/img/sfo/waste-detail.jpg', caption: 'Sanitary waste and vent piping through the same restrooms', fit: 'contain' },
    { src: 'assets/img/sfo/water-sheet.jpg', caption: 'Sheet P2.1.1: enlarged plan, domestic cold and hot water', fit: 'contain' },
    { src: 'assets/img/sfo/waste-sheet.jpg', caption: 'Sheet P2.1.2: enlarged plan, waste and vent', fit: 'contain' }
  ],
  design: [
    'Found the water flow for each fixture: lavatories, water closets, urinals, showers, floor drains, the mop sink and the drinking fountain.',
    'Added up the flow on each branch and sized the pipes to keep the flow where it should be: 2 in cold water, 1-1/2 in hot water and 1/2 in hot water return at the main runs.',
    'Routed the piping in Revit around walls, footings and other architectural elements.',
    'Routed a 3/4 in condensate line to the mop sink with a 2 in air gap and 1/8 in per foot slope.'
  ],
  outcome: [
    'Cut total pipe length by 25% compared with the first layout.',
    'Both sheets (P2.1.1 and P2.1.2) went into the design development set.',
    'Designed and sized the domestic water and sanitary waste piping to meet California Plumbing Code requirements.'
  ],
  links: [['Cold and hot water sheet (PDF)', 'assets/docs/SFO_Fitness_Center_DCW_DHW_Piping.pdf'], ['Waste and vent sheet (PDF)', 'assets/docs/SFO_Fitness_Center_Sanitary_Waste_Piping.pdf']]
},
{
  id: 'heat-distribution-plate',
  title: 'Heat Distribution in a Plate',
  meta: '',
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
    'Modeled the plate as a 10 × 10 grid of points and used the finite difference method, where each interior point’s steady-state temperature equals the average of its four neighbors.',
    'Set fixed temperatures along the edges and placed a heat source on the plate to define the boundary conditions.',
    'Chose an iterative averaging method instead of solving one large system of equations, which kept the code simple and made each step easy to animate.',
    'Broke the program into three custom MATLAB functions so each one handled a single job: updating the grid, checking convergence and running the simulation.',
    'Tested the program with different heat source positions and edge temperatures to make sure the results made physical sense, for example that heat always flowed from hot to cold.'
  ],
  outcome: [
    'With one heat source, the solution converged in 518 iterations.',
    'The animation shows heat spreading from the source until the plate reaches an equilibrium state.',
    'Built a reusable simulation that can run with any heat source position or edge temperature by changing a few inputs.'
  ],
  links: [['Code on GitHub', 'https://github.com/nolan-wong/heat-conduction-simulator']]
}
];
