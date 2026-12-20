# ESSLCE Past-Paper Analysis: Progress Log

**Last updated:** 2026-12-19 (Entrance rebuild finished, Steps 1 to 7; next job is Section 14: "Build this subject")
**Current subject:** Physics (1 of 6 subjects)
**Current step:** Entrance rebuild is done (Section 13). The next job is Section 14: make every non-Physics subject work like Physics from one "Build this subject" button. Start there.

---

## 0. Instructions for any AI agent picking this up

Read this whole file first, then continue from "Section 7: Next actions". Do not redo finished work.

**Project goal.** The user is preparing for the Ethiopian national exam (ESSLCE). It covers concepts from 6 subjects. Rather than study everything, the user wants to study only the topics most likely to appear, found by analyzing past papers.

**Honest framing to keep.** Past papers show what is *most likely*, never what is *guaranteed*. Rank topics by probability (Must / Should / Skip-if-short), do not promise anything.

**Working rules the user set:**
1. Do one subject at a time and finish it fully before starting the next.
2. Keep everything short, simple and NOT overwhelming.
3. At the start of each new task, treat older uploaded files as outdated and ask which current files are needed.
4. Past exams arrive as PDFs, sometimes photo scans with no copyable text (extract by reading the images).
5. After every action, update this log: refresh the status tables, add data to the dataset sections, and append a line to the Changelog (Section 9).

**Pipeline (agreed plan):**
1. User feeds the exams, one subject at a time, in year order.
2. Organize all questions into a tracker (spreadsheet planned): subject, year, question number, topic, question type, answer.
3. Pattern analysis: frequency, mark weight, trends over years, how each topic is usually asked. Rank every topic as Must, Should, or Skip-if-short.
4. Map ranked topics to the user's textbooks and course outlines (the user will supply them). Produce a short, time-focused study guide per subject and a 2-week or 4-week plan.
5. Optional: practice questions modeled on repeating patterns, for the weakest subjects only.

---

## 1. Status overview

| Subject | 2016 | 2017 | 2018 | Tracker built | Pattern analysis | Study guide |
|---|---|---|---|---|---|---|
| Physics | Part 1 only (Q1-21 of 60) | Done (all 60, official EAES paper) | Done (all 60, but a third-party mock, see Section 5) | Yes (`Physics_Tracker.xlsx`) | Done (Section 12) | No |
| Chemistry, SAT, Maths, Biology, English | Not started | | | | | |

The other 5 subjects: Chemistry, SAT, Maths, Biology, English (app slots 2 to 6, in that order).

**Input files received so far**

| File | Contents | Status |
|---|---|---|
| `Physics_2016_Entrance_with_answer_part-1__Entrance_Zone_.pdf` | Physics ESSLCE Hamle 2016 E.C. (July 2024), booklet 177, photo scans, Q1-21, has someone's pen-marked answers | Extracted |
| `2017_Physics_Matric_Exam_...pdf` | Physics ESSLCE Sene 2017 E.C. (June/July 2025), booklet 321, clean PDF, all 60 questions, no printed answers | Extracted |
| 2016 part 2 (Q22-60) | Not received. May exist. | Ask user |
| `Physics_.PDF` (Falcon Academy) | Physics EUEE 2004-2008 E.C, Grade 11 and 12, grouped by unit, only a few questions per unit per year (NOT full papers). Text PDF with some yellow-highlighted options (unverified). | Filtered, see Section 10 |
| `2018_Physics_1st_Round_Online_Exam.pdf` | "2018 Physics Online Entrance Exam" by Entrance Tricks (text PDF, 21 pages), all 60 questions plus a printed answer key. It looks like a third-party practice mock ("1st round online exam"), NOT the official EAES paper. | Extracted |

---

## 2. Physics 2016: dataset (Q1-21 only)

Notes: Q11 and Q12 had their numbers cut off in the photo and were numbered by sequence. Answers were all solved independently. 19 of 21 match the pen marks on the user's copy. Two differ, listed in Section 5.

| Q | Topic | Type | Gist | Ans |
|---|---|---|---|---|
| 1 | Elasticity | Concept | Tensile strain = x / L | A |
| 2 | Rotation | Concept | Moment of inertia does NOT depend on angular speed | C |
| 3 | Equilibrium | Concept | Static vs dynamic equilibrium | A |
| 4 | Rotation | Concept | Couple: torques of the two forces in the same direction | D |
| 5 | Heat | Concept | Heat vs temperature | A |
| 6 | Physics and society | Concept | Physics vs biology (odd one out) | C |
| 7 | Physics and society | Concept | Physics vs medicine (medical physics) | D |
| 8 | Work and energy | Concept | Mechanical energy lost in collision with ground | A |
| 9 | Fluids | Calc | Capillary rise h = 2T cos(theta) / (rho g r) = 0.66 m | B |
| 10 | Heat transfer | Calc | Conduction through two joined rods, junction 53 C | D |
| 11 | Forces of nature | Concept | Strong nuclear force holds the nucleus together | A |
| 12 | Momentum and impulse | Concept | Impulse is in the direction of the momentum change | C |
| 13 | Vectors | Calc | Resultant of three displacements = 31.6 m | D |
| 14 | Vectors | Concept/calc | Collinear pair: E = -i + j and F = 3i - 3j | A |
| 15 | Kinematics | Calc | Vertical throw 12 m/s, speed at 4 m = 8 m/s | C |
| 16 | Projectile motion | Derivation | R = 4 h_max / tan(theta) | B |
| 17 | Friction | Calc | mu_k = 0.5 | C |
| 18 | Energy conservation | Calc | Kicked ball, speed at 3 m height = 14 m/s | A |
| 19 | Rotation | Calc | Torque = I x alpha = 400 N m | B |
| 20 | Circular motion | Concept | Vertical circle forces; at D radial force = tension | D |
| 21 | Fluids | Concept | Gauge pressure = absolute minus atmospheric | A |

---

## 3. Physics 2017: dataset (all 60 questions)

All answers solved independently (the paper has no printed key). Questions marked * need a double check (Section 5).

| Q | Topic | Type | Gist | Ans |
|---|---|---|---|---|
| 1 | Vectors | Concept | Vector quantity = magnitude and direction | A |
| 2 | Dynamics | Concept | Newton's first law | D |
| 3 | Kinematics | Concept | Distance vs displacement | C |
| 4 | Kinematics | Concept | Uniformly accelerated motion: acceleration constant | B |
| 5 | Vectors | Calc | Impossible resultant of 4 m and 3 m is 12 m | D |
| 6 | Kinematics | Calc | Train, a = 5, reaches 30 m/s in 4 s, distance in 8 s = 240 m | C |
| 7 | Equilibrium | Concept | Linear equilibrium: acceleration is zero | B |
| 8 | Dynamics | Concept | Friction from surface bumps | D |
| 9 | Work and energy | Concept | Ball falling: work by gravity is positive | C |
| 10 | Work and energy | Concept | Mechanical energy = KE + PE | A |
| 11 | Dynamics | Calc | F1 - F2 = ma, F1 = 4 N | D |
| 12 | Momentum and impulse | Calc | Tennis ball impulse = 7 kg m/s | C |
| 13 | Simple machines | Concept | Effort | C |
| 14 | Waves | Concept | Transverse vs longitudinal | C |
| 15 | Fluids | Concept | Apparent weight = weight in air minus buoyant force | B |
| 16 | Simple machines | Calc | AMA of inclined plane = 1/(sin + mu cos) | B |
| 17 | Simple machines | Calc | Wheel and axle efficiency = 60% | A |
| 18 | Momentum and impulse | Calc | Collision, v_B = 4.33 m/s positive | D |
| 19 | Heat | Concept | Heat capacity (heat for 1 C rise of a given substance) | B |
| 20 | Waves | Concept | Diffraction more observable through a narrow gap | D |
| 21 | Heat | Concept | Area expansion A = A0(1 + 2 alpha dT) | C |
| 22 | Fluids | Calc | Mercury barometer height = 76 cm | D |
| 23 | Fluids | Calc | Absolute pressure at 100 m depth = 1.13e6 Pa | A |
| 24 | Heat | Calc | Ice at -20 C to water at 10 C, 5 kg = 2.1e6 J | A |
| 25 | Electrostatics | Concept | Electric field definition | B |
| 26 | Waves/sound | Concept | Speed of sound vs medium (*see Section 5) | A* |
| 27 | Current electricity | Concept | Circuit: R1 in series with the R3/R4 combination | A |
| 28 | Electrostatics | Calc | E = kQ/r^2 = 9e9 N/C | C |
| 29 | Current electricity | Calc | Wire stretched to 2L, A/2: R = 24 ohm | B |
| 30 | Magnetism | Calc | B near a long wire = 5e-5 T | B |
| 31 | Vectors | Concept | ab cos(alpha) = scalar product | A |
| 32 | Optics | Concept | Real images can be shown on a screen | D |
| 33 | Kinematics | Concept | s = v_i t + 0.5 a t^2 (*B and D both valid, see Section 5) | B* |
| 34 | Optics | Calc | Critical angle 53 deg, n = 1.25 (*typo in option, see Section 5) | A* |
| 35 | Vectors | Calc | Unit vector of (3i - 4j) = 0.6i - 0.8j | C |
| 36 | Vectors | Calc | Resultant of 75 N and 100 N forces = 125 N north, 12.5 cm | D |
| 37 | Circular motion | Concept | Conical pendulum, centripetal part is T sin(theta) | A |
| 38 | Forces of nature | Concept | Gravity keeps planets in orbit | B |
| 39 | Work and energy | Calc | Spring PE scales with x^2: 1080 J | C |
| 40 | Kinematics | Calc | v-t graph, displacement over 14 s = 90 m | B |
| 41 | Work and energy | Calc | Crane, power 50 kW, 10000 kg, 20 m: 40 s | B |
| 42 | Rotation / centre of mass | Calc | Centre of mass = (-5 cm, 3.75 cm) | D |
| 43 | Physics and society | Concept | Physics concepts in mechanical engineering | A |
| 44 | Physics and technology | Concept | Infrared device principle | D |
| 45 | Heat | Concept | Liquid to gas: heat absorbed, temperature constant | C |
| 46 | Projectile motion | Concept | Horizontal launch: horizontal acceleration is zero | B |
| 47 | Projectile motion | Derivation | R = 4H / tan(theta) | D |
| 48 | Rotation | Calc | Moment of inertia about y-axis = 184 kg m^2 | A |
| 49 | Fluids | Concept | Flow rate = volume per unit time | B |
| 50 | States of matter | Concept | Solids incompressible because atoms are fixed and held together | A |
| 51 | Magnetism | Concept | Cutting a magnet gives two magnets, each with N and S | C |
| 52 | Rotation | Calc | v = omega r = 100 m/s | C |
| 53 | Gravitation | Calc | Gravitational force of 50 kg and 55 kg at 2 m = 4.6e-8 N | D |
| 54 | Fluids | Calc | Hydraulic lift, larger piston area = 7.85 m^2 | C |
| 55 | Magnetism | Concept | Field around a wire forms circles | D |
| 56 | Semiconductors | Concept | Group III doping gives P-type | B |
| 57 | Current electricity | Concept | Plastic insulates: electrons tightly bound | D |
| 58 | Semiconductors | Concept | Diode I-V: rapid rise after cut-in voltage in forward bias | C |
| 59 | Semiconductors | Concept | Half-wave rectifier: conducts in second half-cycle | C |
| 60 | Magnetism | Calc | Induced emf = B dA/dt = 1.0e-3 V | A |

---

## 4. Early topic frequency

**2017 (full paper, 60 questions)**

| Topic | Questions | Count |
|---|---|---|
| Vectors | 1, 5, 31, 35, 36 | 5 |
| Fluids | 15, 22, 23, 49, 54 | 5 |
| Kinematics (incl. v-t graph) | 3, 4, 6, 33, 40 | 5 |
| Dynamics, equilibrium | 2, 7, 8, 11 | 4 |
| Work, energy, power | 9, 10, 39, 41 | 4 |
| Rotation, circular motion, centre of mass | 37, 42, 48, 52 | 4 |
| Heat and thermal | 19, 21, 24, 45 | 4 |
| Magnetism and induction | 30, 51, 55, 60 | 4 |
| Simple machines | 13, 16, 17 | 3 |
| Waves and sound | 14, 20, 26 | 3 |
| Current electricity | 27, 29, 57 | 3 |
| Semiconductors | 56, 58, 59 | 3 |
| Projectile motion | 46, 47 | 2 |
| Momentum and impulse | 12, 18 | 2 |
| Optics | 32, 34 | 2 |
| Electrostatics | 25, 28 | 2 |
| Forces of nature, gravitation | 38, 53 | 2 |
| Physics and society/technology | 43, 44 | 2 |
| States of matter | 50 | 1 |

Style mix 2017: about 40% calculations, 60% concept or definition.

**2016 (Q1-21 only, not final):** Rotation 3 (Q2, Q4, Q19), Fluids 2 (Q9, Q21), Vectors 2 (Q13, Q14), Kinematics and projectile 2 (Q15, Q16), Heat 2 (Q5, Q10), Physics and society 2 (Q6, Q7), plus one each on elasticity, equilibrium, energy, forces of nature, impulse, friction and circular motion. About 11 concept and 8 to 10 calculation questions.

**Provisional repeats across 2016 and 2017 (to be confirmed once more data is in):**
- Projectile range vs maximum height, R = 4H/tan(theta): 2016 Q16 and 2017 Q47 (same question).
- Gauge vs absolute pressure: 2016 Q21, 2017 Q23.
- Impulse and momentum: 2016 Q12, 2017 Q12 and Q18.
- Forces of nature: 2016 Q11, 2017 Q38.
- Physics in society and technology: 2016 Q6-7, 2017 Q43-44.
- Vectors and rotation: several questions in both years.

**2018 (full paper, 60 questions; third-party mock, provisional)**

| Topic | Questions | Count |
|---|---|---|
| Kinematics (incl. relative velocity, graphs) | 9, 13, 24, 33, 46, 52 | 6 |
| Magnetism and induction | 6, 7, 16, 35, 36, 56 | 6 |
| Optics (lenses, refraction, eye) | 12, 34, 38, 45, 60 | 5 |
| Work, energy | 1, 20, 31, 51 | 4 |
| Fluids | 15, 37, 44, 55 | 4 |
| Heat | 41, 50, 57, 58 | 4 |
| Electrostatics | 18, 22, 27, 42 | 4 |
| Vectors | 30, 47, 53 | 3 |
| Rotation, circular motion, centre of mass | 4, 10, 59 | 3 |
| Forces of nature, nuclear, gravitation | 8, 19, 29 | 3 |
| Semiconductors and electronics | 11, 14, 28 | 3 |
| Simple machines | 17, 48, 54 | 3 |
| Physics in society and technology | 5, 32, 43 | 3 |
| Elasticity | 21, 39 | 2 |
| Waves and sound | 40, 49 | 2 |
| Current electricity | 2, 23 | 2 |
| Projectile motion | 25 | 1 |
| Dynamics | 3 | 1 |
| Momentum and impulse | 26 | 1 |

Style mix 2018: about 33% calculations (20 questions), 67% concept or definition. Q60 repeats Q38 word for word.

**Cross-year view (question counts per topic)**

2016 covers only Q1-21 of 60, so its counts are not comparable with the full papers. Treat the 2016 column as a sample.

| Topic | 2016 (Q1-21) | 2017 (60) | 2018 mock (60) |
|---|---|---|---|
| Vectors | 2 | 5 | 3 |
| Kinematics | 1 | 5 | 6 |
| Projectile motion | 1 | 2 | 1 |
| Dynamics, equilibrium, friction | 2 | 4 | 1 |
| Work, energy, power | 2 | 4 | 4 |
| Momentum and impulse | 1 | 2 | 1 |
| Rotation, circular motion, centre of mass | 4 | 4 | 3 |
| Forces of nature, nuclear, gravitation | 1 | 2 | 3 |
| Elasticity | 1 | 0 | 2 |
| Fluids | 2 | 5 | 4 |
| Heat | 2 | 4 | 4 |
| Waves and sound | 0 | 3 | 2 |
| Optics | 0 | 2 | 5 |
| Electrostatics | 0 | 2 | 4 |
| Current electricity | 0 | 3 | 2 |
| Magnetism and induction | 0 | 4 | 6 |
| Semiconductors and electronics | 0 | 3 | 3 |
| Simple machines | 0 | 3 | 3 |
| Physics in society and technology | 2 | 2 | 3 |
| Other (states of matter) | 0 | 1 | 0 |

**Early reading (provisional, do not treat as final):**
- Present in every year so far: vectors, kinematics, work and energy, rotation and circular motion, fluids, heat, forces of nature, physics in society and technology.
- Present in both full papers (2017 and 2018): magnetism and induction (4 then 6), optics (2 then 5), electrostatics (2 then 4), semiconductors (3 and 3), simple machines (3 and 3), waves, current electricity. 2016 Q1-21 had none of these, but that sample is only a third of the paper.
- Exact or near repeats: the strong nuclear force (2016 Q11, 2018 Q19, plus forces of nature in 2017 Q38), heat definition (2016 Q5, 2018 Q57), strain and elasticity (2016 Q1, 2018 Q21 and Q39), projectile R and H relation (2016 Q16, 2017 Q47), work/energy and fluid pressure each year.

---

## 5. Open issues and flags

1. **2016 Q4:** pen mark on the user's copy is C, the independently solved answer is D (both couple forces give torques in the same direction).
2. **2016 Q11:** pen mark is B, the solved answer is A (strong nuclear force holds the nucleus; the weak force does not hold electrons in orbit).
3. **2017 Q26:** no option is perfectly correct, A chosen as closest.
4. **2017 Q33:** B and D are both valid equations, B chosen as the standard form.
5. **2017 Q34:** option A is printed as "-1.25", looks like a typo for 1.25, so A chosen.
6. **2017 Q59:** answer assumes the diode in the figure points right.
7. **2016 coverage:** only Q1-21 received. Ask whether a part 2 (Q22-60) exists. If not, 2016 analysis is based on a partial sample and should be marked as such.

8. **2018 source:** the file is from Entrance Tricks and calls itself a "1st Round Online Exam". It has an answer key, ads, and Q60 duplicates Q38, so it is most likely a practice mock and not the official EAES paper. Mock questions may be chosen differently from the real exam, so weigh it as a secondary source until the user confirms.
9. **2018 answer key check:** I solved all 60 myself. 54 match the printed key cleanly. The rest:
   - **Q56:** key says A (North and South). The field lines point from L to R, so L is north and R is south, and "R and L respectively" gives South and North (C). The key is probably reading the order as L then R. Key kept (A), flagged.
   - **Q27:** the capacitor charge works out to 4.25 nC, but the options read 425 nC (key B). Digits match B, the unit looks wrong in the source. Key kept (B).
   - **Q31:** options B and C are identical ("33 J and 33 J"). Correct values are 33 J by you and -33 J by gravity. Key kept (B).
   - **Q6, Q13, Q14:** depend on figures that are skewed or cut off in the PDF (battery polarity, graph slope, transistor symbol D cut off). Keys kept (A, B, A), not fully verified from the figures.
10. **2018 figure-based questions** (Q4, Q6, Q11, Q13, Q14, Q25, Q29, Q35, Q37, Q54, Q56) were read from figures; Q54 key (MA = 4) assumes the figure shows 4 supporting rope segments.

---

## 6. Planned deliverables (not built yet)

- Excel tracker with columns: Subject, Year, Q number, Topic, Type, Gist, Answer. Topics rows by year columns pivot with counts.
- Pattern report per subject: frequency, trend direction, question style, ranking into Must / Should / Skip-if-short.
- Study guide and time plan per subject, mapped to the user's textbooks and course outlines (user to provide).

---

## 7. Next actions

1. Pattern analysis for Physics: done (Section 12). Entrance rebuild: done (Section 13).
2. NEXT JOB: Section 14 (make the other 5 subjects work like Physics from one button). Do it first.
3. Still open, not blocking: does the official 2018 Physics paper exist? Does 2016 part 2 (Q22-60) exist? Physics textbook or course outline not yet supplied.
4. User will test the app on the phone and report what feels wrong; fix those first if they arrive.
5. Then repeat the pipeline for the next subject (ask which one).

---

## 8. Physics 2018: dataset

Source: Entrance Tricks "2018 Physics Online Entrance Exam" (1st round online exam, third-party mock, answer key printed in the file). Answers below were each checked independently. Items marked * need a double check (Section 5).

| Q | Topic | Type | Gist | Ans |
|---|---|---|---|---|
| 1 | Work and energy | Calc | Work by F = (4i - 6j) over a displacement, W = 19 J | A |
| 2 | Current electricity | Calc | 3 and 6 ohm parallel, plus 4 ohm series, 12 V: 4 V across the 6 ohm | B |
| 3 | Dynamics | Calc | F = ma, m = 62.5 kg | D |
| 4 | Rotation / centre of mass | Calc | Four masses on a square: (35.71, 25) cm | D |
| 5 | Physics and society | Concept | Purpose of the Ethiopian Physical Society | B |
| 6 | Magnetism | Concept | Reversing the battery reverses the field direction (*figure dependent) | A* |
| 7 | Magnetism | Concept | Field of a wire increases linearly with current | D |
| 8 | Nuclear | Calc | Decay constant from half-life (8 days) = 8.66e-2 per day | B |
| 9 | Kinematics | Calc | Relative velocity, car B = 50 km/h West | A |
| 10 | Rotation | Concept | Angular acceleration along angular velocity if speeding up | A |
| 11 | Electronics | Concept/calc | OR then NAND logic circuit truth table (output = NOT B) | D |
| 12 | Optics | Concept | Primary colors: blue, green, red | B |
| 13 | Kinematics | Calc | Displacement-time graph, velocities 20 m/s then 0 (*figure) | B* |
| 14 | Electronics | Concept | NPN transistor symbol (*figure partly cut off) | A* |
| 15 | Fluids | Calc | Flow rate / area, speed in hose = 0.125 m/s | A |
| 16 | Magnetism | Concept | Compass detects current without touching | C |
| 17 | Simple machines | Concept | Third-order lever: effort between load and fulcrum | D |
| 18 | Electrostatics | Concept | Equipotential lines: potential difference non-zero between different lines | C |
| 19 | Forces of nature | Concept | Strong nuclear force: short-range attraction between nucleons | B |
| 20 | Work and energy | Concept/calc | Gravitational PE of A and B are equal | A |
| 21 | Elasticity | Concept | Fractional change in length or volume = strain | B |
| 22 | Electrostatics | Concept | Electric field = force per unit charge on a positive test charge | D |
| 23 | Current electricity | Calc | Ohm's law, 6 A at 102 V gives 4 A at 68 V | B |
| 24 | Kinematics | Concept | Constant acceleration: velocity changes equally in equal times | A |
| 25 | Projectile motion | Calc | Horizontal launch from barrel, x = v sqrt(2h/g) | D |
| 26 | Momentum | Concept | Elastic collision: KE and momentum both conserved | B |
| 27 | Electrostatics | Calc | Capacitor with dielectric, Q = 4.25 nC (*unit issue in options) | B* |
| 28 | Semiconductors | Concept | p-side is anode, n-side is cathode | C |
| 29 | Gravitation | Concept | Kepler's second law (equal areas in equal times) | B |
| 30 | Vectors | Concept | Coplanar vectors lie in the same plane | A |
| 31 | Work and energy | Calc | Work by you 33 J, by gravity -33 J (*options B and C identical) | B* |
| 32 | Physics and technology | Concept | Which statement does NOT explain technology's contribution (x-rays) | C |
| 33 | Kinematics | Concept | Distance can exceed the magnitude of displacement | D |
| 34 | Optics | Concept | Hypermetropia: near objects blurred, convex lens | D |
| 35 | Magnetism | Concept | Parallel currents attract: fields at the two wires point opposite | B |
| 36 | Induction | Calc | Induced emf = 12 mV | C |
| 37 | Fluids | Concept | Pressure highest at the deepest point (point B) | B |
| 38 | Optics | Concept | Ray through principal focus emerges parallel to the axis | B |
| 39 | Elasticity | Calc | Young's modulus, change in length = 0.04 m | B |
| 40 | Waves / sound | Calc | Speed of sound at 27 C = about 346.4 m/s | A |
| 41 | Heat | Concept | Expansion coefficients: 3 beta = 2 gamma | C |
| 42 | Electrostatics | Concept | Charge quantization | C |
| 43 | Physics and medicine | Concept | Anechoic tissue appears black (no reflection) in ultrasound | A |
| 44 | Fluids | Concept | Narrower channel: speed of water increases | B |
| 45 | Optics | Calc | Snell's law, benzene to water, sin(r) = 0.68 | D |
| 46 | Kinematics | Concept | x = x0 + ((v + v0)/2) t | B |
| 47 | Vectors | Concept | Arrow length represents vector magnitude | A |
| 48 | Simple machines | Concept | Only simple machines: inclined plane, screw, wheel and axle, wedge | D |
| 49 | Waves | Concept | Wave equation v = lambda f | C |
| 50 | Heat | Calc | Ice melting calorimetry, minimum water 793 g | D |
| 51 | Work and energy | Concept | Conservative force work is path independent | B |
| 52 | Kinematics | Calc | Average velocity over multi-phase trip = 13.3 m/s | C |
| 53 | Vectors | Calc | Displacement 100 m, 37 degrees south of east | D |
| 54 | Simple machines | Calc | Compound pulley, two movable and two fixed, MA = 4 | A |
| 55 | Fluids | Concept | Upward force in a fluid = buoyant force | C |
| 56 | Magnetism | Concept | Poles from field lines (*key A, my solve C, see Section 5) | A* |
| 57 | Heat | Concept | Definition of heat | A |
| 58 | Heat | Concept | Specific heat of a solid by the electrical method | B |
| 59 | Circular motion | Concept | Uniform circular motion: angular velocity constant and non-zero | C |
| 60 | Optics | Concept | Same question as Q38 (lens rays) | B |

---

## 10. Physics 2004-2008 E.C. (filtered compilation)

Source: `Physics_.PDF` (Falcon Academy, EUEE questions by grade and unit). Only some questions per unit per year are included, so these are NOT full papers and counts are not comparable with 2017/2018. Dataset lives in `Physics_Tracker.xlsx`, sheet "Earlier 2004-2008".

**Filter rule (user's request):** keep a question only if its topic group also appeared in 2016-2018; drop the rest. Each kept question is tagged "Same subtopic" (a similar question was seen in 2016-18) or "New subtopic" (same group, new angle, e.g. thermodynamics inside Heat).

**Result:** 220 kept (127 same subtopic, 93 new subtopic), 16 excluded, 16 duplicate printings dropped.
- Kept per year: 2004: 47, 2005: 42, 2006: 46, 2007: 39, 2008: 46.
- Excluded (topic group never seen in 2016-18): measurement and errors (3), AC / RLC circuits (8), quantum and modern physics (5). Listed in sheet "Excluded".
- Duplicates dropped: 2006 G12 U3 Q4-6, 2007 G12 U3 Q6-10, 2007 G12 U4 Q1-5, 2007 G12 U5 Q3-4, 2005 G12 U7 Q7.
- Not in the earlier set at all: semiconductors and electronics, simple machines, physics in society and technology (they only appear in 2016-18).
- Biggest new-subtopic blocks: thermodynamics and kinetic theory (inside Heat), SHM and sound intensity (inside Waves), wave optics (inside Optics), capacitors and potential (inside Electrostatics), induction and transformers.
- Answers were NOT solved for this set. The sheet only shows the yellow highlight from the PDF where visible, marked unverified (earlier pen marks were wrong twice).
- Repeats noticed: fire-hose nozzle speed (2004 and 2005 Q identical), ladder equilibrium (2004, 2006), 30 vs 60 degree projectile and placekicker (2006, also reprinted 2006 G12), banked curve and long jump (2007), average speed over two halves (2007).
- Unit titles in the sheet are inferred from content, not printed in the PDF.

---

## 11. Web app (study planner): build plan and status

Goal (user's request): an easy, fast, non-overwhelming, interactive web app from the tracker. Auto dark mode plus a light choice, many UI themes in settings, copy buttons on every concept, ready-made prompts for other AI tutors, extra helpful features, and a fun side (jokes, emojis, memes). User wants the work split into steps with the progress log updated after each step.

File: `physics_study_app.html` (single self-contained page, published as an artifact). Data is embedded; progress ticks are saved in the browser.

| Step | Scope | Status |
|---|---|---|
| 1 | Core: topic list with Must/Should/Skip tiers, topic page with concept checklist, "Copy concept" and "Copy as prompt" buttons, prompt library (8 prompt types, topic fill-in), progress bar, "Start here" pick, Auto/Light/Dark | Done |
| 2 | Subject selector (Physics + 5 empty slots), theme pack (Auto, Light, Dark, Midnight, Ocean, Forest, Sunset, Candy, Paper), topic search, one emoji per Physics topic | Done |
| 3 | Fun layer: pop-up jokes, meme card of the day (tap for another), confetti and cheers when ticking concepts or finishing a topic, Fun mode On/Off and joke button in Settings | Done |
| 4 | Extra features: 2 or 4 week study plan, quiz (one question per topic), weak topics, backup export | Done |
| 5 | Re-link app to final analysis results (final ranking, 2017/mock counts, repeats) | Done |

Step 3 notes:
- Memes are text-and-emoji cards drawn in the page (no image links, which the hosting blocks). Jokes and memes are clean and physics or study themed. Confetti is switched off for people who prefer reduced motion.
- To add more jokes or memes later, append to the JK and MM lists in the app.

Step 2 notes:
- The 5 other subjects are placeholder slots named "Subject 2" to "Subject 6" (names not given yet). Each shows an empty state until its past papers are processed. Progress for each subject is stored separately.
- To add a subject later: its topics go into the app data as a new list with the same shape as Physics (name, tier, questions seen, questions in last 2 papers, concept list). Renaming the slot and adding its emoji are small edits.
- Physics topics have a fixed emoji each. Subject slots have placeholder book emojis.
- Not yet tested on a real phone.

Step 1 notes:
- Tiers in the app are provisional: Must if 20+ questions seen across all years; Should if 8+ or present in both 2017 and 2018; else Skip-if-short. They will be replaced after the detailed analysis.
- Concept lists were written from the question gists in Sections 2, 3, 8 and 10, not from a textbook (the user has not supplied one yet).
- Elasticity is the only Skip-if-short topic; states of matter was left out (1 question).

---

## 12. Physics: final pattern analysis

Basis: 2017 official paper first, 2018 mock second, 2016 (Q1-21) and 2004-2008 (filtered) as support. This replaces the provisional tiers in the tracker and app.

| Tier | Topic | 2017 | 2018 mock | 2016 part | 2004-08 | Unit (2004-08 map, inferred) |
|---|---|---|---|---|---|---|
| Must | Kinematics | 5 | 6 | 1 | 11 | G11 U3 |
| Must | Fluids | 5 | 4 | 2 | 17 | G11 U8 |
| Must | Vectors | 5 | 3 | 2 | 10 | G11 U2 |
| Must | Magnetism and induction | 4 | 6 | 0 | 26 | G12 U6-7 |
| Must | Work, energy, power | 4 | 4 | 2 | 13 | G11 U5 |
| Must | Heat | 4 | 4 | 2 | 23 | G11 U8, G12 U1 |
| Must | Rotation, circular motion | 4 | 3 | 4 | 19 | G11 U6 |
| Must | Dynamics, equilibrium, friction | 4 | 1 | 2 | 14 | G11 U4, U7 |
| Should | Optics | 2 | 5 | 0 | 7 | G12 U3 |
| Should | Electrostatics | 2 | 4 | 0 | 19 | G12 U4 |
| Should | Simple machines | 3 | 3 | 0 | 0 | not in map |
| Should | Semiconductors | 3 | 3 | 0 | 0 | not in map |
| Should | Current electricity | 3 | 2 | 0 | 17 | G12 U5 |
| Should | Waves and sound | 3 | 2 | 0 | 20 | G12 U2 |
| Should | Forces of nature, nuclear, gravitation | 2 | 3 | 1 | 6 | G12 U8 (nuclear) |
| Should | Physics in society and technology | 2 | 3 | 2 | 0 | not in map |
| Should | Momentum and impulse | 2 | 1 | 1 | 10 | G11 U4 |
| Should | Projectile motion | 2 | 1 | 1 | 4 | G11 U3 |
| Skip-if-short | Elasticity | 0 | 2 | 1 | 4 | G11 U8 |
| Skip-if-short | States of matter | 1 | 0 | 0 | 0 | not in map |

- Share of paper (2017 / mock): Must 35 / 31, Should 24 / 27, Skip 1 / 2.
- Style: calculation share 42% (2017), 33% (mock and 2016 part).
- Trend: not reliable, only one full official paper.
- Repeats: R = 4H/tan(theta) (2016, 2017); gauge vs absolute pressure (2016, 2017); strong nuclear force (2016, 2018 mock); definition of heat (2016, 2018 mock); strain (2016, 2018 mock); impossible resultant (2007, 2017).


---

## 13. Entrance rebuild (7-step plan, started 2026-12-19)

**App in 4 jobs (user's request):** (1) memory of uploaded exams, (2) analysis of the exams with charts, (3) study plan ranked from most important to optional, (4) tests and quizzes with a record of weak spots. Keep everything underneath that works (sync, backup, uploads, notes, mistake notebook); rebuild only the screens on top.

**Design reference:** `Entrance_preview.html` (user's chosen design). Tabs: Home, Plan, Practice, Insights, Library. **RULE from the user: the real app must look exactly like this preview (layout, cards, tiles, chips, icons, bottom bar), not like the old layouts.** Copy its markup and CSS, fill it with real data.

**User decisions:** look = the preview with ONE moon/sun toggle switch between night and day (replaces the A Night / B Bright buttons); everything else in the preview is approved; app name = Entrance; celebrations = optional switch in Settings (off by default); jokes, memes, sparkles, glow borders, drifting background removed.

| Step | Scope | Status |
|---|---|---|
| 1 | Clickable design preview (Entrance_preview.html) | Done, approved |
| 2 | New shell: 5 icon tabs, header with subject pill, moon switch and settings, clutter removed, all old features kept | Built, then redone after user feedback: Home, Plan, Practice, Insights, Library, sheets and the quiz now copy `Entrance_preview.html` (same CSS and markup, real data) |
| 3 | Exam memory: name and year per exam, topic manager (rename, merge), fix-the-sorting tool | Built and re-checked 2026-12-19 by clicking through every control; one bug found and fixed (Rename in all exams only renamed in the open exam). Real phone and GitHub sync not tested |
| 4 | Analysis: charts for topic frequency, trend across years, tier share; Must / Should / Optional worked out automatically | Built (Insights > Exams). Tested in a headless browser with made-up Chemistry exams; real exams and phone not tested |
| 5 | Plan: exam date, daily schedule from the ranking and weak topics, spaced review | Built (Plan > Schedule). Tested in a headless browser with a made-up Chemistry pack; real phone not tested |
| 6 | Practice records: attempt history, accuracy per topic, weakness chart, timed mock, streak | Built (Insights > History, trend arrows in Weak spots). Tested in a headless browser; real phone and GitHub sync not tested |
| 7 | Finish: app name and icon, offline use, speed test on the phone | Built. Name Entrance, new doorway icon, offline cache, speed measured on a computer; the phone test is the user's to do |

**Honest limits to keep:** charts only show what was uploaded (trends need several years); topic sorting by Claude can be wrong, hence the fixing tools; "most important" = most frequent in past papers, not guaranteed.

**Step 2 technical notes:** `index.html` (GitHub version). The shell is a skin layer added on top: CSS block "Entrance skin", `UI_TABS` (5 tabs), `homeView()`, `hub()`, header `#hdr` with `data-ent="moon"` switch (sets `S.theme` to light or dark), subject sheet, celebrations switch `S.cele` (device only). Tested in a headless browser (all tabs, hubs, quiz, mistakes, mock, cards, exams, topics, notes, prompts, subject sheet, moon switch, settings): no errors. Not tested on a real phone. Emoji still appear inside old screens until they are rebuilt.

---

---

## 14. What the app must do, and what is still missing (written 2026-12-19, START HERE)

**The user's question that led to this section:** if I only add an exam summary, notes or a course outline for Chemistry, SAT, Maths, Biology or English, does the app automatically give me quizzes, plan, practice, flashcards, Quick Learn, calc drills and a cheat sheet like it does for Physics? **Honest answer: only partly. Nothing is generated inside the app; Claude is always in the middle (app gives a prompt, user pastes it into Claude with the files, user pastes Claude's JSON reply back).** The user wants this to work for every subject (calc drills not needed for English, and probably not SAT).

**Everything the web app should do (target list, per subject, all 6 subjects):**
1. Memory of uploaded exams, by kind (final entrance / model), year and subject; add to a year without erasing; rename and fix topics.
2. Analysis of the exams with charts: topic frequency, trend across years, tier share, Must / Should / Optional worked out automatically.
3. Study plan ranked from most important to optional: exam date, daily schedule, rest day, revision weeks, spaced review, weak topics earlier.
4. Tests with records: topic quiz, mock exam (timed), practice and timed exam from a saved paper, mistakes notebook, attempt history, accuracy per topic, weak-spot chart, streak.
5. Learning aids per topic: concept checklist, notes, flashcards (definitions and formulas), Quick Learn cards, one-page Must cheat sheet, exam-day tips.
6. Calc drills for the subjects that have calculations (Physics now; Maths, Chemistry, Biology would need their own drill code; English and SAT do not need them).
7. Installable, offline, fast, backup and GitHub sync, dark and light switch.

**What each way of adding material does today (checked in the code):**

| What the user adds | What the app builds from it |
|---|---|
| Subject pack (Study > Topics > Add topics: copy prompt, paste Claude's JSON). Code: `pPrompt`, `pParse`, `pMerge`, data `S.pk` | Everything: topics with tiers, concepts, plan and schedule, Today in 5 minutes, quiz, mock, Quick Learn, cheat sheet, flashcards (formulas only if the pack has them), readiness, Insights |
| Past exam (Library > Add > Past exam; data `S.xm`) | Practice and timed exam on that paper, Insights charts and automatic tiers, mistakes. It does NOT feed the quiz or mock pool, plan, Quick Learn or cheat sheet |
| Summary / concepts, Course outline, Other (Library > Add > Summary or notes; data `S.up`, prompt `ask()`) | Notes under topics, flashcards from definition and formula blocks, self-check. It does NOT make quizzes, tiers, a plan, Quick Learn or a cheat sheet |
| Physics | Built into the app (not a pack): all features, including calc drills (generated by code, `DR`) |

**GAPS to close (the next job), in order:**
1. **(DONE 2026-12-19, see Changelog) One "Build this subject" button** (Library or empty-state of a subject). One prompt for the user to paste into Claude together with their exam summary, notes AND course outline; the reply is a subject pack (same JSON as `pPrompt`, plus optionally the exam questions). The pack must be able to carry: topics, tier ranked by how often asked (when past papers are attached), concepts, card (facts, formulas, how asked, trap), 4+ multiple-choice questions per topic, flashcards. Reuse `pParse` and `pMerge`; keep adding without erasing.
2. **(DONE 2026-12-19, see Changelog) Feed saved exam questions into the quiz and mock pool.** Exam questions (`S.xm`, with `topic` and a known answer `a`) should become `POOL` entries for their subject (match the topic name to a pack topic, case-insensitive). Care: `POOL` indexes are stored in running mocks and mock records (`S.mockrun`, `S.mockres`, `S.r4.mock`), so append only and do not reorder while a mock runs.
3. **(DONE 2026-12-19, see Changelog) Make topics come from exams too.** If a subject has exams but no pack, offer to create topics (empty concept lists are not allowed by `pTopic`, so either allow exam-only topics or ask Claude for concepts).
4. **Calc drills for other subjects** only if the user asks (needs its own drill code per subject; Physics is in `DR`).
5. Make the empty states in Home, Plan, Practice and Insights point to "Build this subject" instead of "Add topics".
6. Test with a REAL Claude reply for one non-Physics subject (all tests so far used made-up packs). Ask the user which subject to start with and for its files.

**Technical map for the next agent** (file `index.html`, one self-contained page; all tests so far were done in a headless browser, not on a real phone):
- Subject switching: `swap()` rebuilds the global arrays `TP, QL, EM, QB, POOL, FM` for the current subject (`S.sub`). Topic number = subject x 100 + slot (Physics 0 to 18). `hasD()` = the subject has topics. `order()`, `planOrder()`, `weak()` give topic lists.
- Subject packs: `S.pk[sub] = {t, topics:[{name,tier,slot,concepts,card:{facts,formulas,asked,trap},questions:[{q,correct,wrong[3],why}]}]}`; synced as `pk/N.json`; in backup.
- Exams: `S.xm[id]` (id like `xf_1_2017`, `xm_1_2017_name`), questions `{n,q,o[],a,why,topic}`; results `S.xres`; running exam `S.xrun`; synced as `ex/ID.json`. Insights charts: `exStats()`, `trendCard()`, `rankCard()`, `autoTier()`.
- Plan: `learnPlan()`, `schedule()`, `schedCard()`, `rvItems()`; history: `S.hist`, `histAdd()`, `histMerge()`, `histView()`.
- Entrance skin: `UI_TABS` (5 tabs), `hdr()`, `homeView()`, `planV()`, `practiceV()`, `insV()`, `libV()`, sheets (`U.sheet`), click handler on `data-ent`.
- Files to upload together to GitHub Pages: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `icon-180.png`, plus keep this log.
- Not tested yet: real phone (install, speed, offline), GitHub sync of the new data (packs, exams, history), backup import of packs, a real Claude reply for a pack, the PDF reader offline, side-by-side match with `Entrance_preview.html` (file was not uploaded this session).

---

## 9. Changelog

| Date | Action |
|---|---|
| 2026-12-10 | Plan agreed (steps 1-5, one subject at a time, probability not guarantee). |
| 2026-12-10 | Physics 2016 part 1 (Q1-21) extracted from photo scans, tagged, answers solved. Two pen-mark answers corrected (Q4, Q11). |
| 2026-12-10 | Physics 2017 (all 60) extracted, tagged, answers solved. Four flags raised (Q26, Q33, Q34, Q59). First topic counts and provisional cross-year repeats noted. |
| 2026-12-10 | This progress log created. Awaiting Physics 2018. |
| 2026-12-10 | Physics 2018 (Entrance Tricks mock, all 60) extracted, tagged, answers checked against the printed key. Flags added (source is a mock, Q56, Q27, Q31, Q6, Q13, Q14). Cross-year topic table added. Next: confirm official 2018 / 2016 part 2, then build tracker. |
| 2026-12-10 | Physics 2004-2008 E.C. compilation received, filtered to topics seen in 2016-18 (220 kept, 16 excluded, 16 duplicates). Tracker workbook built and extended (sheets: Tracker, Topic Pivot, Earlier 2004-2008, Excluded, Question Style). Next: detailed pattern analysis. |
| 2026-12-10 | Web app Step 1 built and published (`physics_study_app.html`): topic browser, concept checklist, copy buttons, 8 AI prompt types, progress tracking, Auto/Light/Dark. Added Section 11 with the step plan. Next: Step 2 (themes, search). |
| 2026-12-10 | Web app Step 2 published: subject selector (Physics + 5 empty slots), 9 themes in Settings, topic search, topic emojis. Next: Step 3 (fun layer) or the detailed Physics analysis, then add the next subject's papers. |
| 2026-12-10 | Web app Step 3 published: jokes, meme card, confetti and cheers, Fun mode toggle. Next: detailed Physics analysis (user's order: Step 3 then analysis). |
| 2026-12-11 | Detailed Physics pattern analysis done and final tiers set (Section 12). Next: textbook for study guide, web app Step 5. |
| 2026-12-11 | Web app Step 5: final tiers, topic order, per-paper counts and repeats card added. Next: Step 4 extras, or study guide once the textbook arrives. |
| 2026-12-11 | Web app: cloud sync (private per Claude account), "Continue where you stopped", Export/Import backup. Not yet tested on two devices. Textbook chapter resume log comes with the upload step. Next: upload feature, then Step 4. |
| 2026-12-11 | Web app Step 4 done (Study tab: quiz, weak topics, plan). Textbook upload shown as "coming later" (must accept typed text and scanned photos). Next: upload feature when the user is ready, or next subject. |
| 2026-12-11 | Web app UI refresh: sparkles, atom level card, animations, quiz streak and effects. Not yet tested on a phone. Next: Subject 2. |
| 2026-12-11 | Web app: stronger visuals (aurora background, particle sparkles and trails, shooting stars, glowing borders). Fun mode Off hides most of it. Not yet tested on a phone. |
| 2026-12-11 | Web app: Topics page layout rearranged (header, subjects, level card, continue/up next, search and filters, topic grid, extras). |
| 2026-12-11 | Web app final prep: first-run welcome (sign-in status, import backup or start fresh), import restores ticks, reset needs two taps. Link: https://claude.ai/artifact/XXyTecFCaMg9GnBCzgXG9q . Needs a real-device test. Textbook upload still for later. |
| 2026-12-11 | Web app: the 5 empty subject slots renamed to Chemistry, SAT, Maths, Biology, English. Not yet published. User has more features to add. |
| 2026-12-11 | Web app: cloud sync and backup now also carry theme, fun mode, prompt style, subject, plan length and quiz streak. Tested with two simulated devices; real phone test still needed. Not yet published. |
| 2026-12-11 | Web app: "Add material" upload feature built (past exam, summary, course outline, other; text, PDF or photos). The signed-in Claude account sorts it into topics; user checks before saving; delete, cloud sync and backup included. Original files are not stored; rankings are not changed. Tested with a stand-in for Claude only. Not yet published. |
| 2026-12-11 | Moving to GitHub Pages (Claude sign-in cannot be used there). Step 1: GitHub-ready index.html made (backup downloads as a file, no Claude sign-in step); user uploads it. Step 2 next: copy-and-paste sorting with any Claude account. Step 3: "Sync to cloud" with Google sign-in (Firebase). |
| 2026-12-11 | User put Step 1 online on GitHub Pages and confirmed it works. Step 2: copy-and-paste sorting added to index.html (tested here, not yet with a real Claude reply). Next: Step 3, "Sync to cloud". |
| 2026-12-15 | Step 3 built (GitHub version): "Sync to cloud" saves progress, settings and uploads to a private GitHub repo (state.json and up/ID.json) using a fine-grained token the user pastes once. Token stays on the device and is not in backups. Refuses public repos. Tested with a stand-in for GitHub; real test pending. Cloud sync via Google sign-in dropped. |
| 2026-12-15 | Round 1 built (GitHub version, gh/index.html is now the main file): topic picker for quiz/self-check/mistakes/plan (synced and in backup); self-check practice from uploaded exam questions (answer hidden if the upload had one; "Check with Claude" prompt); automatic mistake notebook with a "why I got it wrong" note, fixed/not fixed, delete, copy as prompt (synced and in backup). Tested with stand-ins; real phone test pending. Next: Round 2 (notes). The out/ Claude-published version is no longer updated. |
| 2026-12-15 | Round 2 built: Notes tab (per topic and subject; custom topics) with blocks: text, definition, formula, checklist, table; edit in place, move, copy, delete, copy all, ask-Claude prompt; pin uploaded items and mistakes to notes (summary items with "term: meaning" become definitions). Each note is its own file nt/ID.json in the private repo; in backup. Tested with stand-ins. Next: Round 3 (exam countdown, daily plan, spaced review). |
| 2026-12-15 | Round 3 built (GitHub version, index.html): new Plan tab. (1) Exam countdown: exam date per subject, days and weeks left, mini banner on the Topics page. (2) Daily plan: today's new concepts = concepts left in picked topics / study days left; last 3 days before the exam are revision only; optional weekly rest day; no date = manual goal (default 5/day); tick concepts right in the plan; missed days just re-spread the rest; day streak. (3) Spaced review: ticked concepts and unfixed mistakes come back after 1, 3, 7, 14, 30 days (Forgot restarts, a mistake is marked Fixed after 3 good reviews), 10 cards per session, gaps shrink so everything is reviewed before the exam. New data `pl` (exam dates, review schedule, activity days, rest day, goal) is merged by newest time, sits in state.json, and is in the backup. Tested with stand-ins (44 checks, incl. sync body, backup export/import, reload); real phone test pending. Next: Round 4, or the next subject. |
| 2026-12-15 | Round 3 adjusted: exam is about 5 months away, so the app sets the exam date itself (default 2027-05-15 for every subject, constant DEF in index.html). User can still override it under Plan, "Change date", or tap "Use the app's date". Revision window raised from 3 to 28 days: new topics run until 2027-04-16, the last 4 weeks are revision, quizzes and mistakes only. Physics now works out to about 1 new concept a day (100 concepts over 123 study days). Tested in a simulated browser; real phone test pending. Date should be replaced once the real ESSLCE date is known. |
| 2026-12-15 | Round 4 built (index.html): new Progress tab (7 tabs now). (1) Readiness: per-topic and overall score = 40% concepts studied + 45% accuracy (last 3 mocks + quiz) + 15% reviews kept up, Must topics weigh 3x, Should 2x, Skip 1x; "work on these first" list and per-topic bars. Shown as coverage, not a grade prediction. (2) Timed mock exam: 20/40/60 questions, minutes per question chosen (default 1.5, so 60 q = 90 min; real exam length unknown, user should set it), no answers until submit, question grid, auto-submit at time up, survives closing the app; results with score, time, per-topic breakdown, wrong answers with "Copy as prompt", one tap to save wrong answers into the mistake notebook; scores chart. (3) Focus timer 15/25/45 min, minutes per day, daily goal (30/60/90/120), 7-day chart; minutes stored per device so two devices add up. (4) Flashcards from Notes definition and formula blocks plus 74 starter Physics formulas, spaced (1,3,7,14,30 days), formula sheet by topic with Copy sheet, Copy as prompt, and "+ Notes" to save a starter formula into the user's notes. New data `r4` (minutes, mock results, card schedule, goal, minutes per question) is merged safely, in state.json and in the backup. A running timer or exam stays on the device only. **Question bank:** 41 new multiple-choice questions were written by me (topic basics, NOT copied from past papers) to reach 60 with the 19 older ones; every Must topic has 4, every topic at least 1. Worth a quick check by the user or a teacher. Physics only; other subjects get the timer but no mock or readiness yet. Tested in a simulated browser (69 checks); real phone test pending. |
| 2026-12-15 | Round 5 built (index.html): **Quick Learn**. (1) One 1-minute card per Physics topic (all 19): 3 to 6 must-know facts, key formulas, how past papers ask it, one common trap. Written by me from the Section 12 analysis and standard Grade 11-12 physics, NOT from the textbook, so worth a check by the user or a teacher. Opened from a new "Quick Learn" button at the top of the Topics page and a "1-minute card" button on each topic page; ordered by the Must/Should ranking; "Got it" marks a card seen and moves to the next. (2) Listen mode: the phone reads a card aloud (facts, how asked, trap; formulas stay on screen), or queues all Must cards; uses the device's built-in speech, stops when leaving the page; button hidden if the device has no speech. (3) Quick check: each card has one of the topic's built-in questions with a one-line reason after the answer. (4) Instant "why": one-line reason now shows under every built-in quiz answer (Study tab) and under each wrong answer in the mock exam results; all 60 built-in questions covered. Seen-card ticks (`S.ql`) are stored on the device only, not in cloud sync (they are in the backup file from Round 6 on). Physics only. Tested in a simulated browser (102 checks, incl. every card, every topic's quick check, speech, quiz and mock reasons); real phone test pending (voices differ by device). Next: Round 6. |
| 2026-12-15 | Round 6 built (index.html): (1) **Today in 5 minutes**: one button (top of Topics page and top of Plan) builds a short guided session: up to 3 due spaced reviews (concepts show the topic's 1-minute card to check against; mistakes show the answer), then 1 new concept from today's plan (none on rest day or in the revision phase, which gets 4 questions instead), then 3 questions from the weakest and Must topics (2 built-in questions plus 1 calculation drill). Reuses the Round 3 review schedule (same 1/3/7/14/30 stages, mistakes marked Fixed after 3 good reviews), ticks the concept, counts toward the day streak; wrong built-in answers go to the mistake notebook; ends with a summary and shaky topics linked to their 1-minute cards. (2) **Calculation drills** (Calc drills button on Topics page): 27 formula types across 14 topics (kinematics, energy, friction, heat, fluids, Ohm and parallel resistors, vectors, waves, impulse, rotation, centre of mass, refractive index, capacitor, efficiency, lever, transformer, force on a wire), new random numbers each time, 4 options built from typical wrong steps, worked solution after each answer, topic filter, per-formula score and a weakest-formulas list. All generators checked by recomputing the answers independently. (3) **Sure / Guess tag** on every Today and drill question: tap an answer, then say how sure you are before seeing the result. Per-topic results (last 8: right and sure = 2, right but guessed = 1, wrong = 0) make a topic count as weak when the recent average is under 70%, so lucky guesses keep it on the weak list (Study tab) and are discounted in Readiness. Not yet on the mock exam, Quick check or the older Study quiz. New data `S.r6` (topic results, drill scores) is on the device and in the backup file (together with Quick Learn ticks `S.ql`); it is not in cloud sync yet. Physics only. Tested in a simulated browser (65 checks for Round 6 plus the 102 from Round 5, no errors); real phone test pending. Next: Round 7, then the UI rework. |
| 2026-12-15 | Round 7, part 1 (index.html): one-page Must cheat sheet (8 Must topics, taken from the Quick Learn cards; print/PDF and copy) and exam-day tips (general advice, not official exam rules). Real past-paper mock NOT built: the full 2017 question text is not in the app or this log; ask the user for the 2017 PDF. |
| 2026-12-15 | Exam library requested: separate Exams area (final entrance vs model, subject, year) filled by pasting Claude-made JSON from an in-app prompt, adding to a year without erasing. Showed layout options A (year shelf), B (year grid), C (three steps): https://claude.ai/artifact/U2243uiEZEWtZ7wpALWXmJ . Waiting for the user's pick before building. |
| 2026-12-15 | User picked layout A (year shelf). Exams step 1 built in index.html: new Exams tab (8 tabs until the UI rework), Final/Model and subject filters, years, add by copying the prompt and pasting Claude's JSON (or a .json file), adding to a year keeps existing questions unless Replace is ticked, open an exam with tap-to-show answers, delete. Data `S.xm`; in backup and GitHub sync (ex/ID.json). Tested in a simulated browser for add, add more, reload and open; GitHub sync, backup import and a real Claude reply are NOT yet tested. |
| 2026-12-15 | Exams step 2 built: practice (answer shown after each tap) and timed exam (1.5 min per question by default, resumes after closing, auto-submits), score, wrong answers, save to mistake notebook, copy as prompt, last score per exam (in backup, not GitHub sync; unfinished run stays on the device). Questions without an answer are not scored. Tested in a simulated browser; real phone test pending. |
| 2026-12-15 | UI rework built: 4 tabs (Today, Study, Exams, Progress), settings gear, one Today button on a new home screen; Notes, Quiz and AI prompts sit under Study, Plan under Progress; sidebar on wide screens; installable and offline (manifest.webmanifest, sw.js, icon-192.png, icon-512.png must be uploaded next to index.html). Tested in a simulated browser over a local server, including offline reload; real devices NOT yet tested. |
| 2026-12-15 | All 6 subjects now share Physics's features. Chemistry, SAT, Maths, Biology and English fill from a "subject pack": Study > Topics > copy prompt, paste Claude's JSON (topics, tiers, concepts, card, formulas, questions); later pastes add without erasing. This drives topics, plan, Today, Quick Learn, cheat sheet, quiz, mock, readiness and starter flashcards. Calc drills stay Physics only (they are generated by code). Data `S.pk`; topic number = subject x 100 + slot; in backup and GitHub sync (pk/N.json). Tested in a simulated browser with a made-up Chemistry pack; NOT tested: real Claude reply, GitHub sync, backup import of packs. Edge case: two offline devices adding different topics to one subject could mismatch ticks. |
| 2026-12-19 | Entrance rebuild planned in 7 steps (Section 13). Step 1 design preview built and approved by the user (moon/sun toggle instead of two looks, name Entrance, celebrations optional). |
| 2026-12-19 | Step 2 built: 5-tab icon shell, header with subject pill, moon switch and settings, Home, Practice and Library hubs, clutter removed, all features kept. Tested in a headless browser. User feedback: layout must be EXACTLY the preview; screens to be rebuilt to copy it. |
| 2026-12-19 | Screens rebuilt to copy the preview exactly (CSS and markup from `Entrance_preview.html`, moon/sun switch in the header). Home: readiness ring, days left, today's tasks, tiles, needs-work chips. Plan: week strip, today's tasks, Must/Should/Optional ranking. Practice: topic picker sheet, Quick quiz as the full-screen preview quiz (10 questions, wrong answers go to mistakes, results feed weak topics), Self-check, Mock, Mistakes, last 7 days. Insights: tier donut and most-asked topics (Physics uses the 2017/2018 counts, other subjects use uploaded exams), weak-spots chart. Library: exams list with sheets. Old screens (Topics, Notes, mock, cards, Quick Learn, drills, timer, plan settings) stay reachable from chips and buttons and use the new look. |
| 2026-12-19 | Step 3 built: per exam sheet in Library with Practice, Timed, Fix topics, Name and year, Delete (asks twice). Name and year: change kind, year or model name; merges into an existing exam of the same id. Fix topics: tap a topic, rename here or in all exams, merge into another topic in all exams, move single questions with a dropdown. Changes sync (ex/ID.json) and are in the backup. Tested in a headless browser (rename, merge, move, edit year, delete flow). Real phone and GitHub sync not tested. Emoji still appear in old screens. manifest.webmanifest name not changed (file not available). |
| 2026-12-19 | Step 4 built on the uploaded index_1.html: Insights > Exams now has a Trend across years line chart (top 4 topics, share of each paper, rising and falling note; needs 2+ years; Physics shows 2017 vs 2018 mock) and a Ranking card. For Chemistry, SAT, Maths, Biology and English the tiers are worked out from the exams (Must until half of all questions, Should up to 85%, rest Optional; Unsorted questions left out) and a button copies them into the plan's topic tiers (pack topics only, matched by name). Physics keeps the tiers from the full analysis. Tested in a headless browser; Insights layout reuses the existing card, bar and legend styles. Entrance_preview.html was not uploaded, so the match to the preview was not checked side by side. |
| 2026-12-19 | Step 3 re-checked on request. Clicked through exam sheet, Name and year (year change moves the exam), Fix topics (rename here, rename in all exams, merge, move one question with the dropdown) and Delete (asks twice) in a headless browser. Bug fixed: Rename in all exams read the wrong part of the button and only renamed in the open exam. Everything else worked. |
| 2026-12-19 | Step 5 built. Plan now has a Schedule card: the next 7 days (2 more weeks per tap) up to the exam, each day showing the topics and concept count (learning days), Rest day, Revise days with focus topics (weakest first), Exam day, plus the number of reviews already due that day. Concepts are now planned Must first, then Should, then Optional, with weak topics earlier inside each group (this also applies to Today's tasks). Exam date, rest day and daily goal were already in the app and are unchanged (revision starts 4 weeks before the exam). Fixed: the old Plan screen said other subjects had no concept list. Tested for Chemistry and Physics with different exam dates and a rest day. Real phone not tested. |
| 2026-12-19 | Step 6 built. Every finished quiz, mock and exam is now saved as an attempt (`S.hist`, newest 300, per subject; attempts from before this update are not in it). Insights has a third tab, History: attempts, last-5 average, best score, a score-over-time chart (last 12) and the 10 most recent attempts with date, score and minutes. Weak spots tab shows a green up or red down arrow per topic when its last 3 answers differ clearly from the 3 before (needs 6 answers). History is in the GitHub state file and the backup (merged by time, no duplicates). Weakness chart, timed mock and streak already existed and are unchanged. Tested in a headless browser (quiz, mock, exam recording, merge without duplicates, other subject, empty state); real phone and GitHub sync not tested. |
| 2026-12-19 | Step 7 built. App name is now Entrance (manifest, page title, home-screen name, Topics screen header). New doorway icon in 4 files: icon-192.png, icon-512.png, icon-maskable.png, icon-180.png (the first two keep their old names). manifest.webmanifest rewritten (dark theme colour #090d1d, 3 icons). sw.js rewritten (cache entrance-v2, old cache deleted, page and files network first with saved copy offline, fonts saved after the first online visit). UPLOAD ALL 7 FILES together: index.html, sw.js, manifest.webmanifest and the 4 icons. Tested over a local server: service worker installs, offline reload works (title, 8 exams and 300 attempts kept), every main screen renders in under 10 ms with 6 subjects, 8 exams of 60 questions and 300 attempts (computer; a phone may be about 5 times slower, still fast). Not tested: real phone install, real-phone speed, the PDF reader offline (it loads from the internet), fonts offline before one online visit. |
| 2026-12-19 | User asked whether adding only an exam summary, notes or outline makes the other 5 subjects work like Physics. Answer: only the subject pack does; exams and notes alone do not build quizzes, plan, Quick Learn or cheat sheet. Section 14 added: full list of what the app must do, a table of what each way of adding material builds, the gaps to close (Build this subject button, feed exam questions into the quiz and mock pool, exam-only topics, drills only on request, empty states, a real-reply test) and a technical map. No app code changed in this entry. |
| 2026-12-19 | Section 14 gap 1 and 5 built (index.html): the subject pack is now "Build this subject". Its prompt asks Claude to combine exam papers, exam summary, notes and course outline in one reply (tiers by frequency if papers are attached, otherwise by outline weight). The pack card, the empty states in Home, Plan, Practice and Insights, and a new first tile in Library > Add material all say "Build this subject" and open that card. Same JSON, `pParse` and `pMerge` unchanged. Syntax-checked only; not clicked through, not tested with a real Claude reply. Next: gap 2 (feed saved exam questions into the quiz and mock pool, append-only). |
| 2026-12-19 | Section 14 gap 2 built (index.html): `xPool()` adds saved exam questions to the end of `POOL` when they have a saved answer and a topic that matches a topic name (not case-sensitive). Skipped: no answer, topic Unsorted or unmatched, duplicate question text. So they now feed Quiz, Mock exam and Quick Learn. Rebuilds when exams change, but never during a running mock, a mock result or a quiz (retries on the next render), so saved mock indexes stay valid. Tested with fake data in node (skips, duplicate, rebuild, freeze during mock); not clicked through in a browser. Known gap: the topic question count shown on Topics does not include exam questions. Next: gap 3 (topics created from an exam alone, no pack needed). |
| 2026-12-19 | Section 14 gap 3 built (index.html): on Study > Topics the Build card shows "Create N topics from my exams" when saved exams name topics the subject does not have yet. `xNew()` lists them (from `exStats`, skipping Unsorted); the button saves them through `pMerge` as real pack topics with the tier from how often each was asked, one placeholder concept "Past exam questions" (because `pTopic` forbids empty concepts) and no questions or card. They get a permanent slot, so progress is not lost. Exam questions with a saved answer then flow into the pool by name (gap 2), and the topics appear in plan and ranking. A later real pack with the same name (not case-sensitive) fills the same slot; the placeholder concept stays as one extra concept. Tested with fake data in node (creation, skip Unsorted, later pack merge into same slot); not clicked through in a browser. Known gaps: exam-only topics have no notes or cheat-sheet facts until a pack fills them; the old Study quiz (`QB`) skips them, the quiz, mock and Quick Learn use them. Next: bigger pack prompt, then the Ask Claude button with save-back (user decisions in Section 14: free only, copy and paste, no paid keys). |
| 2026-12-19 | Bigger pack prompt built (index.html), first part of the free "less fixed" plan the user chose (no paid keys, copy and paste only). `pPrompt` now asks for 10 questions per topic (mixed difficulty, each with a why), 3 topics per reply, and per topic `card.alt` (a second explanation) and `card.traps` (2 to 4 more mistakes). `pTopic` parses them (`alt` up to 3, `traps` up to 4), `swap` copies them into `QL`, and the Quick Learn card shows "Another way to see it" and "More traps" when present. Old packs without them still work. Tested the parser with fake data in node; not clicked through, not tried with a real Claude reply. Known gap: `pJoin` only replaces a card when the new one has facts, so alt and traps sent without facts are dropped. Next: "Ask Claude about this" button with the pasted answer saved under the question. |
| 2026-12-19 | "Ask Claude about this" built (index.html), second part of the free copy-and-paste plan (no paid keys). New `exBox(pi)` card on the Quick Learn quick check (after you answer) and on each wrong question in the mock review: Copy prompt (`askPrompt` with the question, options and answer, now with the right subject), a box to paste Claude's reply, Save as my explanation, Remove mine. Saved text lives in `S.ex`, keyed by subject plus the first 160 characters of the question, shown as "My explanation", max 500 entries and 4000 characters each. It is in the backup file and the cloud body, and `merge()` adds missing keys from either (never overwrites). Also fixed `askMock`, which always said Physics. Tested `exKey` and `exBox` output with fake data in node (including escaping); not clicked through in a browser. Known gaps: the quiz screen and flashcards do not show the box yet; saved explanations are not on the exam-practice review. Next options: add the box to quiz and flashcards, then Section 14 item 6 (test with a real Claude reply for one non-Physics subject, needs the user's files). |
| 2026-12-19 | `exBox` also added to the Quick quiz (index.html, `quizHtml`): it shows under the feedback only after a wrong answer, so correct answers stay fast. Syntax-checked; not clicked through. Flashcards and exam-practice review still do not have it. |
| 2026-12-19 | FIRST REAL-DATA TEST, English (subject 5), from the user's PDF "2018 First Round ESSLCE Online Exam" (100 questions with an answer key and explanations). Built `english_2018_exam.json` in the exact shape `xPrompt` asks for (kind final, year 2018, 18 topic names, passages kept inside each reading question, short why lines). Ran it through the app's own functions in node (`xParse`, `exStats`, `xNew`, `pMerge`, `swap`, `xPool`): 100 of 100 questions accepted, 18 topics created from the exam alone, 96 questions in the quiz and mock pool. Not tried in a browser; the user still has to paste it through Library > Add > Past exam. Problems found in the SOURCE, left unscored (a null) on purpose: Q25 (options A and D identical, the key picks a wrongly punctuated one), Q29 (options repeat), Q30 (options C and D identical), Q33 (key says from, but for is the usual word and is not offered). Q17 has only 3 options in the source. Q89 key (no article) is debatable and was kept. Findings in the APP: (1) the Spelling topic ends with 0 questions because both its questions are unscored, so it shows in the plan with nothing to quiz; (2) each reading question carries its whole passage (about 1,700 characters), so passages repeat in quizzes and mocks; a separate passage field would fix it; (3) with one exam, tiers only reflect how many questions each topic had in that paper. Next: suggestion 2, a "fill this topic" prompt for topics that came from exams only. |
| 2026-12-19 | "Fill empty topics" built (index.html), suggestion 2 of the user's list. `xEmpty()` finds pack topics with no must-know facts (the ones made from exams alone); `pFillPrompt()` asks Claude, in the same JSON shape as the pack, for only the next 3 of them (exact names and tiers, 10 questions each, notes, alt and traps), using whatever notes or outline the user attaches and the standard curriculum where nothing is attached. On Study > Topics the Build card shows "Fill 3 of N empty topics" and names the next 3. The reply goes into the existing paste box, `pParse` and `pMerge` fill the same slots. `pJoin` now removes the placeholder concept "Past exam questions" once real concepts arrive (and never re-adds it). Tested on the real English data in node: 18 empty topics, prompt lists the first 3, a pasted reply fills them (facts, concepts, 1 question each in the fake reply), empty goes 18 to 15, pool 96 to 99, next 3 move on. Not clicked through in a browser; no real Claude reply tried yet. Next from the improvements list: topic question counts that include exam questions, a per-subject checklist, passage field for reading questions, calc-drill prompt for Maths, Chemistry and Biology. |
| 2026-12-20 | USER DIRECTION: the app must do the work by itself; the user must not hand-push files such as the English JSON (that file was only my test aid and is removed). Built "Add from a PDF (automatic)" at the top of Exams > Add an exam (index.html): the PDF is read in the browser by pdf.js (same CDN as the notes reader, needs internet), text lines are rebuilt by position (`pdfLines`), repeated page headers and footers are dropped, `autoExam()` splits questions (numbers must run 1, 2, 3...), A to F options, passages (kept with each reading question), the answer key ("Question N / Answer: X / Explanation:" blocks, or a compact list like 1.A 2.B), topics from the paper's own section headings (narrowest range wins), year from the first page and subject from keyword counts. Options that repeat exactly leave the answer unscored. Pressing Save also creates the topics from the exam straight away (tiers from how often each was asked), so plan, quiz, mock and Quick Learn work at once. Real test: the user's English 2018 PDF, no JSON involved: 100 of 100 questions, 99 with an answer, year 2018 and English detected, 11 topics, 99 questions in the pool. Differences from my hand-made file are only where I had overridden bad source keys (Q25, Q30, Q33). Limits: tested on this one PDF format only; scans and photos still need the Claude route; Language Focus stays one 33-question topic because the paper has no finer headings (use Fix topics); notes, cheat sheet and new questions still need the Claude copy-and-paste (Fill empty topics). Not clicked through in a browser or on the phone. |
| 2026-12-20 | Two fixes from the improvements list (index.html). (1) Topic question counts now include exam questions: `xPool()` recounts `TP[i][2]` from `POOL` for pack subjects after it adds exam questions. Test on the real English PDF: the 11 topics show 15, 3, 3, 3, 4, 3, 33, 3, 17, 8, 7 (before: 0 each, because they came from exams only). (2) Passages: a reading question keeps its passage inside `q` as "Passage N: ...\nQuestion: ..."; the new `eq()` shows the passage folded ("Passage 1: The Importance of Mental Health (tap to read)") above the question, at the 10 places that show question text (quiz, mock, Quick Learn check, exam practice, exam list, mistakes, self-check). Plain questions are unchanged and text is escaped. No new data field was needed, so old saved exams work too. Tested `eq` and counts in node on the real PDF output; not clicked through in a browser, so how the folded passage looks on the phone is untested. Still open from the list: per-subject checklist, calc-drill prompt for Maths, Chemistry and Biology, passage questions still repeat the passage text in the saved data (display only is fixed). |
| 2026-12-20 | Per-subject checklist built (index.html): `setupCard()` on Home for every subject except Physics, 5 steps with a tick and a "Next:" button for the first one left: add an exam PDF, topics from your exams, notes for every topic ("N of M have notes", opens Topics where Fill empty topics is), set your exam date (opens Plan), finish a first quiz. It disappears when all 5 are done. The empty screens on Home, Plan, Practice and Insights now say "Add an exam PDF" (opens Add an exam) instead of "Build this subject", because the PDF route is now the automatic one. Tested `setupCard` in node in 4 states (empty, partly done, all done, Physics); not clicked through in a browser. Still open: calc-drill prompt for Maths, Chemistry and Biology; real-phone test of everything built since 2026-12-19. |
| 2026-12-20 | Calc problems for Maths, Chemistry, Biology and SAT built (index.html), the last item on the improvements list. English is skipped as the user said. Physics keeps its own code-made drills. `pDrillList()` picks the next 3 pack topics with fewer than 10 calc questions (Must first); `pDrillPrompt()` asks Claude for 10 worked problems per topic (numbers, final answer with units, 3 wrong answers from typical mistakes, `why` = short worked steps, `calc:true`; plain text maths, topics without calculations skipped) in the pack JSON shape with `concepts:[]`. On Study > Topics the Build card shows "Make calculation problems". Pasting the reply goes through the same box: `pTopic` now accepts a topic with questions and no concepts, flags questions `calc`, keeps up to 500 characters of steps, and caps a topic at 80 questions; `pJoin` never creates a new topic from a questions-only reply and keeps the topic's tier when the reply gives none (bug found by the test: a drill reply first overwrote Must with Should, fixed with the `noTier` flag, which also survives a second parse). `swap` copies `calc` into `POOL`. The Calc drills button (Study and Practice) now shows for pack subjects once any calc question exists, as "Calc practice", and starts a 10-question quiz of only calc problems (`qzStart(null,true)`), so mistakes, history and readiness work as normal and the steps show in the feedback. Tested in node with fake Maths data: prompt picks the right 3 topics, a reply adds 10 flagged questions to the right topic, an unknown topic name is ignored, tier kept, next prompt moves on. Not clicked through in a browser; no real Claude reply tried. The improvements list is now finished; next is the user's phone test. |
