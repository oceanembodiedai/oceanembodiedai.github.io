# <img src="assets/01-rov.png" alt="01 ROV" width="32" height="32"> <img src="assets/02-auv.png" alt="01 ROV" width="32" height="32"> <img src="assets/03-arv.png" alt="01 ROV" width="32" height="32"> <img src="assets/04-aug.png" alt="01 ROV" width="32" height="32"> The New Era of Underwater Robots <img src="assets/05-biomimetic-robot.png" alt="01 ROV" width="32" height="32"> <img src="assets/06-articulated-robot.png" alt="01 ROV" width="32" height="32"> <img src="assets/07-legged-robot.png" alt="01 ROV" width="32" height="32"> <img src="assets/08-soft-robot.png" alt="01 ROV" width="32" height="32">

## 👀 Introduction

Underwater robots have progressed from tethered observation to autonomous mapping, adaptive exploration, multimodal perception, and physical manipulation. This survey traces that evolution toward underwater embodied intelligence, where robots use sensing, movement, and physical interaction to acquire and refine capabilities in unknown marine environments. It also outlines the role of real-to-sim-to-real learning, lifelong self-evolution, and resilient policy learning in future underwater systems.

> Browse the searchable [Paper library](paper-library.html) to filter the survey bibliography by research track, publication year, resource links, or reading-list status.

<picture>
  <source srcset="assets/abstract.png" type="image/png">
  <img src="assets/abstract.png" alt="Survey overview of underwater embodied intelligence" width="100%">
</picture>


## 📒 Table of Contents

- [Part 1. Introduction](#introduction)
- [Part 2. The Evolution of Underwater Robots](#the-evolution-of-underwater-robots)
- [Part 3. Underwater Robot Embodiment](#part-1-underwater-robot-embodiment)
- [Part 4. Underwater Perception](#part-2-underwater-perception)
- [Part 5. Underwater Navigation](#part-3-underwater-navigation)
- [Part 6. Underwater Manipulation](#part-4-underwater-manipulation)
- [Part 7. Why Embodied Intelligence Now?](#why-embodied-intelligence-now)
- [Part 8. Towards New Underwater Embodied AI](#towards-new-underwater-embodied-ai)
- [Citation](#citation)

## *The Evolution of Underwater Robots*


### References
* Spatial Residual for Underwater Object Detection [[Paper]](https://doi.org/10.1109/TPAMI.2025.3548652)<span style="color:#b39ddb"> · 2025</span>
* Release of the GEBCO_2026 Grid [[Paper]](https://www.gebco.net/news/release-gebco2026-grid)<span style="color:#b39ddb"> · 2026</span>
* Miniature deep-sea morphable robot with multimodal locomotion [[Paper]](https://doi.org/10.1126/scirobotics.adp7821)<span style="color:#b39ddb"> · 2025</span>
* A bioinspired deep-sea iontronic skin for underwater robotic tactile sensing [[Paper]](https://doi.org/10.1038/s41528-025-00508-2)<span style="color:#b39ddb"> · 2025</span>
* 1986 Return to the RMS Titanic [[Paper]](https://www.whoi.edu/ocean-learning-hub/ocean-topics/ocean-human-lives/underwater-archaeology/rms-titanic/1986-return-to-the-rms-titanic/)<span style="color:#b39ddb"> · —</span>
* The sea trial of ``KAIKO'', the full ocean depth research ROV [[Paper]](https://doi.org/10.1109/OCEANS.1995.528882)<span style="color:#b39ddb"> · 1995</span>
* Observations beneath Pine Island Glacier in West Antarctica and implications for its retreat [[Paper]](https://doi.org/10.1038/ngeo890)<span style="color:#b39ddb"> · 2010</span>
* Embodied Robot Manipulation in the Era of Foundation Models: Planning and Learning Perspectives [[Paper]](https://doi.org/10.1109/TRO.2026.3734032)<span style="color:#b39ddb"> · 2026</span>
* A Survey of Behavior Foundation Model: Next-Generation Whole-Body Control System of Humanoid Robots [[Paper]](https://doi.org/10.1109/TPAMI.2025.3649177)<span style="color:#b39ddb"> · 2026</span>
* Open X-Embodiment: Robotic learning datasets and RT-X models [[Paper]](https://arxiv.org/abs/2310.08864)<span style="color:#b39ddb"> · 2023</span>
* Rt-2: Vision-language-action models transfer web knowledge to robotic control [[Paper]](https://arxiv.org/abs/2307.15818)<span style="color:#b39ddb"> · 2023</span>
* UMI-Underwater: Learning Underwater Manipulation without Underwater Teleoperation [[Paper]](https://arxiv.org/abs/2603.27012) [[Code]](https://github.com/umi-under-water/UMI_underwater)<span style="color:#b39ddb"> · 2026</span>
* Adaptive low-level control of autonomous underwater vehicles using deep reinforcement learning [[Paper]](https://doi.org/10.1016/j.robot.2018.05.016)<span style="color:#b39ddb"> · 2018</span>
* UW-Evolve: Failure-Driven Recursive Evolution for Underwater Perception and Control [[Paper]](https://arxiv.org/abs/2612.23990)<span style="color:#b39ddb"> · 2026</span>
* Self-improving autonomous underwater manipulation [[Paper]](https://doi.org/10.1109/icra55743.2025.11128759) [[Code]](https://github.com/cvlab-columbia/aquabot)<span style="color:#b39ddb"> · 2025</span>
* Underwater Embodied Intelligence for Autonomous Robots: A Constraint-Coupled Perspective on Planning, Control, and Deployment [[Paper]](https://arxiv.org/abs/2603.07393)<span style="color:#b39ddb"> · 2026</span>
* A review of touching-based underwater robotic perception and manipulation [[Paper]](https://doi.org/10.3390/machines13010041)<span style="color:#b39ddb"> · 2025</span>
* A Deep Look [[Paper]](https://www.whoi.edu/ocean-learning-hub/multimedia/a-deep-look/)<span style="color:#b39ddb"> · 2017</span>
* An observation of the horizontal and vertical diffusion of a passive tracer in the deep ocean [[Paper]](https://doi.org/10.1029/JC086iC11p10974)<span style="color:#b39ddb"> · 1981</span>
* CURVIII [[Paper]](https://navalunderseamuseum.org/curv-iii/)<span style="color:#b39ddb"> · 2016</span>
* HUGIN-AUV concept and operational experiences to date [[Paper]](https://doi.org/10.1109/oceans.2004.1405571)<span style="color:#b39ddb"> · 2004</span>
* The Haidou-1 hybrid underwater vehicle for the Mariana Trench science exploration to 10,908 m depth [[Paper]](https://doi.org/10.1002/rob.22307)<span style="color:#b39ddb"> · 2024</span>
* Successful 10,000-Meter Sea Trials of the Haidou-1 Full-Ocean-Depth Underwater Vehicle [[Paper]](https://sia.cas.cn/xwzx/kydt/202006/t20200609_5603801.html)<span style="color:#b39ddb"> · 2020</span>
* The Trans-Atlantic Slocum glider expeditions: A catalyst for undergraduate participation in ocean science and technology [[Paper]](https://doi.org/10.4031/MTSJ.45.1.12)<span style="color:#b39ddb"> · 2011</span>
* Observations beneath Pine Island Glacier in West Antarctica and implications for its retreat [[Paper]](https://doi.org/10.1038/ngeo890)<span style="color:#b39ddb"> · 2010</span>
* Autonomous four-dimensional mapping and tracking of a coastal upwelling front by an autonomous underwater vehicle [[Paper]](https://doi.org/10.1002/rob.21617)<span style="color:#b39ddb"> · 2016</span>
* A hybrid underwater robot for multidisciplinary investigation of the ocean twilight zone [[Paper]](https://doi.org/10.1126/scirobotics.abe1901)<span style="color:#b39ddb"> · 2021</span>
* Autonomous Localization of Seafloor Fluid Flow Sources [[Paper]](https://oceanexplorer.noaa.gov/expedition/24autonomous-fluid-flow/)<span style="color:#b39ddb"> · 2024</span>
* Deployable Artificial Intelligence for Exploration and Discovery in the Deep Sea [[Paper]](https://oceanexplorer.noaa.gov/expedition/25deployable-ai/)<span style="color:#b39ddb"> · 2026</span>
* I-AUV docking and panel intervention at sea [[Paper]](https://pmc.ncbi.nlm.nih.gov/articles/PMC5087461/)<span style="color:#b39ddb"> · 2016</span>
* OECI Multi-Vehicle Exploration: NA155 Expedition [[Paper]](https://nautiluslive.org/cruise/na155)<span style="color:#b39ddb"> · 2023</span>
* Haidou-1 and Fendouzhe Complete Cooperative Hadal Scientific Exploration [[Paper]](https://rlab.sia.cas.cn/xwxx/kydt/202607/t20260731_852128.html)<span style="color:#b39ddb"> · 2026</span>
* ARGO/JASON: a remotely operated survey and sampling system for full-ocean depth [[Paper]](https://doi.org/10.1109/oceans.1991.613909)<span style="color:#b39ddb"> · 1991</span>
* Development and sea trial validation of a deep-sea element sensor based on laser-induced breakdown spectroscopy [[Paper]](https://doi.org/10.1039/d5ja00327j)<span style="color:#b39ddb"> · 2025</span>
* The sea trial of ``KAIKO'', the full ocean depth research ROV [[Paper]](https://doi.org/10.1109/OCEANS.1995.528882)<span style="color:#b39ddb"> · 1995</span>
* Animal life in the shallow subseafloor crust at deep-sea hydrothermal vents [[Paper]](https://doi.org/10.1038/s41467-024-52631-9)<span style="color:#b39ddb"> · 2024</span>
* Ocean one: A robotic avatar for oceanic discovery [[Paper]](https://doi.org/10.1109/mra.2016.2613281)<span style="color:#b39ddb"> · 2016</span>
* Development of full depth fiber optic cable ROV (UROV11K) system [[Paper]](https://doi.org/10.1109/oceans.2018.8604795)<span style="color:#b39ddb"> · 2018</span>
* REMUS: a small, low cost AUV; system description, field trials and performance results [[Paper]](https://doi.org/10.1109/oceans.1997.624126)<span style="color:#b39ddb"> · 1997</span>
* A hydrothermal investigation system for the Qianlong-II autonomous underwater vehicle [[Paper]](https://doi.org/10.1007/s13131-019-1408-4)<span style="color:#b39ddb"> · 2019</span>
* Tethys-class long range AUVs-extending the endurance of propeller-driven cruising AUVs from days to weeks [[Paper]](https://doi.org/10.1109/AUV.2012.6380735)<span style="color:#b39ddb"> · 2012</span>
* The Nereus hybrid underwater robotic vehicle [[Paper]](https://doi.org/10.3723/ut.28.079)<span style="color:#b39ddb"> · 2009</span>
* Teleoperation and robotics under ice: Implications for planetary exploration [[Paper]](https://doi.org/10.1109/aero.2018.8396587)<span style="color:#b39ddb"> · 2018</span>
* SLOCUM: An underwater glider propelled by environmental energy [[Paper]](https://doi.org/10.1109/48.972077)<span style="color:#b39ddb"> · 2001</span>
* The autonomous underwater glider" Spray" [[Paper]](https://doi.org/10.1109/48.972076)<span style="color:#b39ddb"> · 2001</span>
* Seaglider: A long-range autonomous underwater vehicle for oceanographic research [[Paper]](https://doi.org/10.1109/48.972073)<span style="color:#b39ddb"> · 2001</span>
* Design optimization and experiments of composite structure based pressure hull for full-ocean-depth underwater vehicles [[Paper]](https://doi.org/10.3390/jmse13091737)<span style="color:#b39ddb"> · 2025</span>
* Filose for svenning: A flow sensing bioinspired robot [[Paper]](https://doi.org/10.1109/mra.2014.2322287)<span style="color:#b39ddb"> · 2014</span>
* Bionic jellyfish robot achieving enhanced steering maneuverability through asymmetric tentacles [[Paper]](https://doi.org/10.1177/02783649251377101)<span style="color:#b39ddb"> · 2026</span>
* Exploration of underwater life with an acoustically controlled soft robotic fish [[Paper]](https://doi.org/10.1126/scirobotics.aar3449)<span style="color:#b39ddb"> · 2018</span>
* Tunable stiffness enables fast and efficient swimming in fish-like robots [[Paper]](https://doi.org/10.1126/scirobotics.abe4088)<span style="color:#b39ddb"> · 2021</span>
* Eelume: A flexible and subsea resident IMR vehicle [[Paper]](https://doi.org/10.1109/oceanse.2017.8084826)<span style="color:#b39ddb"> · 2017</span>
* Emergence of robust self-organized undulatory swimming based on local hydrodynamic force sensing [[Paper]](https://doi.org/10.1126/scirobotics.abf6354)<span style="color:#b39ddb"> · 2021</span>
* Realizing Robotic Swimming with Unified Fluid-Robot Multiphysics [[Paper]](https://arxiv.org/abs/2506.05012)<span style="color:#b39ddb"> · 2025</span>
* Experience on underwater artefact search using underwater walking robot Crabster CR200 [[Paper]](https://doi.org/10.23919/oceans.2015.7404618)<span style="color:#b39ddb"> · 2015</span>
* An underwater biomimetic robot that can swim, bipedal walk and grasp [[Paper]](https://doi.org/10.1007/s42235-024-00494-7)<span style="color:#b39ddb"> · 2024</span>
* Bioinspired underwater legged robot for seabed exploration with low environmental disturbance [[Paper]](https://doi.org/10.1126/scirobotics.aaz1012)<span style="color:#b39ddb"> · 2020</span>
* Shipboard design and fabrication of custom 3D-printed soft robotic manipulators for the investigation of delicate deep-sea organisms [[Paper]](https://doi.org/10.1371/journal.pone.0200386)<span style="color:#b39ddb"> · 2018</span>
* Self-powered soft robot in the Mariana Trench [[Paper]](https://doi.org/10.1038/s41586-020-03153-z)<span style="color:#b39ddb"> · 2021</span>
* Biomimetic underwater soft snake robot: Self-motion sensing and online gait control [[Paper]](https://doi.org/10.1109/tro.2025.3530349)<span style="color:#b39ddb"> · 2025</span>
* Peripheral control enabled by distributed sensing in an octopus-inspired soft robotic arm for autonomous underwater grasping [[Paper]](https://doi.org/10.1038/s42256-026-01230-y)<span style="color:#b39ddb"> · 2026</span>
* Aquanaut: A new tool for subsea inspection and intervention [[Paper]](https://doi.org/10.1109/oceans.2018.8604508)<span style="color:#b39ddb"> · 2018</span>
* Multi-environment robotic transitions through adaptive morphogenesis [[Paper]](https://doi.org/10.1038/s41586-022-05188-w)<span style="color:#b39ddb"> · 2022</span>
* Autonomous Underwater Vehicles (AUVs): Their past, present and future contributions to the advancement of marine geoscience<span style="color:#b39ddb"> · 2014</span>
* Underwater robots: From remotely operated vehicles to intervention-autonomous underwater vehicles [[Paper]](https://doi.org/10.1109/mra.2019.2908063)<span style="color:#b39ddb"> · 2019</span>


## Part 1. Underwater Robot Embodiment

### References

* Deep water ROV design for the Mexican oil industry [[Paper]](https://doi.org/10.1109/oceanssyd.2010.5603516)<span style="color:#b39ddb"> · 2010</span>
* Animal life in the shallow subseafloor crust at deep-sea hydrothermal vents [[Paper]](https://doi.org/10.1038/s41467-024-52631-9)<span style="color:#b39ddb"> · 2024</span>
* Development of full depth fiber optic cable ROV (UROV11K) system [[Paper]](https://doi.org/10.1109/oceans.2018.8604795)<span style="color:#b39ddb"> · 2018</span>
* ARGO/JASON: a remotely operated survey and sampling system for full-ocean depth [[Paper]](https://doi.org/10.1109/oceans.1991.613909)<span style="color:#b39ddb"> · 1991</span>
* The sea trial of ``KAIKO'', the full ocean depth research ROV [[Paper]](https://doi.org/10.1109/OCEANS.1995.528882)<span style="color:#b39ddb"> · 1995</span>
* Development and sea trial validation of a deep-sea element sensor based on laser-induced breakdown spectroscopy [[Paper]](https://doi.org/10.1039/d5ja00327j)<span style="color:#b39ddb"> · 2025</span>
* Shipboard design and fabrication of custom 3D-printed soft robotic manipulators for the investigation of delicate deep-sea organisms [[Paper]](https://doi.org/10.1371/journal.pone.0200386)<span style="color:#b39ddb"> · 2018</span>
* Enhancing scientific exploration of the deep sea through shared autonomy in remote manipulation [[Paper]](https://doi.org/10.1126/scirobotics.adi5227)<span style="color:#b39ddb"> · 2023</span>
* Advancements in the field of autonomous underwater vehicle [[Paper]](https://doi.org/10.1016/j.oceaneng.2019.04.011)<span style="color:#b39ddb"> · 2019</span>
* An observation of the horizontal and vertical diffusion of a passive tracer in the deep ocean [[Paper]](https://doi.org/10.1029/JC086iC11p10974)<span style="color:#b39ddb"> · 1981</span>
* A second generation survey AUV [[Paper]](https://doi.org/10.1109/auv.1994.518619)<span style="color:#b39ddb"> · 1994</span>
* REMUS: a small, low cost AUV; system description, field trials and performance results [[Paper]](https://doi.org/10.1109/oceans.1997.624126)<span style="color:#b39ddb"> · 1997</span>
* HUGIN-AUV concept and operational experiences to date [[Paper]](https://doi.org/10.1109/oceans.2004.1405571)<span style="color:#b39ddb"> · 2004</span>
* Observations beneath Pine Island Glacier in West Antarctica and implications for its retreat [[Paper]](https://doi.org/10.1038/ngeo890)<span style="color:#b39ddb"> · 2010</span>
* Development of deep-sea autonomous underwater vehicle and its applications in resource survey [[Paper]](https://doi.org/10.11817/j.ysxb.1004.0609.2021-37984)<span style="color:#b39ddb"> · 2021</span>
* A hydrothermal investigation system for the Qianlong-II autonomous underwater vehicle [[Paper]](https://doi.org/10.1007/s13131-019-1408-4)<span style="color:#b39ddb"> · 2019</span>
* Tethys-class long range AUVs-extending the endurance of propeller-driven cruising AUVs from days to weeks [[Paper]](https://doi.org/10.1109/AUV.2012.6380735)<span style="color:#b39ddb"> · 2012</span>
* Power systems for autonomous underwater vehicles [[Paper]](https://doi.org/10.1109/48.972089)<span style="color:#b39ddb"> · 2001</span>
* The Nereus hybrid underwater robotic vehicle [[Paper]](https://doi.org/10.3723/ut.28.079)<span style="color:#b39ddb"> · 2009</span>
* Field trials of the Nereus hybrid underwater robotic vehicle in the Challenger Deep of the Mariana Trench [[Paper]](https://doi.org/10.23919/OCEANS.2009.5422311)<span style="color:#b39ddb"> · 2009</span>
* Teleoperation and robotics under ice: Implications for planetary exploration [[Paper]](https://doi.org/10.1109/aero.2018.8396587)<span style="color:#b39ddb"> · 2018</span>
* The Haidou-1 hybrid underwater vehicle for the Mariana Trench science exploration to 10,908 m depth [[Paper]](https://doi.org/10.1002/rob.22307)<span style="color:#b39ddb"> · 2024</span>
* A hybrid underwater robot for multidisciplinary investigation of the ocean twilight zone [[Paper]](https://doi.org/10.1126/scirobotics.abe1901)<span style="color:#b39ddb"> · 2021</span>
* Ocean research enabled by underwater gliders [[Paper]](https://doi.org/10.1146/annurev-marine-122414-033913)<span style="color:#b39ddb"> · 2016</span>
* SLOCUM: An underwater glider propelled by environmental energy [[Paper]](https://doi.org/10.1109/48.972077)<span style="color:#b39ddb"> · 2001</span>
* The autonomous underwater glider" Spray" [[Paper]](https://doi.org/10.1109/48.972076)<span style="color:#b39ddb"> · 2001</span>
* Seaglider: A long-range autonomous underwater vehicle for oceanographic research [[Paper]](https://doi.org/10.1109/48.972073)<span style="color:#b39ddb"> · 2001</span>
* The Trans-Atlantic Slocum glider expeditions: A catalyst for undergraduate participation in ocean science and technology [[Paper]](https://doi.org/10.4031/MTSJ.45.1.12)<span style="color:#b39ddb"> · 2011</span>
* Design optimization and experiments of composite structure based pressure hull for full-ocean-depth underwater vehicles [[Paper]](https://doi.org/10.3390/jmse13091737)<span style="color:#b39ddb"> · 2025</span>
* Optimal thrust development in oscillating foils with application to fish propulsion [[Paper]](https://doi.org/10.1006/jfls.1993.1012)<span style="color:#b39ddb"> · 1993</span>
* Tunable stiffness enables fast and efficient swimming in fish-like robots [[Paper]](https://doi.org/10.1126/scirobotics.abe4088)<span style="color:#b39ddb"> · 2021</span>
* Tuna robotics: A high-frequency experimental platform exploring the performance space of swimming fishes [[Paper]](https://doi.org/10.1126/scirobotics.aax4615)<span style="color:#b39ddb"> · 2019</span>
* Bionic jellyfish robot achieving enhanced steering maneuverability through asymmetric tentacles [[Paper]](https://doi.org/10.1177/02783649251377101)<span style="color:#b39ddb"> · 2026</span>
* Filose for svenning: A flow sensing bioinspired robot [[Paper]](https://doi.org/10.1109/mra.2014.2322287)<span style="color:#b39ddb"> · 2014</span>
* Bioinspired perception: Advancements for underwater robots [[Paper]](https://doi.org/10.1016/j.oceaneng.2026.125943)<span style="color:#b39ddb"> · 2026</span>
* Exploration of underwater life with an acoustically controlled soft robotic fish [[Paper]](https://doi.org/10.1126/scirobotics.aar3449)<span style="color:#b39ddb"> · 2018</span>
* Eelume: A flexible and subsea resident IMR vehicle [[Paper]](https://doi.org/10.1109/oceanse.2017.8084826)<span style="color:#b39ddb"> · 2017</span>
* Emergence of robust self-organized undulatory swimming based on local hydrodynamic force sensing [[Paper]](https://doi.org/10.1126/scirobotics.abf6354)<span style="color:#b39ddb"> · 2021</span>
* Realizing Robotic Swimming with Unified Fluid-Robot Multiphysics [[Paper]](https://arxiv.org/abs/2506.05012)<span style="color:#b39ddb"> · 2025</span>
* Experience on underwater artefact search using underwater walking robot Crabster CR200 [[Paper]](https://doi.org/10.23919/oceans.2015.7404618)<span style="color:#b39ddb"> · 2015</span>
* Bioinspired underwater legged robot for seabed exploration with low environmental disturbance [[Paper]](https://doi.org/10.1126/scirobotics.aaz1012)<span style="color:#b39ddb"> · 2020</span>
* An underwater biomimetic robot that can swim, bipedal walk and grasp [[Paper]](https://doi.org/10.1007/s42235-024-00494-7)<span style="color:#b39ddb"> · 2024</span>
* A review and case study on Underwater Legged Robot simulation [[Paper]](https://doi.org/10.1016/j.oceaneng.2026.127084)<span style="color:#b39ddb"> · 2026</span>
* Numerical investigation of long-term sinkage behavior of underwater landing robots on seabed sediments [[Paper]](https://doi.org/10.1016/j.oceaneng.2024.120235)<span style="color:#b39ddb"> · 2025</span>
* Advances and future outlooks in soft robotics for minimally invasive marine biology [[Paper]](https://doi.org/10.1126/scirobotics.abm6807)<span style="color:#b39ddb"> · 2022</span>
* Octopus-inspired sensorized soft arm for environmental interaction [[Paper]](https://doi.org/10.1126/scirobotics.adh7852)<span style="color:#b39ddb"> · 2023</span>
* Octopus-inspired adhesive skins for intelligent and rapidly switchable underwater adhesion [[Paper]](https://doi.org/10.1126/sciadv.abq1905)<span style="color:#b39ddb"> · 2022</span>
* Peripheral control enabled by distributed sensing in an octopus-inspired soft robotic arm for autonomous underwater grasping [[Paper]](https://doi.org/10.1038/s42256-026-01230-y)<span style="color:#b39ddb"> · 2026</span>
* Self-powered soft robot in the Mariana Trench [[Paper]](https://doi.org/10.1038/s41586-020-03153-z)<span style="color:#b39ddb"> · 2021</span>
* Miniature deep-sea morphable robot with multimodal locomotion [[Paper]](https://doi.org/10.1126/scirobotics.adp7821)<span style="color:#b39ddb"> · 2025</span>
* Biomimetic underwater soft snake robot: Self-motion sensing and online gait control [[Paper]](https://doi.org/10.1109/tro.2025.3530349)<span style="color:#b39ddb"> · 2025</span>
* Information processing via physical soft body [[Paper]](https://doi.org/10.1038/srep10487)<span style="color:#b39ddb"> · 2015</span>
* Girona 500 AUV: From survey to intervention [[Paper]](https://doi.org/10.1109/tmech.2011.2174065)<span style="color:#b39ddb"> · 2011</span>
* Aquanaut: A new tool for subsea inspection and intervention [[Paper]](https://doi.org/10.1109/oceans.2018.8604508)<span style="color:#b39ddb"> · 2018</span>
* Meet Aquanaut, the underwater transformer [[Paper]](https://spectrum.ieee.org/meet-aquanaut-the-underwater-transformer)<span style="color:#b39ddb"> · —</span>
* Multi-environment robotic transitions through adaptive morphogenesis [[Paper]](https://doi.org/10.1038/s41586-022-05188-w)<span style="color:#b39ddb"> · 2022</span>
* RS-ModCubes: Self-reconfigurable, scalable, modular cubic robots for underwater operations [[Paper]](https://dblp.org/rec/journals/ral/ZhengDHMMZZF25.html)<span style="color:#b39ddb"> · 2025</span>
* The morph project: Actual results [[Paper]](https://doi.org/10.1109/OCEANS-GENOVA.2015.7271714)<span style="color:#b39ddb"> · 2015</span>
* Review on unmanned underwater robotics, structure designs, materials, sensors, actuators, and navigation control<span style="color:#b39ddb"> · 2021</span>
* Oceanic challenges to technological solutions: A review of autonomous underwater vehicle path technologies in biomimicry, control, navigation, and sensing<span style="color:#b39ddb"> · 2024</span>
* AMOUR V: A hovering energy efficient underwater robot capable of dynamic payloads<span style="color:#b39ddb"> · 2010</span>
* Nonlinear model predictive control for hydrobatics: Experiments with an underactuated AUV<span style="color:#b39ddb"> · 2023</span>


## Part 2. Underwater Perception

### References

* Underwater image processing: state of the art of restoration and image enhancement methods [[Paper]](https://doi.org/10.1155/2010/746052)<span style="color:#b39ddb"> · 2010</span>
* A revised underwater image formation model [[Paper]](https://doi.org/10.1109/cvpr.2018.00703)<span style="color:#b39ddb"> · 2018</span>
* An introduction to underwater acoustics: principles and applications [[Paper]](https://doi.org/10.1002/9780470061617)<span style="color:#b39ddb"> · 2002</span>
* Handbook of marine craft hydrodynamics and motion control [[Paper]](https://doi.org/10.1002/9781119994138)<span style="color:#b39ddb"> · 2021</span>
* A review of touching-based underwater robotic perception and manipulation [[Paper]](https://doi.org/10.3390/machines13010041)<span style="color:#b39ddb"> · 2025</span>
* Robust visual-based localization and mapping for underwater vehicles: A survey [[Paper]](https://doi.org/10.1016/j.oceaneng.2024.119274)<span style="color:#b39ddb"> · 2024</span>
* AQUALOC: An underwater dataset for visual--inertial--pressure localization [[Paper]](https://doi.org/10.1177/0278364919883346) [[Code]](https://github.com/chintha/U-VIP-SLAM)<span style="color:#b39ddb"> · 2019</span>
* Oceansim: A gpu-accelerated underwater robot perception simulation framework [[Paper]](https://arxiv.org/abs/2503.01074)<span style="color:#b39ddb"> · 2025</span>
* Color balance and fusion for underwater image enhancement [[Paper]](https://doi.org/10.1109/tip.2017.2759252)<span style="color:#b39ddb"> · 2017</span>
* Sea-thru: A method for removing water from underwater images [[Paper]](https://doi.org/10.1109/cvpr.2019.00178)<span style="color:#b39ddb"> · 2019</span>
* An underwater image enhancement benchmark dataset and beyond [[Paper]](https://doi.org/10.1109/tip.2019.2955241) [[Code]](https://github.com/Li-Chongyi/Water-Net_Code)<span style="color:#b39ddb"> · 2019</span>
* Seathru-nerf: Neural radiance fields in scattering media [[Paper]](https://doi.org/10.1109/cvpr52729.2023.00014) [[Code]](https://github.com/deborahLevy130/seathru_NeRF)<span style="color:#b39ddb"> · 2023</span>
* Seasplat: Representing underwater scenes with 3d gaussian splatting and a physically grounded image formation model [[Paper]](https://arxiv.org/abs/2409.17345) [[Code]](https://github.com/dxyang/seasplat)<span style="color:#b39ddb"> · 2025</span>
* Watersplatting: Fast underwater 3d scene reconstruction using gaussian splatting [[Paper]](https://arxiv.org/abs/2408.08206) [[Code]](https://github.com/water-splatting/water-splatting)<span style="color:#b39ddb"> · 2025</span>
* Spatial residual for underwater object detection [[Paper]](https://doi.org/10.1109/tpami.2025.3548652)<span style="color:#b39ddb"> · 2025</span>
* Semantic contrast for domain-robust underwater image quality assessment [[Paper]](https://doi.org/10.1109/tpami.2026.3654426) [[Code]](https://github.com/huise101/SCUIA)<span style="color:#b39ddb"> · 2026</span>
* Self-MAR: Self-Supervised Multi-Stage Autoregressive Model for Water-Related Optical Image Enhancement [[Paper]](https://doi.org/10.1109/tpami.2026.3744172)<span style="color:#b39ddb"> · 2026</span>
* Three-dimensional reconstruction of underwater objects using wide-aperture imaging SONAR [[Paper]](https://doi.org/10.1002/rob.21783)<span style="color:#b39ddb"> · 2018</span>
* AUV-based underwater 3-D point cloud generation using acoustic lens-based multibeam sonar [[Paper]](https://doi.org/10.1109/joe.2017.2751139)<span style="color:#b39ddb"> · 2017</span>
* Probabilistic 3D reconstruction using two sonar devices [[Paper]](https://doi.org/10.3390/s22062094)<span style="color:#b39ddb"> · 2022</span>
* Differentiable space carving for 3D reconstruction using imaging sonar [[Paper]](https://doi.org/10.1109/lra.2024.3469778)<span style="color:#b39ddb"> · 2024</span>
* MV3D: multi-view 3D reconstruction of objects using forward-looking sonar [[Paper]](https://www.dfki.de/en/web/research/projects-and-publications/publication/16038)<span style="color:#b39ddb"> · 2025</span>
* Artificial fish skin of self-powered micro-electromechanical systems hair cells for sensing hydrodynamic flow phenomena [[Paper]](https://doi.org/10.1098/rsif.2015.0322)<span style="color:#b39ddb"> · 2015</span>
* Distributed flow estimation and closed-loop control of an underwater vehicle with a multi-modal artificial lateral line [[Paper]](https://doi.org/10.1088/1748-3190/10/2/025002)<span style="color:#b39ddb"> · 2015</span>
* Emergence of robust self-organized undulatory swimming based on local hydrodynamic force sensing [[Paper]](https://doi.org/10.1126/scirobotics.abf6354)<span style="color:#b39ddb"> · 2021</span>
* Embodied hydrodynamic sensing and estimation using Koopman modes in an underwater environment [[Paper]](https://doi.org/10.23919/acc53348.2022.9867211)<span style="color:#b39ddb"> · 2022</span>
* Compliant underwater manipulator with integrated tactile sensor for nonlinear force feedback control of an SMA actuation system [[Paper]](https://doi.org/10.1016/j.sna.2020.112221)<span style="color:#b39ddb"> · 2020</span>
* A bio-inspired and self-powered triboelectric tactile sensor for underwater vehicle perception [[Paper]](https://doi.org/10.1038/s41528-022-00160-0)<span style="color:#b39ddb"> · 2022</span>
* Tactile sensing for soft robotic manipulators in 50 MPa hydrostatic pressure environments [[Paper]](https://doi.org/10.1002/aisy.202300296)<span style="color:#b39ddb"> · 2023</span>
* A palm-like 3D tactile sensor based on liquid-metal triboelectric nanogenerator for underwater robot gripper [[Paper]](https://doi.org/10.1007/s12274-024-6903-3)<span style="color:#b39ddb"> · 2024</span>
* GelUW: A novel underwater vision-based tactile sensor for geometry perception [[Paper]](https://doi.org/10.1109/jas.2025.125450)<span style="color:#b39ddb"> · 2025</span>
* A bioinspired deep-sea iontronic skin for underwater robotic tactile sensing [[Paper]](https://doi.org/10.1038/s41528-025-00508-2)<span style="color:#b39ddb"> · 2025</span>
* SVIn2: A multi-sensor fusion-based underwater SLAM system [[Paper]](https://doi.org/10.1177/02783649221110259) [[Code]](https://github.com/sharminrahman/SVIn2)<span style="color:#b39ddb"> · 2022</span>
* BeamsNet: A data-driven approach enhancing Doppler velocity log measurements for autonomous underwater vehicle navigation [[Paper]](https://doi.org/10.1016/j.engappai.2022.105216) [[Code]](https://github.com/ansfl/BeamsNet)<span style="color:#b39ddb"> · 2022</span>
* Aoneus: A neural rendering framework for acoustic-optical sensor fusion [[Paper]](https://doi.org/10.1145/3641519.3657446) [[Code]](https://github.com/kzhang2/aoneus)<span style="color:#b39ddb"> · 2024</span>
* Z-splat: Z-axis Gaussian splatting for camera-sonar fusion [[Paper]](https://doi.org/10.1109/tpami.2024.3462290)<span style="color:#b39ddb"> · 2024</span>
* OASIS: Real-time opti-acoustic sensing for intervention systems in unstructured environments [[Paper]](https://doi.org/10.1109/iros60139.2025.11246656) [[Code]](https://github.com/chaos-whoi/oasis_iros)<span style="color:#b39ddb"> · 2025</span>
* Opti-acoustic scene reconstruction in highly turbid underwater environments [[Paper]](https://doi.org/10.1109/iros60139.2025.11247733) [[Code]](https://github.com/ivanacollg/sonar_camera_reconstruction)<span style="color:#b39ddb"> · 2025</span>
* OA-Stereo: Self-Supervised Opti-Acoustic Stereo for Robust 3D Perception of Underwater Vehicles [[Paper]](https://doi.org/10.1109/lra.2025.3605091) [[Code]](https://github.com/c237814486/OA-Stereo)<span style="color:#b39ddb"> · 2025</span>
* Sonar-MASt3R: Real-Time Opti-Acoustic Fusion in Turbid, Unstructured Environments [[Paper]](https://arxiv.org/abs/2603.13585)<span style="color:#b39ddb"> · 2026</span>
* Stonefish: An advanced open-source simulation tool designed for marine robotics, with a ros interface [[Paper]](https://doi.org/10.1109/oceanse.2019.8867434)<span style="color:#b39ddb"> · 2019</span>
* Holoocean: An underwater robotics simulator [[Paper]](https://doi.org/10.1109/icra46639.2022.9812353)<span style="color:#b39ddb"> · 2022</span>
* Dave aquatic virtual environment: Toward a general underwater robotics simulator [[Paper]](https://doi.org/10.1109/auv53081.2022.9965808)<span style="color:#b39ddb"> · 2022</span>
* Marinegym: A high-performance reinforcement learning platform for underwater robotics [[Paper]](https://doi.org/10.1109/iros60139.2025.11246146)<span style="color:#b39ddb"> · 2025</span>
* Fast underwater image enhancement for improved visual perception [[Paper]](https://doi.org/10.1109/lra.2020.2974710) [[Code]](https://github.com/xahidbuffon/FUnIE-GAN)<span style="color:#b39ddb"> · 2020</span>
* Single-step latent diffusion for underwater image restoration [[Paper]](https://doi.org/10.1109/tpami.2025.3599775)<span style="color:#b39ddb"> · 2025</span>
* UIS-Mamba++: Iterative Graph Scan and Hidden State Modulation for Robust Underwater Instance Segmentation [[Paper]](https://doi.org/10.1109/tpami.2026.3765826)<span style="color:#b39ddb"> · 2026</span>
* AUV navigation and localization: A review [[Paper]](https://doi.org/10.1109/joe.2013.2278891)<span style="color:#b39ddb"> · 2013</span>
* Underwater-sonar-image-based 3D point cloud reconstruction for high data utilization and object classification using a neural network [[Paper]](https://doi.org/10.3390/electronics9111763)<span style="color:#b39ddb"> · 2020</span>
* Gelsight: High-resolution robot tactile sensors for estimating geometry and force [[Paper]](https://doi.org/10.3390/s17122762)<span style="color:#b39ddb"> · 2017</span>
* Two-Stage Probabilistic 3D Reconstruction of Underwater Objects via Range-Adaptive Sonar and Optical Fusion in Turbid Environments [[Paper]](https://doi.org/10.1007/s12555-026-00045-2)<span style="color:#b39ddb"> · 2026</span>
* Underwater 3D reconstruction via uncertainty-aware binocular-sonar fusion and local transformation refinement [[Paper]](https://doi.org/10.26599/c2st.2026.9700005)<span style="color:#b39ddb"> · 2026</span>
* Sonar-based deep learning in underwater robotics: Overview, robustness, and challenges<span style="color:#b39ddb"> · 2025</span>
* Underwater robotic simulators review for autonomous system development<span style="color:#b39ddb"> · 2025</span>
* 3d gaussian splatting for real-time radiance field rendering. [[Code]](https://github.com/graphdeco-inria/gaussian-splatting)<span style="color:#b39ddb"> · 2023</span>
* WaterClear-GS: Optical-aware gaussian splatting for underwater reconstruction and restoration [[Paper]](https://arxiv.org/abs/2601.19753)<span style="color:#b39ddb"> · 2026</span>
* Contrastive semi-supervised learning for underwater image restoration via reliable bank [[Code]](https://github.com/Huang-ShiRui/Semi-UIR)<span style="color:#b39ddb"> · 2023</span>
* An underwater color image quality evaluation metric<span style="color:#b39ddb"> · 2015</span>
* Human-visual-system-inspired underwater image quality measures<span style="color:#b39ddb"> · 2015</span>
* 3-D reconstruction of underwater objects using image sequences from optical camera and imaging sonar<span style="color:#b39ddb"> · 2019</span>
* Neus: Learning neural implicit surfaces by volume rendering for multi-view reconstruction [[Paper]](https://arxiv.org/abs/2106.10689) [[Code]](https://github.com/Totoro97/NeuS)<span style="color:#b39ddb"> · 2021</span>
* Neural implicit surface reconstruction using imaging sonar [[Code]](https://github.com/rpl-cmu/neusis)<span style="color:#b39ddb"> · 2023</span>
* SonarSplat: Novel View Synthesis of Imaging Sonar via Gaussian Splatting [[Code]](https://github.com/umfieldrobotics/sonar_splat)<span style="color:#b39ddb"> · 2025</span>
* Keyframe-based visual--inertial odometry using nonlinear optimization [[Code]](https://github.com/ethz-asl/okvis)<span style="color:#b39ddb"> · 2015</span>
* Vins-mono: A robust and versatile monocular visual-inertial state estimator [[Code]](https://github.com/HKUST-Aerial-Robotics/VINS-Mono)<span style="color:#b39ddb"> · 2018</span>
* Orb-slam3: An accurate open-source library for visual, visual--inertial, and multimap slam [[Code]](https://github.com/UZ-SLAMLab/ORB_SLAM3)<span style="color:#b39ddb"> · 2021</span>
* A dynamic simulator for underwater vehicle-manipulators<span style="color:#b39ddb"> · 2014</span>
* UUV simulator: A gazebo-based package for underwater intervention and multi-robot simulation<span style="color:#b39ddb"> · 2016</span>
* LOTUSim: Multi-Domain Simulator for Marine Robotics [[Paper]](https://arxiv.org/abs/2607.03072)<span style="color:#b39ddb"> · 2026</span>
* An overview of the marine systems simulator (MSS): A simulink toolbox for marine control systems<span style="color:#b39ddb"> · 2006</span>
* An open source tool for simulation and supervision of underwater intervention missions<span style="color:#b39ddb"> · 2012</span>
* Stonefish: Supporting machine learning research in marine robotics<span style="color:#b39ddb"> · 2025</span>
* Holoocean: A full-featured marine robotics simulator for perception and autonomy<span style="color:#b39ddb"> · 2024</span>
* Marus-a marine robotics simulator<span style="color:#b39ddb"> · 2022</span>
* Unav-sim: A visually realistic underwater robotics simulator and synthetic data-generation framework<span style="color:#b39ddb"> · 2023</span>
* Fishgym: A high-performance physics-based simulation framework for underwater robot learning<span style="color:#b39ddb"> · 2022</span>
* Aquarium: A fully differentiable fluid-structure interaction solver for robotics applications (2023) [[Paper]](https://arxiv.org/abs/2301.07028)<span style="color:#b39ddb"> · 2023</span>
* Softzoo: A soft robot co-design benchmark for locomotion in diverse environments [[Paper]](https://arxiv.org/abs/2303.09555)<span style="color:#b39ddb"> · 2023</span>
* Underwater simulators analysis for digital twinning<span style="color:#b39ddb"> · 2024</span>
* OceanGym: A Benchmark Environment for Underwater Embodied Agents [[Paper]](https://arxiv.org/abs/2509.26536) [[Code]](https://github.com/OceanGPT/OceanGym)<span style="color:#b39ddb"> · 2025</span>
* Design and use paradigms for gazebo, an open-source multi-robot simulator<span style="color:#b39ddb"> · 2004</span>
* Orbit: A unified simulation framework for interactive robot learning environments<span style="color:#b39ddb"> · 2023</span>
* Mujoco: A physics engine for model-based control<span style="color:#b39ddb"> · 2012</span>


## Part 3. Underwater Navigation

### References

* Underwater robots: From remotely operated vehicles to intervention-autonomous underwater vehicles [[Paper]](https://doi.org/10.1109/mra.2019.2908063)<span style="color:#b39ddb"> · 2019</span>
* A survey on path planning for persistent autonomy of autonomous underwater vehicles [[Paper]](https://doi.org/10.1016/j.oceaneng.2015.10.007)<span style="color:#b39ddb"> · 2015</span>
* AUV navigation and localization: A review [[Paper]](https://doi.org/10.1109/joe.2013.2278891)<span style="color:#b39ddb"> · 2013</span>
* A review of path following, trajectory tracking, and formation control for autonomous underwater vehicles [[Paper]](https://doi.org/10.3390/drones9040286)<span style="color:#b39ddb"> · 2025</span>
* Underwater acoustic communications: Design considerations on the physical layer [[Paper]](https://doi.org/10.1109/wons.2008.4459349)<span style="color:#b39ddb"> · 2008</span>
* Advances in single-beacon one-way-travel-time acoustic navigation for underwater vehicles [[Paper]](https://doi.org/10.1177/0278364912446166)<span style="color:#b39ddb"> · 2012</span>
* Bathymetric particle filter SLAM using trajectory maps [[Paper]](https://doi.org/10.1177/0278364912459666)<span style="color:#b39ddb"> · 2012</span>
* Real-time visual SLAM for autonomous underwater hull inspection using visual saliency [[Paper]](https://doi.org/10.1109/tro.2012.2235699)<span style="color:#b39ddb"> · 2013</span>
* Nonlinear model predictive control applied to an autonomous underwater vehicle [[Paper]](https://doi.org/10.1109/joe.2019.2919860)<span style="color:#b39ddb"> · 2019</span>
* Lagrangian coherent structure assisted path planning for transoceanic autonomous underwater vehicle missions [[Paper]](https://doi.org/10.1038/s41598-018-23028-8)<span style="color:#b39ddb"> · 2018</span>
* Online motion planning for unexplored underwater environments using autonomous underwater vehicles [[Paper]](https://doi.org/10.1002/rob.21827)<span style="color:#b39ddb"> · 2019</span>
* Multisensor online 3D view planning for autonomous underwater exploration [[Paper]](https://doi.org/10.1002/rob.21951)<span style="color:#b39ddb"> · 2020</span>
* Adaptive low-level control of autonomous underwater vehicles using deep reinforcement learning [[Paper]](https://doi.org/10.1016/j.robot.2018.05.016)<span style="color:#b39ddb"> · 2018</span>
* AUV position tracking control using end-to-end deep reinforcement learning [[Paper]](https://doi.org/10.1109/oceans.2018.8604791)<span style="color:#b39ddb"> · 2018</span>
* AUV 3D Path Planning Based on the Improved Hierarchical Deep Q Network. [[Paper]](https://doi.org/10.3390/jmse8020145)<span style="color:#b39ddb"> · 2020</span>
* Vision-based goal-conditioned policies for underwater navigation in the presence of obstacles [[Paper]](https://arxiv.org/abs/2006.16235)<span style="color:#b39ddb"> · 2020</span>
* Deep reinforcement learning controller for 3D path following and collision avoidance by autonomous underwater vehicles [[Paper]](https://doi.org/10.3389/frobt.2020.566037)<span style="color:#b39ddb"> · 2021</span>
* Path planning based on deep reinforcement learning for autonomous underwater vehicles under ocean current disturbance [[Paper]](https://doi.org/10.1109/tiv.2022.3153352)<span style="color:#b39ddb"> · 2022</span>
* AUV path tracking with real-time obstacle avoidance via reinforcement learning under adaptive constraints [[Paper]](https://doi.org/10.1016/j.oceaneng.2022.111453)<span style="color:#b39ddb"> · 2022</span>
* Generative adversarial interactive imitation learning for path following of autonomous underwater vehicle [[Paper]](https://doi.org/10.1016/j.oceaneng.2022.111971)<span style="color:#b39ddb"> · 2022</span>
* Intelligent path planning of underwater robot based on reinforcement learning [[Paper]](https://doi.org/10.1109/tase.2022.3190901)<span style="color:#b39ddb"> · 2022</span>
* AUV 3D docking control using deep reinforcement learning [[Paper]](https://doi.org/10.1016/j.oceaneng.2023.115021)<span style="color:#b39ddb"> · 2023</span>
* Imitation learning from imperfect demonstrations for AUV path tracking and obstacle avoidance [[Paper]](https://doi.org/10.1016/j.oceaneng.2024.117287)<span style="color:#b39ddb"> · 2024</span>
* Path planning of autonomous underwater vehicle in unknown environment based on improved deep reinforcement learning [[Paper]](https://doi.org/10.1016/j.oceaneng.2024.117547)<span style="color:#b39ddb"> · 2024</span>
* Uivnav: Underwater information-driven vision-based navigation via imitation learning [[Paper]](https://doi.org/10.1109/icra57147.2024.10611203)<span style="color:#b39ddb"> · 2024</span>
* Oceanplan: Hierarchical planning and replanning for natural language auv piloting in large-scale unexplored ocean environments [[Paper]](https://doi.org/10.1145/3699432.3699496)<span style="color:#b39ddb"> · 2024</span>
* USIM and U0: A vision-language-action dataset and model for general underwater robots [[Paper]](https://arxiv.org/abs/2510.07869) [[Code]](https://github.com/VincentGu2000/u0env) [[Code]](https://github.com/VincentGu2000/u0model)<span style="color:#b39ddb"> · 2025</span>
* The UnderwaterVLA dual-brain vision-language-action architecture enables robust autonomous underwater navigation [[Paper]](https://doi.org/10.1038/s41598-026-63051-8)<span style="color:#b39ddb"> · 2026</span>
* NereidVLA: Learning to Understand and Navigate the Underwater World [[Paper]](https://arxiv.org/abs/2611.24864)<span style="color:#b39ddb"> · 2026</span>
* AquaWAM: A Dynamics-aware World Action Model for Underwater Embodied Agents [[Paper]](https://arxiv.org/abs/2609.33299) [[Code]](https://github.com/cunhaozhu/AquaWAM)<span style="color:#b39ddb"> · 2026</span>
* World-Model-Grounded LLM Planning for AUV and ASV Navigation Near Offshore Wind Farms [[Paper]](https://arxiv.org/abs/2608.19661)<span style="color:#b39ddb"> · 2026</span>
* Underwater SLAM in man-made structured environments<span style="color:#b39ddb"> · 2008</span>
* Scan matching SLAM in underwater environments<span style="color:#b39ddb"> · 2014</span>
* Underwater loop-closure detection for mechanical scanning imaging sonar by filtering the similarity matrix with probability hypothesis density filter<span style="color:#b39ddb"> · 2019</span>
* Scan-based SLAM with trajectory correction in underwater environments<span style="color:#b39ddb"> · 2010</span>
* The UspIC: Performing scan matching localization using an imaging sonar<span style="color:#b39ddb"> · 2012</span>
* Underwater caves sonar data set<span style="color:#b39ddb"> · 2017</span>
* Toward autonomous exploration in confined underwater environments<span style="color:#b39ddb"> · 2016</span>
* A multi-sensor fusion underwater localization method based on unscented Kalman filter on manifolds<span style="color:#b39ddb"> · 2024</span>
* Ru-slam: A robust deep-learning visual simultaneous localization and mapping (slam) system for weakly textured underwater environments<span style="color:#b39ddb"> · 2024</span>
* A visual--Inertial pressure fusion-based underwater simultaneous localization and mapping system<span style="color:#b39ddb"> · 2024</span>
* Visual-Based Position Estimation for Underwater Vehicles Using Tightly Coupled Hybrid Constrained Approach<span style="color:#b39ddb"> · 2025</span>
* RAEM-SLAM: A Robust Adaptive End-to-End Monocular SLAM Framework for AUVs in Underwater Environments<span style="color:#b39ddb"> · 2025</span>
* NeRF-Enhanced Visual--Inertial SLAM for Low-Light Underwater Sensing<span style="color:#b39ddb"> · 2025</span>


## Part 4. Underwater Manipulation

**53 references** extracted from the corresponding survey section.

### References

* Experiments in the coordinated control of an underwater arm/vehicle system [[Paper]](https://doi.org/10.1007/BF00141156)<span style="color:#b39ddb"> · 1996</span>
* Toward persistent autonomous intervention in a subsea panel [[Paper]](https://doi.org/10.1007/s10514-015-9511-7)<span style="color:#b39ddb"> · 2016</span>
* I-AUV docking and panel intervention at sea [[Paper]](https://pmc.ncbi.nlm.nih.gov/articles/PMC5087461/)<span style="color:#b39ddb"> · 2016</span>
* Ocean one: A robotic avatar for oceanic discovery [[Paper]](https://doi.org/10.1109/mra.2016.2613281)<span style="color:#b39ddb"> · 2016</span>
* MR-UBi: Mixed Reality-Based Underwater Robot Arm Teleoperation System with Reaction Torque Indicator via Bilateral Control [[Paper]](https://arxiv.org/abs/2510.20407)<span style="color:#b39ddb"> · 2026</span>
* Underwater intervention with remote supervision via satellite communication: Developed control architecture and experimental results within the dexrov project [[Paper]](https://doi.org/10.1109/tcst.2020.2971440)<span style="color:#b39ddb"> · 2020</span>
* A shared autonomy system for precise and efficient remote underwater manipulation [[Paper]](https://doi.org/10.1109/tro.2024.3431830)<span style="color:#b39ddb"> · 2024</span>
* Towards automated sample collection and return in extreme underwater environments [[Paper]](https://doi.org/10.55417/fr.2022045)<span style="color:#b39ddb"> · 2022</span>
* Peripheral control enabled by distributed sensing in an octopus-inspired soft robotic arm for autonomous underwater grasping [[Paper]](https://doi.org/10.1038/s42256-026-01230-y)<span style="color:#b39ddb"> · 2026</span>
* Floating underwater manipulation: Developed control methodology and experimental validation within the trident project [[Paper]](https://doi.org/10.1002/rob.21497)<span style="color:#b39ddb"> · 2014</span>
* Twinbot: Autonomous underwater cooperative transportation [[Paper]](https://doi.org/10.1109/access.2021.3063669)<span style="color:#b39ddb"> · 2021</span>
* Multirepresentation, multiheuristic A* search-based motion planning for a free-floating underwater vehicle-manipulator system in unknown environment [[Paper]](https://doi.org/10.1002/rob.21923)<span style="color:#b39ddb"> · 2020</span>
* Dynamic end effector trajectory tracking for small-scale underwater vehicle-manipulator systems (uvms): Modeling, control, and experimental validation [[Paper]](https://doi.org/10.1109/ICRA55743.2025.11128667)<span style="color:#b39ddb"> · 2025</span>
* Adaptive admittance control in task-priority framework for contact force control in autonomous underwater floating manipulation [[Paper]](https://doi.org/10.1109/IROS.2018.8593542)<span style="color:#b39ddb"> · 2018</span>
* Differentiable Hydrodynamics for Whole-Body MPC of Underwater Robots [[Paper]](https://arxiv.org/abs/2611.25373)<span style="color:#b39ddb"> · 2026</span>
* Learning multiple strategies to perform a valve turning with underwater currents using an I-AUV [[Paper]](https://doi.org/10.1109/oceans-genova.2015.7271609)<span style="color:#b39ddb"> · 2015</span>
* Learning from demonstration for semi-autonomous teleoperation [[Paper]](https://doi.org/10.1007/s10514-018-9745-2)<span style="color:#b39ddb"> · 2019</span>
* A synchronous multi-agent reinforcement learning framework for UVMS grasping [[Paper]](https://doi.org/10.1016/j.oceaneng.2024.118155)<span style="color:#b39ddb"> · 2024</span>
* Planning and motion control for underwater bimanual soft manipulator in underwater grasping task [[Paper]](https://doi.org/10.1109/TMECH.2023.3333317)<span style="color:#b39ddb"> · 2023</span>
* Learning-based underwater autonomous grasping via 3D point cloud [[Paper]](https://doi.org/10.23919/oceans44145.2021.9706035)<span style="color:#b39ddb"> · 2021</span>
* Pugs: Perceptual uncertainty for grasp selection in underwater environments [[Paper]](https://doi.org/10.1109/icra55743.2025.11128019)<span style="color:#b39ddb"> · 2025</span>
* An improved SAC-based deep reinforcement learning framework for collaborative pushing and grasping in underwater environments [[Paper]](https://doi.org/10.1109/tim.2024.3379048)<span style="color:#b39ddb"> · 2024</span>
* Underwater perception and autonomous operation for underwater vehicle-manipulator systems: Methodology and experiment [[Paper]](https://doi.org/10.1109/TMECH.2025.3563632)<span style="color:#b39ddb"> · 2025</span>
* An Adaptive Visual--Tactile Fusion Reinforcement Learning Method for Underwater Manipulator Grasping [[Paper]](https://doi.org/10.3390/jmse14111027)<span style="color:#b39ddb"> · 2026</span>
* Force-aware imitation learning for subsea robotic jumper pipe installation [[Paper]](https://doi.org/10.1016/j.autcon.2026.107027)<span style="color:#b39ddb"> · 2026</span>
* Bi-aqua: Bilateral control-based imitation learning for underwater robot arms via lighting-aware action chunking with transformers [[Paper]](https://doi.org/10.1109/iros61738.2026.11776730)<span style="color:#b39ddb"> · 2026</span>
* Self-improving autonomous underwater manipulation [[Paper]](https://doi.org/10.1109/icra55743.2025.11128759) [[Code]](https://github.com/cvlab-columbia/aquabot)<span style="color:#b39ddb"> · 2025</span>
* UMI-Underwater: Learning Underwater Manipulation without Underwater Teleoperation [[Paper]](https://arxiv.org/abs/2603.27012) [[Code]](https://github.com/umi-under-water/UMI_underwater)<span style="color:#b39ddb"> · 2026</span>
* Swim-out-of-Sim: Precise and Robust Underwater Manipulation with Sim-to-Real Controller [[Paper]](https://arxiv.org/abs/2612.09232)<span style="color:#b39ddb"> · 2026</span>
* ULOHA: An Underwater Bimanual Robot System for Robot Learning [[Paper]](https://arxiv.org/abs/2609.19200)<span style="color:#b39ddb"> · 2026</span>
* WasserMan: Benchmark for Underwater Manipulation Policy Learning [[Paper]](https://arxiv.org/abs/2610.04536) [[Code]](https://github.com/dancher00/wasserman)<span style="color:#b39ddb"> · 2026</span>
* Embodied at Sea: Imitation Learning for Multi-Task Underwater Manipulation [[Paper]](https://arxiv.org/abs/2610.38199)<span style="color:#b39ddb"> · 2026</span>
* USIM and U0: A vision-language-action dataset and model for general underwater robots [[Paper]](https://arxiv.org/abs/2510.07869) [[Code]](https://github.com/VincentGu2000/u0env) [[Code]](https://github.com/VincentGu2000/u0model)<span style="color:#b39ddb"> · 2025</span>
* AquaWAM: A Dynamics-aware World Action Model for Underwater Embodied Agents [[Paper]](https://arxiv.org/abs/2609.33299) [[Code]](https://github.com/cunhaozhu/AquaWAM)<span style="color:#b39ddb"> · 2026</span>
* Towards Autonomous Underwater Intervention through LLM-Generated Behavior Trees for Adaptive Task-Priority Control [[Paper]](https://doi.org/10.1109/MetroSea71084.2026.11802437)<span style="color:#b39ddb"> · 2026</span>
* AquaCap: A Training-Free Underwater Embodied Agent with Code-as-Policy [[Paper]](https://arxiv.org/abs/2609.23133)<span style="color:#b39ddb"> · 2026</span>
* BeamsNet: A data-driven approach enhancing Doppler velocity log measurements for autonomous underwater vehicle navigation [[Paper]](https://doi.org/10.1016/j.engappai.2022.105216) [[Code]](https://github.com/ansfl/BeamsNet)<span style="color:#b39ddb"> · 2022</span>
* OA-Stereo: Self-Supervised Opti-Acoustic Stereo for Robust 3D Perception of Underwater Vehicles [[Paper]](https://doi.org/10.1109/lra.2025.3605091) [[Code]](https://github.com/c237814486/OA-Stereo)<span style="color:#b39ddb"> · 2025</span>
* Online discovery of AUV control policies to overcome thruster failures [[Paper]](https://eprints.whiterose.ac.uk/id/eprint/101402/)<span style="color:#b39ddb"> · 2014</span>
* Autonomous four-dimensional mapping and tracking of a coastal upwelling front by an autonomous underwater vehicle [[Paper]](https://doi.org/10.1002/rob.21617)<span style="color:#b39ddb"> · 2016</span>
* Teleoperation and robotics under ice: Implications for planetary exploration [[Paper]](https://doi.org/10.1109/aero.2018.8396587)<span style="color:#b39ddb"> · 2018</span>
* Emergence of robust self-organized undulatory swimming based on local hydrodynamic force sensing [[Paper]](https://doi.org/10.1126/scirobotics.abf6354)<span style="color:#b39ddb"> · 2021</span>
* Vision-based goal-conditioned policies for underwater navigation in the presence of obstacles [[Paper]](https://arxiv.org/abs/2006.16235)<span style="color:#b39ddb"> · 2020</span>
* Deep reinforcement learning controller for 3D path following and collision avoidance by autonomous underwater vehicles [[Paper]](https://doi.org/10.3389/frobt.2020.566037)<span style="color:#b39ddb"> · 2021</span>
* Uivnav: Underwater information-driven vision-based navigation via imitation learning [[Paper]](https://doi.org/10.1109/icra57147.2024.10611203)<span style="color:#b39ddb"> · 2024</span>
* Oceanplan: Hierarchical planning and replanning for natural language auv piloting in large-scale unexplored ocean environments [[Paper]](https://doi.org/10.1145/3699432.3699496)<span style="color:#b39ddb"> · 2024</span>
* The UnderwaterVLA dual-brain vision-language-action architecture enables robust autonomous underwater navigation [[Paper]](https://doi.org/10.1038/s41598-026-63051-8)<span style="color:#b39ddb"> · 2026</span>
* NereidVLA: Learning to Understand and Navigate the Underwater World [[Paper]](https://arxiv.org/abs/2611.24864)<span style="color:#b39ddb"> · 2026</span>
* World-Model-Grounded LLM Planning for AUV and ASV Navigation Near Offshore Wind Farms [[Paper]](https://arxiv.org/abs/2608.19661)<span style="color:#b39ddb"> · 2026</span>
* UW-Evolve: Failure-Driven Recursive Evolution for Underwater Perception and Control [[Paper]](https://arxiv.org/abs/2612.23990)<span style="color:#b39ddb"> · 2026</span>
* Adaptive low-level control of autonomous underwater vehicles using deep reinforcement learning [[Paper]](https://doi.org/10.1016/j.robot.2018.05.016)<span style="color:#b39ddb"> · 2018</span>
* Lifelong language-conditioned robotic manipulation learning [[Paper]](https://doi.org/10.1609/aaai.v40i22.38930)<span style="color:#b39ddb"> · 2026</span>
* RoboEvo$^2$: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution [[Paper]](https://arxiv.org/abs/2611.34675)<span style="color:#b39ddb"> · 2026</span>
* YOLO-Based 3D Perception for UVMS Grasping [[Paper]](https://doi.org/10.3390/jmse12071110)<span style="color:#b39ddb"> · 2024</span>
* ViTac-Gripper: A Vision-Based Tactile Gripper With Enhanced Multi-Physical Field Perception for Underwater Robots [[Paper]](https://doi.org/10.1109/tase.2025.3627561)<span style="color:#b39ddb"> · 2025</span>
* 3D Force Sensor-Based Multimodal Tactile Sensing for Underwater Robotic Adaptive Grasping [[Paper]](https://doi.org/10.1109/lra.2026.3671565)<span style="color:#b39ddb"> · 2026</span>
* Integrated Stereo Vision and Compliance Control With an Underwater Manipulator for Hydraulic Structure Inspection and Maintenance [[Paper]](https://doi.org/10.1109/tmech.2026.3677878)<span style="color:#b39ddb"> · 2026</span>
* A cable-driven underwater robotic system for delicate manipulation of marine biology samples [[Paper]](https://doi.org/10.1002/rob.22381)<span style="color:#b39ddb"> · 2024</span>
* Development of a Lightweight Underwater Robotic Arm for Automatic Sampling of Seafloor Hydrothermal Fluid [[Paper]](https://doi.org/10.1002/rob.70266)<span style="color:#b39ddb"> · 2026</span>
* Autonomous Free-Floating Underwater Assembly Control for an Underwater Biomimetic Vehicle-Manipulator System [[Paper]](https://doi.org/10.1109/tie.2025.3567653)<span style="color:#b39ddb"> · 2025</span>


## *Why Embodied Intelligence Now?*

### References

* Autonomous four-dimensional mapping and tracking of a coastal upwelling front by an autonomous underwater vehicle [[Paper]](https://doi.org/10.1002/rob.21617)<span style="color:#b39ddb"> · 2016</span>
* All-day multi-scenes lifelong vision-and-language navigation with tucker adaptation [[Paper]](https://arxiv.org/abs/2603.14276)<span style="color:#b39ddb"> · 2026</span>
* Lifelong Learning-Based MPC for Uncertain Multi-Task Manipulation [[Paper]](https://doi.org/10.1109/LRA.2026.3668586)<span style="color:#b39ddb"> · 2026</span>
* Lifelong embodied navigation learning [[Paper]](https://arxiv.org/abs/2603.06073)<span style="color:#b39ddb"> · 2026</span>
* Lifelong language-conditioned robotic manipulation learning [[Paper]](https://doi.org/10.1609/aaai.v40i22.38930)<span style="color:#b39ddb"> · 2026</span>
* The Trans-Atlantic Slocum glider expeditions: A catalyst for undergraduate participation in ocean science and technology [[Paper]](https://doi.org/10.4031/MTSJ.45.1.12)<span style="color:#b39ddb"> · 2011</span>
* Tethys-class long range AUVs-extending the endurance of propeller-driven cruising AUVs from days to weeks [[Paper]](https://doi.org/10.1109/AUV.2012.6380735)<span style="color:#b39ddb"> · 2012</span>
* Distributed flow estimation and closed-loop control of an underwater vehicle with a multi-modal artificial lateral line [[Paper]](https://doi.org/10.1088/1748-3190/10/2/025002)<span style="color:#b39ddb"> · 2015</span>
* Compliant underwater manipulator with integrated tactile sensor for nonlinear force feedback control of an SMA actuation system [[Paper]](https://doi.org/10.1016/j.sna.2020.112221)<span style="color:#b39ddb"> · 2020</span>
* A bioinspired deep-sea iontronic skin for underwater robotic tactile sensing [[Paper]](https://doi.org/10.1038/s41528-025-00508-2)<span style="color:#b39ddb"> · 2025</span>
* Vision-based goal-conditioned policies for underwater navigation in the presence of obstacles [[Paper]](https://arxiv.org/abs/2006.16235)<span style="color:#b39ddb"> · 2020</span>
* Uivnav: Underwater information-driven vision-based navigation via imitation learning [[Paper]](https://doi.org/10.1109/icra57147.2024.10611203)<span style="color:#b39ddb"> · 2024</span>
* The UnderwaterVLA dual-brain vision-language-action architecture enables robust autonomous underwater navigation [[Paper]](https://doi.org/10.1038/s41598-026-63051-8)<span style="color:#b39ddb"> · 2026</span>
* Open X-Embodiment: Robotic learning datasets and RT-X models [[Paper]](https://arxiv.org/abs/2310.08864)<span style="color:#b39ddb"> · 2023</span>
* Rt-2: Vision-language-action models transfer web knowledge to robotic control [[Paper]](https://arxiv.org/abs/2307.15818)<span style="color:#b39ddb"> · 2023</span>
* Recent advances in ai for navigation and control of underwater robots<span style="color:#b39ddb"> · 2022</span>
* Machine learning for modeling underwater vehicle dynamics: Overview and insights<span style="color:#b39ddb"> · 2024</span>
* A survey of multi-agent reinforcement learning for cooperative control in multi-AUV systems<span style="color:#b39ddb"> · 2025</span>


## *Towards New Underwater Embodied AI*

### References

* Self-improving autonomous underwater manipulation [[Paper]](https://doi.org/10.1109/icra55743.2025.11128759) [[Code]](https://github.com/cvlab-columbia/aquabot)<span style="color:#b39ddb"> · 2025</span>
* UMI-Underwater: Learning Underwater Manipulation without Underwater Teleoperation [[Paper]](https://arxiv.org/abs/2603.27012) [[Code]](https://github.com/umi-under-water/UMI_underwater)<span style="color:#b39ddb"> · 2026</span>
* UW-Evolve: Failure-Driven Recursive Evolution for Underwater Perception and Control [[Paper]](https://arxiv.org/abs/2612.23990)<span style="color:#b39ddb"> · 2026</span>
* Online discovery of AUV control policies to overcome thruster failures [[Paper]](https://eprints.whiterose.ac.uk/id/eprint/101402/)<span style="color:#b39ddb"> · 2014</span>
* Underwater Embodied Intelligence for Autonomous Robots: A Constraint-Coupled Perspective on Planning, Control, and Deployment [[Paper]](https://arxiv.org/abs/2603.07393)<span style="color:#b39ddb"> · 2026</span>
* Onboard Decision-Making for AUV Autonomy: Review and Research Gaps.<span style="color:#b39ddb"> · 2026</span>
* AI-Enabled Underwater Robotics: Current Status, Challenges, and Future Outlook with an Embodied Intelligence Orientation<span style="color:#b39ddb"> · 2026</span>


## Citation

The complete bibliography is maintained in [`assets/reference.bib`](assets/reference.bib).
