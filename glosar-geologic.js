// ============================================================================
// TECTONO-LAB — GLOSAR GEOLOGIC ORIGINAL BILINGV (RO / EN)
// Definiții originale didactice, bazate pe terminologia științifică standard
// (IUGS / ICS / USGS / IMA). Extensibil pe loturi tematice.
// ============================================================================

window.GEOLOGY_GLOSSARY_CATEGORIES = {
    structural:    { ro: "Geologie Structurală", en: "Structural Geology", color: "#e11d48", icon: "fa-layer-group" },
    tectonics:     { ro: "Tectonică",            en: "Tectonics",          color: "#d97706", icon: "fa-mountain-sun" },
    stratigraphy:  { ro: "Stratigrafie",         en: "Stratigraphy",       color: "#0284c7", icon: "fa-bars-staggered" },
    petrology:     { ro: "Petrologie",           en: "Petrology",          color: "#7c3aed", icon: "fa-gem" },
    mineralogy:    { ro: "Mineralogie",          en: "Mineralogy",         color: "#059669", icon: "fa-cubes" },
    sedimentology: { ro: "Sedimentologie",       en: "Sedimentology",      color: "#ca8a04", icon: "fa-water" },
    mapping:       { ro: "Cartografie",          en: "Mapping",            color: "#0891b2", icon: "fa-compass" },
    volcanology:   { ro: "Vulcanologie",         en: "Volcanology",        color: "#ea580c", icon: "fa-volcano" },
    seismology:    { ro: "Seismologie",          en: "Seismology",         color: "#dc2626", icon: "fa-wave-square" }
};

window.GEOLOGY_GLOSSARY = [
    // ==================== 1. GEOLOGIE STRUCTURALĂ & FALII ====================
    {
        id: "anticline",
        termRo: "Anticlinal",
        termEn: "Anticline",
        cat: "structural",
        defRo: "Cută convexă în sus (în formă de boltă), în al cărei miez (ax) aflorează stratele cele mai vechi, iar pe flancuri stratele mai tinere, înclinând divergent față de planul axial.",
        defEn: "An upward-convex (arch-like) fold containing the oldest stratigraphic beds in its core, with limbs dipping away from the axial plane.",
        refs: ["syncline", "axial_plane", "fold_hinge", "overturned_fold"],
        appLink: { type: "simulation", labelRo: "Modelează în Simulator Tectonic", labelEn: "Model in Tectonic Simulator" }
    },
    {
        id: "syncline",
        termRo: "Sinclinal",
        termEn: "Syncline",
        cat: "structural",
        defRo: "Cută concavă în sus (în formă de covată), în al cărei miez se găsesc stratele cele mai tinere, cu flancurile înclinând convergent spre planul axial.",
        defEn: "An upward-concave (trough-like) fold containing the youngest stratigraphic beds in its core, with limbs dipping toward the axial plane.",
        refs: ["anticline", "axial_plane", "fold_hinge"],
        appLink: { type: "simulation", labelRo: "Modelează în Simulator Tectonic", labelEn: "Model in Tectonic Simulator" }
    },
    {
        id: "normal_fault",
        termRo: "Falie normală",
        termEn: "Normal fault",
        cat: "structural",
        defRo: "Falie de distensiune (extensie crustală, σ₁ vertical) în care compartimentul de acoperiș (hanging wall) coboară în raport cu compartimentul de culcuș (footwall). De regulă are înclinare mare (55°–70°).",
        defEn: "An extensional dip-slip fault (vertical σ₁) in which the hanging wall moves downward relative to the footwall. Typically steeply dipping (55°–70°).",
        formula: "θ ≈ 45° + φ/2 (≈ 60°)",
        refs: ["reverse_fault", "horst", "graben", "listric_fault"],
        appLink: { type: "simulation", labelRo: "Simulează falie normală", labelEn: "Simulate Normal Fault" }
    },
    {
        id: "reverse_fault",
        termRo: "Falie inversă",
        termEn: "Reverse fault",
        cat: "structural",
        defRo: "Falie de compresiune (scurtare crustală, σ₁ orizontal) în care compartimentul de acoperiș (hanging wall) urcă peste compartimentul de culcuș (footwall), producând repetarea stratelor pe verticală.",
        defEn: "A compressional dip-slip fault (horizontal σ₁) in which the hanging wall moves upward over the footwall, causing vertical repetition of strata.",
        formula: "θ ≈ 45° − φ/2 (≈ 30°)",
        refs: ["normal_fault", "thrust_fault", "backthrust", "mohr_coulomb"],
        appLink: { type: "sandbox", labelRo: "Testează în Sandbox 2D", labelEn: "Test in 2D Sandbox" }
    },
    {
        id: "thrust_fault",
        termRo: "Șariaj / Falie de încălecare",
        termEn: "Thrust fault / Overthrust",
        cat: "structural",
        defRo: "Falie inversă cu înclinare mică (< 30°–45°) și deplasare orizontală mare (kilometri până la zeci de kilometri), prin care o unitate tectonică (alohton / pânză de șariaj) încalecă peste o unitate inferioară (autohton).",
        defEn: "A low-angle reverse fault (< 30°–45° dip) with large horizontal displacement (kilometers to tens of kilometers), emplacing an allochthonous thrust sheet (nappe) over an autochthonous footwall.",
        refs: ["reverse_fault", "decollement", "tectonic_window", "klippe", "duplex"],
        appLink: { type: "sandbox", labelRo: "Vezi șariaj în Sandbox 2D", labelEn: "View Thrusting in 2D Sandbox" }
    },
    {
        id: "strike_slip_fault",
        termRo: "Falie de decroșare",
        termEn: "Strike-slip fault",
        cat: "structural",
        defRo: "Falie subverticală în lungul căreia deplasarea relativă a blocurilor este preponderent orizontală, paralelă cu direcția (strike-ul) planului de falie. Poate fi dextră (dreaptă) sau senestră (stângă).",
        defEn: "A steep to vertical fault along which relative block displacement is predominantly horizontal and parallel to fault strike. Classified as right-lateral (dextral) or left-lateral (sinistral).",
        refs: ["normal_fault", "reverse_fault", "slickenside"]
    },
    {
        id: "listric_fault",
        termRo: "Falie listrică",
        termEn: "Listric fault",
        cat: "structural",
        defRo: "Falie normală cu suprafață curbată (concavă în sus), abruptă aproape de suprafață și din ce în ce mai puțin înclinată în adâncime, unde se racordează asimptotic la un nivel de dezlipire ductil (argilă sau sare).",
        defEn: "A curved, upward-concave normal fault that dips steeply near the surface and flattens progressively with depth into a horizontal ductile detachment (clay or salt).",
        refs: ["normal_fault", "rollover_anticline", "decollement"],
        appLink: { type: "sandbox", id: "listric_rollover", labelRo: "Rulează preset Falie Listrică", labelEn: "Run Listric Fault Preset" }
    },
    {
        id: "fault_bend_fold",
        termRo: "Cută de tip Fault-Bend (Cută de rampă–palier)",
        termEn: "Fault-Bend Fold",
        cat: "structural",
        cats: ["structural", "tectonics"],
        defRo: "Cută anticlinală cu flancuri plane și șarniere angulare (modelul Suppe) formată prin deplasarea compartimentului acoperiș (hanging wall) peste o geometrie de falie inversă în trepte de tip palier–rampă–palier, cu conservarea lungimii și grosimii stratelor.",
        defEn: "A kink-band anticlinal fold (Suppe model) formed as a hanging-wall rock sheet rides up and over a stepped flat–ramp–flat thrust geometry while conserving bed length and stratigraphic thickness.",
        refs: ["anticline", "thrust_fault", "duplex", "decollement"],
        appLink: { type: "sandbox", id: "fault_bend", labelRo: "Rulează preset Fault-Bend Fold", labelEn: "Run Fault-Bend Fold Preset" }
    },
    {
        id: "backthrust",
        termRo: "Retroșariaj (Backthrust)",
        termEn: "Backthrust",
        cat: "structural",
        defRo: "Falie inversă antithetică formată într-o pană de acreție sau zonă de compresiune, cu sens de transport opus direcției principale de propagare a șariajelor (către hinterland). Împreună cu un șariaj principal delimitează o structură pop-up.",
        defEn: "An antithetic thrust fault dipping opposite to the main thrust vergence (verging toward the hinterland). Paired with a forethrust, it bounds a structural pop-up.",
        refs: ["thrust_fault", "reverse_fault", "duplex"],
        appLink: { type: "sandbox", labelRo: "Observă retroșariaj în Sandbox", labelEn: "Observe Backthrust in Sandbox" }
    },
    {
        id: "axial_plane",
        termRo: "Plan axial (Suprafață axială)",
        termEn: "Axial plane (Axial surface)",
        cat: "structural",
        defRo: "Suprafața geometrică ce unește liniile de șarnieră ale tuturor stratelor succesive dintr-o cută. Înclinarea planului axial definește gradul de simetrie sau deversare al cutei.",
        defEn: "The geometric surface connecting the hinge lines of all successive folded layers within a fold. Its dip defines fold symmetry or overturning.",
        refs: ["anticline", "syncline", "fold_hinge", "overturned_fold"]
    },
    {
        id: "fold_hinge",
        termRo: "Șarnieră (Linie de șarnieră)",
        termEn: "Fold hinge (Hinge line)",
        cat: "structural",
        defRo: "Zona sau linia de curbură maximă a unui strat cutat, care separă cele două flancuri ale unui anticlinal sau sinclinal.",
        defEn: "The zone or line of maximum curvature along a folded surface, separating the two limbs of an anticline or syncline.",
        refs: ["anticline", "syncline", "axial_plane"]
    },
    {
        id: "overturned_fold",
        termRo: "Cută deversată",
        termEn: "Overturned fold",
        cat: "structural",
        defRo: "Cută asimetrică al cărei plan axial este înclinat suficient de mult încât unul dintre flancuri depășește verticala și ajunge în poziție răsturnată (strate mai vechi peste strate mai tinere).",
        defEn: "An asymmetric fold with an inclined axial plane in which one limb has been rotated past vertical, resulting in inverted stratigraphy (older beds over younger).",
        refs: ["anticline", "recumbent_fold", "isoclinal_fold"]
    },
    {
        id: "recumbent_fold",
        termRo: "Cută culcată",
        termEn: "Recumbent fold",
        cat: "structural",
        defRo: "Cută extrem de deversată al cărei plan axial este aproape orizontal (< 10°), frecvent asociată cu zonele interne ale orogenelor și cu pânzele de șariaj.",
        defEn: "An overturned fold whose axial plane is nearly horizontal (< 10° dip), typical of internal orogenic zones and nappe tectonics.",
        refs: ["overturned_fold", "thrust_fault", "isoclinal_fold"]
    },
    {
        id: "isoclinal_fold",
        termRo: "Cută izoclinală",
        termEn: "Isoclinal fold",
        cat: "structural",
        defRo: "Cută foarte strânsă ale cărei două flancuri sunt practic paralele între ele și cu planul axial (unghi inter-flanc apropiat de 0°), formată în regim de scurtare intensă.",
        defEn: "A very tight fold whose two limbs are essentially parallel to each other and to the axial plane (interlimb angle near 0°), produced by intense shortening.",
        refs: ["overturned_fold", "recumbent_fold", "axial_plane"]
    },
    {
        id: "duplex",
        termRo: "Duplex tectonic",
        termEn: "Tectonic duplex",
        cat: "structural",
        defRo: "Sistem imbricat de solzi tectonici (horses) delimitați la bază de un șariaj de podea (floor thrust) și la partea superioară de un șariaj de acoperiș (roof thrust), care acomodează scurtări mari în centuri de cute și șariaje.",
        defEn: "An imbricate stack of fault-bounded rock slices (horses) bounded below by a floor thrust and above by a roof thrust, accommodating major shortening in fold-and-thrust belts.",
        refs: ["thrust_fault", "decollement", "backthrust", "fault_bend_fold"],
        appLink: { type: "sandbox", id: "duplex", labelRo: "Vezi Duplex în Forward 2D", labelEn: "View Duplex in Forward 2D" }
    },
    {
        id: "horst",
        termRo: "Horst",
        termEn: "Horst",
        cat: "structural",
        defRo: "Bloc crustal ridicat și delimitat pe ambele laturi de falii normale cu înclinări divergente, format în regim tectonic de distensiune (extensie).",
        defEn: "An uplifted crustal block bounded on both sides by outward-dipping normal faults, formed in an extensional tectonic regime.",
        refs: ["graben", "normal_fault", "rift"],
        appLink: { type: "simulation", id: "horst", labelRo: "Simulează Horst în Simulator 3D", labelEn: "Simulate Horst in 3D Simulator" }
    },
    {
        id: "graben",
        termRo: "Graben",
        termEn: "Graben",
        cat: "structural",
        defRo: "Bloc crustal coborât și alungit, mărginit pe ambele flancuri de falii normale care înclină spre interior. Reprezintă structura elementară a zonelor de rift continental.",
        defEn: "An elongated down-dropped crustal block bounded on both sides by inward-dipping normal faults; a fundamental structure of continental rift zones.",
        refs: ["horst", "half_graben", "normal_fault", "rift"],
        appLink: { type: "simulation", id: "graben", labelRo: "Simulează Graben în Simulator 3D", labelEn: "Simulate Graben in 3D Simulator" }
    },
    {
        id: "half_graben",
        termRo: "Semi-graben",
        termEn: "Half-graben",
        cat: "structural",
        defRo: "Bazin de distensiune asimetric, delimitat pe o singură latură de o falie normală majoră (adesea listrică), spre care se îngroașă depozitele sin-tectonice în formă de pană.",
        defEn: "An asymmetric extensional basin bounded on only one side by a major (often listric) normal fault, toward which syn-rift strata thicken in a wedge shape.",
        refs: ["graben", "listric_fault", "rollover_anticline"]
    },
    {
        id: "rollover_anticline",
        termRo: "Anticlinal de rollover",
        termEn: "Rollover anticline",
        cat: "structural",
        defRo: "Cută anticlinală largă formată în compartimentul coborât (hanging wall) al unei falii normale listrice, ca urmare a adaptării geometrice a stratelor peste curbură fără a lăsa goluri.",
        defEn: "A broad anticlinal fold developed in the hanging wall of a listric normal fault as strata bend downward to maintain geometric continuity along the curved fault.",
        refs: ["listric_fault", "half_graben", "normal_fault"],
        appLink: { type: "sandbox", id: "listric_rollover", labelRo: "Vezi Rollover în Forward 2D", labelEn: "View Rollover in Forward 2D" }
    },
    {
        id: "decollement",
        termRo: "Nivel de dezlipire (Décollement)",
        termEn: "Décollement (Detachment)",
        cat: "structural",
        defRo: "Suprafață suborizontală de alunecare (de regulă localizată în strate ductile cu frecare scăzută, precum sare gemă, ghips sau argile suprapresate) deasupra căreia cuvertura sedimentară se cutează și se șariază independent de fundament.",
        defEn: "A subhorizontal detachment surface—typically within weak ductile strata such as rock salt, gypsum, or overpressured shales—above which cover rocks fold and thrust independently of the basement.",
        refs: ["thrust_fault", "diapirism", "evaporites"],
        appLink: { type: "event", id: "badenian_salt", labelRo: "Vezi Evaporitele din Badenian", labelEn: "View Badenian Evaporites" }
    },
    {
        id: "diapirism",
        termRo: "Diapirism",
        termEn: "Diapirism",
        cat: "structural",
        defRo: "Proces de ascensiune ductilă a unor mase de roci cu densitate și viscozitate reduse (cel mai frecvent sare gemă sau argile plastice, dar și magme) care străpung sau boltesc stratele de acoperiș mai dense.",
        defEn: "The buoyant upward intrusion of low-density, mobile rocks (most commonly rock salt or overpressured shale, or magma) piercing or doming denser overlying strata.",
        refs: ["decollement", "evaporites", "halite"],
        appLink: { type: "sandbox", labelRo: "Simulează Diapire de Sare", labelEn: "Simulate Salt Diapirs" }
    },
    {
        id: "tectonic_window",
        termRo: "Fereastră tectonică",
        termEn: "Tectonic window (Fenster)",
        cat: "structural",
        defRo: "Zonă de aflorare a unității inferioare (autohton) înconjurată complet de rocile unei pânze de șariaj (alohton), pusă în evidență prin eroziunea locală a pânzei de deasupra.",
        defEn: "An erosional exposure of underlying autochthonous rocks completely surrounded by the overriding rocks of a thrust nappe (allochthon).",
        refs: ["klippe", "thrust_fault"],
        appLink: { type: "sim3d", id: "reverse", labelRo: "Deschide în Simulatorul 3D", labelEn: "Open in 3D Simulator" }
    },
    {
        id: "klippe",
        termRo: "Klippe (Petec de acoperire)",
        termEn: "Klippe",
        cat: "structural",
        defRo: "Rest izolat al unei pânze de șariaj (alohton), separat de corpul principal al pânzei prin eroziune și înconjurat complet de rocile unității inferioare (autohton).",
        defEn: "An isolated erosional remnant of a thrust sheet (allochthon) completely surrounded by older or younger underlying autochthonous rocks.",
        refs: ["tectonic_window", "thrust_fault"]
    },
    {
        id: "cleavage_struct",
        termRo: "Clivaj (Șistozitate de fractură / ardeziană)",
        termEn: "Cleavage (Structural)",
        cat: "structural",
        defRo: "Familie de plane paralele, fin spațiate, dezvoltate secundar în roci supuse compresiunii tectonice, perpendicular pe direcția de scurtare maximă (adesea paralel cu planul axial al cutelor).",
        defEn: "Closely spaced, secondary parallel planes of weakness formed in rocks under tectonic compression, typically oriented perpendicular to maximum shortening (often parallel to fold axial planes).",
        refs: ["foliation", "axial_plane", "schist"]
    },
    {
        id: "foliation",
        termRo: "Foliație",
        termEn: "Foliation",
        cat: "structural",
        defRo: "Textură planară penetrativă specifică rocilor metamorfice (șisturi, gnaise), rezultată din orientarea preferențială a mineralelor lamelare (mice, clorit) sau segregarea în benzi compoziționale sub presiune orientată.",
        defEn: "A pervasive planar fabric in metamorphic rocks (schists, gneisses) formed by preferred alignment of platy minerals (micas, chlorite) or compositional banding under differential stress.",
        refs: ["cleavage_struct", "gneiss", "schist", "mylonite"]
    },
    {
        id: "boudinage",
        termRo: "Budinaj (Boudinage)",
        termEn: "Boudinage",
        cat: "structural",
        defRo: "Structură de întindere prin care un strat competent (rigid) intercalat între strate ductile se fragmentează în segmente alungite (budine), iar materialul ductil curge în spațiile dintre ele.",
        defEn: "An extensional structure in which a competent (stiff) layer embedded in ductile host rock stretches and necks or fractures into sausage-shaped segments (boudins).",
        refs: ["foliation", "decollement"]
    },
    {
        id: "mylonite",
        termRo: "Milonit",
        termEn: "Mylonite",
        cat: "structural",
        defRo: "Rocă de falie coezivă, fin granulată și intens foliată, formată prin deformare plastică (ductilă) și recristalizare dinamică în zone de forfecare din crusta medie și inferioară.",
        defEn: "A cohesive, fine-grained, strongly foliated fault rock formed by ductile shear deformation and dynamic recrystallization in mid- to deep-crustal shear zones.",
        refs: ["fault_breccia", "foliation", "slickenside"]
    },
    {
        id: "fault_breccia",
        termRo: "Breccie tectonică (de falie)",
        termEn: "Fault breccia",
        cat: "structural",
        defRo: "Rocă cataclastică formată prin sfărâmare casantă în lungul unei falii din crusta superioară, alcătuită din fragmente angulare prinse într-o matrice fină (făină de falie / gouge).",
        defEn: "A brittle fault rock formed in the upper crust by mechanical fragmentation along a fault zone, consisting of angular rock clasts in a fine-grained matrix.",
        refs: ["mylonite", "slickenside", "normal_fault"]
    },
    {
        id: "slickenside",
        termRo: "Oglindă de fricțiune (Slickenside)",
        termEn: "Slickenside",
        cat: "structural",
        defRo: "Suprafață de falie lustruită și striată mecanic de mișcarea blocurilor adiacente; striurile și treptele de cristalizare (slickenlines) indică direcția și sensul ultimei alunecări.",
        defEn: "A polished and striated fault surface produced by frictional slip between fault blocks; lineations and mineral steps (slickenlines) record the slip direction and sense.",
        refs: ["fault_breccia", "strike_slip_fault", "normal_fault"]
    },
    {
        id: "mohr_coulomb",
        termRo: "Criteriul Mohr–Coulomb",
        termEn: "Mohr–Coulomb failure criterion",
        cat: "structural",
        defRo: "Lege mecanică fundamentală ce descrie ruperea casantă a rocilor în funcție de tensiunea normală (σₙ), coeziunea (C) și unghiul de frecare internă (φ); explică unghiurile tipice ale faliilor normale (~60°) și inverse (~30°).",
        defEn: "Fundamental mechanical law describing brittle rock failure as a function of normal stress (σₙ), cohesion (C), and internal friction angle (φ); explains typical normal (~60°) and reverse (~30°) fault dips.",
        formula: "τ = C + σₙ · tan(φ)",
        refs: ["normal_fault", "reverse_fault"],
        appLink: { type: "sandbox", labelRo: "Testează frecarea φ în Sandbox", labelEn: "Test Friction φ in Sandbox" }
    },

    // ==================== 2. TECTONICĂ & OROGENEZĂ ====================
    {
        id: "plate_tectonics",
        termRo: "Tectonica plăcilor",
        termEn: "Plate tectonics",
        cat: "tectonics",
        defRo: "Teoria globală unificatoare a geologiei, conform căreia litosfera terestră este fragmentată în plăci rigide ce se deplasează peste astenosfera ductilă, generând rifturi, subducții, orogeneze, vulcanism și seisme.",
        defEn: "The unifying theory of Earth sciences describing how the rigid lithosphere is divided into moving plates over the ductile asthenosphere, driving rifting, subduction, mountain building, volcanism, and earthquakes.",
        refs: ["subduction", "rift", "mid_ocean_ridge", "wilson_cycle"]
    },
    {
        id: "subduction",
        termRo: "Subducție",
        termEn: "Subduction",
        cat: "tectonics",
        defRo: "Proces convergent prin care o placă litosferică oceanică, mai rece și mai densă, se scufundă în manta sub o altă placă (oceanică sau continentală), formând fose oceanice, arcuri vulcanice și seisme profunde (planul Wadati–Benioff).",
        defEn: "A convergent plate boundary process in which dense oceanic lithosphere sinks into the mantle beneath an overriding plate, generating oceanic trenches, volcanic arcs, and deep earthquakes (Wadati–Benioff zone).",
        refs: ["plate_tectonics", "obduction", "volcanic_arc", "continental_collision"]
    },
    {
        id: "obduction",
        termRo: "Obducție",
        termEn: "Obduction",
        cat: "tectonics",
        defRo: "Încălecarea (șarierea) unor fragmente de litosferă oceanică (ofiolite) peste marginea unei plăci continentale în timpul închiderii unui bazin oceanic.",
        defEn: "The overthrusting of slices of oceanic lithosphere (ophiolites) onto continental crust during the closure of an ocean basin.",
        refs: ["subduction", "thrust_fault", "continental_collision"]
    },
    {
        id: "rift",
        termRo: "Rift / Rifting",
        termEn: "Rift / Rifting",
        cat: "tectonics",
        defRo: "Zonă liniară de extensie și subțiere a litosferei continentale sau oceanice, caracterizată prin grabene, falii normale, flux termic ridicat și vulcanism bazaltic; poate evolua spre deschiderea unui nou ocean.",
        defEn: "A linear zone of lithospheric extension and thinning marked by grabens, normal faulting, high heat flow, and basaltic volcanism; continental rifting can progress to ocean opening.",
        refs: ["graben", "mid_ocean_ridge", "wilson_cycle"]
    },
    {
        id: "mid_ocean_ridge",
        termRo: "Dorsală medio-oceanică",
        termEn: "Mid-ocean ridge",
        cat: "tectonics",
        defRo: "Lanț muntos submarin de la limitele divergente ale plăcilor, unde ascensiunea mantalei și magmatismul bazaltic generează continuu crustă oceanică nouă (expansiunea fundului oceanic).",
        defEn: "An underwater mountain chain at divergent plate boundaries where mantle upwelling and basaltic magmatism continuously create new oceanic crust (seafloor spreading).",
        refs: ["rift", "plate_tectonics", "basalt"]
    },
    {
        id: "continental_collision",
        termRo: "Coliziune continentală",
        termEn: "Continental collision",
        cat: "tectonics",
        defRo: "Ciocnirea a două plăci continentale după consumarea completă prin subducție a oceanului dintre ele; generează îngroșare crustală masivă, pânze de șariaj și lanțuri muntoase majore (Alpi, Carpați, Himalaya).",
        defEn: "The convergence of two continental plates following complete subduction of the intervening ocean, producing major crustal thickening, thrust nappes, and mountain belts (Alps, Carpathians, Himalayas).",
        refs: ["orogeny", "subduction", "foreland_basin"]
    },
    {
        id: "orogeny",
        termRo: "Orogeneză",
        termEn: "Orogeny",
        cat: "tectonics",
        defRo: "Ansamblul proceselor tectonice (cutare, șariere, metamorfism, magmatism și înălțare izostatică) prin care se formează un lanț muntos la limitele convergente ale plăcilor (ex. Orogeneza Alpină, Hercinică, Caledoniană).",
        defEn: "The suite of tectonic processes (folding, thrusting, metamorphism, magmatism, and uplift) that builds mountain belts at convergent plate margins (e.g., Alpine, Hercynian, Caledonian orogenies).",
        refs: ["continental_collision", "tectogenetic_phase", "wilson_cycle"],
        appLink: { type: "cycle", id: "alpin", labelRo: "Vezi Ciclul Alpin în Atlas", labelEn: "View Alpine Cycle in Atlas" }
    },
    {
        id: "tectogenetic_phase",
        termRo: "Fază tectogenetică",
        termEn: "Tectogenetic phase",
        cat: "tectonics",
        defRo: "Episod de deformare compresivă intensă (paroxism regional) într-un orogen, materializat prin discordanțe unghiulare, șariaje și exondări (ex. fazele austrică, laramică, stirică, moldavică, valahă în Carpați).",
        defEn: "An episode of intense regional compressive deformation (paroxysm) within an orogen, recorded by angular unconformities, thrusting, and uplift (e.g., Austrian, Laramide, Styrian, Moldavian, Wallachian phases).",
        refs: ["orogeny", "angular_unconformity", "thrust_fault"],
        appLink: { type: "phase", id: "valaha", labelRo: "Vezi Faza Valahă în Atlas", labelEn: "View Wallachian Phase in Atlas" }
    },
    {
        id: "craton",
        termRo: "Craton (Scut & Platformă)",
        termEn: "Craton (Shield & Platform)",
        cat: "tectonics",
        defRo: "Nucleu vechi și stabil al litosferei continentale (de vârstă precambriană), consolidat tectonic. Acolo unde fundamentul cristalin aflorează se numește scut, iar unde este acoperit de sedimente nedeformate se numește platformă.",
        defEn: "An ancient, tectonically stable core of continental lithosphere (typically Precambrian). Exposed crystalline basement forms a shield; sediment-covered basement forms a platform.",
        refs: ["orogeny", "foreland_basin", "plate_tectonics"]
    },
    {
        id: "foreland_basin",
        termRo: "Avanfosă (Bazin de foreland)",
        termEn: "Foreland basin",
        cat: "tectonics",
        defRo: "Bazin sedimentar alungit format la exteriorul unui orogen prin flexura litosferei sub greutatea pânzelor de șariaj; se umple cu depozite groase de fliș și molasă (ex. Avanfosa Carpatică).",
        defEn: "An elongated sedimentary basin formed adjacent to a mountain belt by flexural subsidence of the lithosphere under thrust-sheet loading, filled by thick flysch and molasse (e.g., Carpathian Foredeep).",
        refs: ["orogeny", "molasse", "flysch", "subsidence"]
    },
    {
        id: "volcanic_arc",
        termRo: "Arc vulcanic (Insular / Continental)",
        termEn: "Volcanic arc (Island / Continental)",
        cat: "tectonics",
        defRo: "Lanț curbat de vulcani dezvoltat paralel cu o fosă de subducție, generat prin topirea parțială hidratată a penei de manta deasupra plăcii subduse (magmatism calco-alcalin, predominant andezitic).",
        defEn: "A curved chain of volcanoes parallel to a subduction trench, fed by flux melting of the mantle wedge above the subducting slab (calc-alkaline, typically andesitic magmatism).",
        refs: ["subduction", "andesite", "plate_tectonics"]
    },
    {
        id: "wilson_cycle",
        termRo: "Ciclul Wilson",
        termEn: "Wilson cycle",
        cat: "tectonics",
        defRo: "Modelul ciclic al deschiderii și închiderii bazinelor oceanice: rifting continental → ocean tânăr → ocean matur → inițierea subducției → închiderea oceanului → coliziune continentală și sutură orogenică.",
        defEn: "The cyclic model of ocean-basin opening and closing: continental rifting → young ocean → mature ocean → subduction initiation → ocean closure → continental collision and suture.",
        refs: ["plate_tectonics", "rift", "subduction", "continental_collision"]
    },
    {
        id: "isostasy",
        termRo: "Izostazie",
        termEn: "Isostasy",
        cat: "tectonics",
        defRo: "Starea de echilibru gravitațional dintre litosfera mai ușoară și astenosfera mai densă pe care aceasta „plutește”; explică de ce lanțurile muntoase au rădăcini crustale adânci și se ridică atunci când sunt erodate.",
        defEn: "Gravitational equilibrium between the buoyant lithosphere and the denser underlying asthenosphere; explains deep crustal roots beneath mountain belts and post-erosional or post-glacial rebound.",
        refs: ["lithosphere_asthenosphere", "orogeny", "subsidence"]
    },
    {
        id: "lithosphere_asthenosphere",
        termRo: "Litosferă & Astenosferă",
        termEn: "Lithosphere & Asthenosphere",
        cat: "tectonics",
        defRo: "Litosfera este învelișul extern rigid (crusta + partea superioară a mantalei, ~70–200 km) care formează plăcile tectonice. Astenosfera este zona subiacentă mai caldă și ductilă din mantaua superioară ce permite mișcarea plăcilor.",
        defEn: "The lithosphere is Earth's rigid outer shell (crust + uppermost mantle, ~70–200 km) forming tectonic plates. The asthenosphere is the hotter, ductile upper-mantle layer beneath it enabling plate motion.",
        refs: ["plate_tectonics", "isostasy"]
    },

    // ==================== 3. STRATIGRAFIE & CRONOLOGIE ====================
    {
        id: "superposition",
        termRo: "Principiul superpoziției",
        termEn: "Principle of superposition",
        cat: "stratigraphy",
        defRo: "Principiu fundamental al stratigrafiei (Steno, 1669): într-o succesiune de strate sedimentare nedeformate (nerăsturnate tectonic), orice strat este mai vechi decât stratul de deasupra și mai tânăr decât cel de dedesubt.",
        defEn: "Fundamental stratigraphic principle (Steno, 1669): in an undeformed (non-inverted) sedimentary sequence, each bed is older than the one above it and younger than the one below it.",
        refs: ["chronostratigraphy", "angular_unconformity", "overturned_fold"]
    },
    {
        id: "angular_unconformity",
        termRo: "Discordanță unghiulară",
        termEn: "Angular unconformity",
        cat: "stratigraphy",
        defRo: "Suprafață de eroziune și lacună stratigrafică (hiatus) ce separă strate inferioare cutate sau basculate de strate superioare depuse ulterior sub un unghi diferit; este martorul direct al unei faze tectogenetice.",
        defEn: "An erosional surface and time gap (hiatus) separating tilted or folded older strata below from younger strata deposited at a different angle above; direct evidence of a tectonic deformation phase.",
        refs: ["disconformity", "nonconformity", "hiatus", "tectogenetic_phase"],
        appLink: { type: "simulation", labelRo: "Creează discordanță în Simulator", labelEn: "Build Unconformity in Simulator" }
    },
    {
        id: "disconformity",
        termRo: "Disconformitate (Discordanță paralelă)",
        termEn: "Disconformity",
        cat: "stratigraphy",
        defRo: "Suprafață de eroziune sau de non-depunere între două pachete de strate sedimentare paralele între ele, marcând o întrerupere semnificativă a sedimentării (hiatus) fără cutare.",
        defEn: "An erosional or non-depositional surface between two parallel sedimentary packages, representing a significant stratigraphic time gap (hiatus) without folding.",
        refs: ["angular_unconformity", "nonconformity", "hiatus"]
    },
    {
        id: "nonconformity",
        termRo: "Nonconformitate",
        termEn: "Nonconformity",
        cat: "stratigraphy",
        defRo: "Contact stratigrafic discordant în care strate sedimentare mai tinere se aștern direct peste un fundament erodat format din roci magmatice plutonice (granite) sau roci metamorfice (șisturi cristaline).",
        defEn: "A stratigraphic unconformity where younger sedimentary strata rest directly upon an eroded basement of plutonic igneous or metamorphic rocks.",
        refs: ["angular_unconformity", "disconformity", "craton"]
    },
    {
        id: "hiatus",
        termRo: "Hiatus (Lacună stratigrafică)",
        termEn: "Hiatus (Stratigraphic gap)",
        cat: "stratigraphy",
        defRo: "Interval de timp geologic care nu este reprezentat prin depozite într-o secțiune stratigrafică, fie din cauza absenței sedimentării, fie din cauza eroziunii ulterioare.",
        defEn: "An interval of geologic time missing from a stratigraphic section due to either non-deposition or subsequent erosion.",
        refs: ["angular_unconformity", "disconformity", "regression"]
    },
    {
        id: "facies",
        termRo: "Facies",
        termEn: "Facies",
        cat: "stratigraphy",
        defRo: "Totalitatea caracterelor litologice (litofacies) și paleontologice (biofacies) ale unei roci sedimentare, care reflectă condițiile specifice ale mediului de depunere (ex. facies recifal, lagunar, fluvio-deltaic, abisal).",
        defEn: "The sum of lithological (lithofacies) and paleontological (biofacies) characteristics of a rock unit that reflect its specific depositional environment (e.g., reef, lagoonal, fluvial, abyssal).",
        refs: ["transgression", "regression", "lithostratigraphy"]
    },
    {
        id: "index_fossil",
        termRo: "Fosilă index (Fosilă caracteristică)",
        termEn: "Index fossil (Guide fossil)",
        cat: "stratigraphy",
        defRo: "Taxon fosil cu evoluție rapidă (durată stratigrafică scurtă), răspândire geografică largă și abundență ridicată, folosit pentru datarea și corelarea precisă a stratelor (ex. amoniți, graptoliți, conodonți, foraminifere planctonice).",
        defEn: "A fossil taxon with rapid evolutionary turnover (short vertical range), wide geographic distribution, and abundance, used for precise stratigraphic dating and correlation (e.g., ammonites, graptolites, conodonts).",
        refs: ["biozone", "gssp", "chronostratigraphy"]
    },
    {
        id: "biozone",
        termRo: "Biozonă",
        termEn: "Biozone",
        cat: "stratigraphy",
        defRo: "Unitatea fundamentală a biostratigrafiei: corp de strate caracterizat prin prezența, intervalul de existență sau asociația unui anumit taxon (sau grup de taxoni) fosil.",
        defEn: "The fundamental unit of biostratigraphy: a body of strata defined by the occurrence, stratigraphic range, or assemblage of specific fossil taxa.",
        refs: ["index_fossil", "chronostratigraphy"]
    },
    {
        id: "gssp",
        termRo: "GSSP (Golden Spike / Stratotip de limită)",
        termEn: "GSSP (Global Boundary Stratotype Section and Point)",
        cat: "stratigraphy",
        defRo: "Secțiune geologică de referință aprobată oficial de ICS/IUGS care definește exact baza unui etaj al Scării Cronostratigrafice Internaționale printr-un marker primar global (fosilă, anomalie chimică sau inversiune magnetică).",
        defEn: "An internationally agreed reference rock section approved by ICS/IUGS that defines the exact lower boundary of a chronostratigraphic stage via a primary global marker.",
        refs: ["chronostratigraphy", "index_fossil"],
        appLink: { type: "ics", id: "Danian", labelRo: "Explorează Scara ICS", labelEn: "Explore ICS Chart" }
    },
    {
        id: "transgression",
        termRo: "Transgresiune marină",
        termEn: "Marine transgression",
        cat: "stratigraphy",
        defRo: "Înaintarea țărmului marin peste uscat ca urmare a creșterii nivelului eustatic al oceanului sau a subsidenței tectonice; produce o succesiune verticală cu depozite tot mai adânci spre partea superioară (fining-upward).",
        defEn: "Landward migration of the shoreline caused by sea-level rise or tectonic subsidence, producing a vertical succession of progressively deeper-water facies upward.",
        refs: ["regression", "onlap", "facies"]
    },
    {
        id: "regression",
        termRo: "Regresiune marină",
        termEn: "Marine regression",
        cat: "stratigraphy",
        defRo: "Retragerea țărmului marin spre larg din cauza scăderii nivelului mării, ridicării tectonice sau aportului sedimentar excedentar (progradare); generează succesiuni din ce în ce mai puțin adânci spre partea superioară.",
        defEn: "Seaward migration of the shoreline driven by sea-level fall, tectonic uplift, or high sediment supply (progradation), producing shallowing-upward successions.",
        refs: ["transgression", "hiatus", "facies"]
    },
    {
        id: "onlap",
        termRo: "Onlap (Încălecare sedimentară)",
        termEn: "Onlap",
        cat: "stratigraphy",
        defRo: "Terminație stratigrafică în care strate sedimentare inițial orizontale se sprijină și se efilează succesiv pe o suprafață bazală înclinată, pe măsură ce nivelul apei crește (transgresiune).",
        defEn: "A stratigraphic termination in which initially horizontal strata terminate progressively against a more steeply inclined basal surface during sea-level rise.",
        refs: ["transgression", "pinch_out", "angular_unconformity"]
    },
    {
        id: "chronostratigraphy",
        termRo: "Cronostratigrafie & Geocronologie",
        termEn: "Chronostratigraphy & Geochronology",
        cat: "stratigraphy",
        defRo: "Cronostratigrafia clasifică volumele de roci formate într-un interval de timp (Eonotem, Eratem, Sistem, Serie, Etaj), iar geocronologia reprezintă unitățile de timp corespunzătoare (Eon, Eră, Perioadă, Epocă, Vârstă).",
        defEn: "Chronostratigraphy classifies rock bodies formed during specific time intervals (Eonothem, Erathem, System, Series, Stage), whereas geochronology defines the corresponding time units (Eon, Era, Period, Epoch, Age).",
        refs: ["lithostratigraphy", "gssp", "radiometric_dating"],
        appLink: { type: "ics", id: "Jurassic", labelRo: "Deschide Scara Cronostratigrafică", labelEn: "Open Chronostratigraphic Chart" }
    },
    {
        id: "lithostratigraphy",
        termRo: "Litostratigrafie",
        termEn: "Lithostratigraphy",
        cat: "stratigraphy",
        defRo: "Ramură a stratigrafiei care organizează succesiunile de roci exclusiv pe baza caracterelor litologice observabile în teren, independent de vârstă (Grup, Formațiune, Membru, Strat).",
        defEn: "Branch of stratigraphy organizing rock bodies strictly by observable lithological characteristics, independent of age (Group, Formation, Member, Bed).",
        refs: ["chronostratigraphy", "facies", "strat_column"]
    },
    {
        id: "paratethys",
        termRo: "Paratethys",
        termEn: "Paratethys Sea",
        cat: "stratigraphy",
        defRo: "Vast bazin marin-salmastru epicontinental dezvoltat în Oligocen–Pliocen la nord de lanțul Alpino-Carpatic (din Alpi până la Marea Aral). Izolarea sa periodică explică etajele regionale ale României (Badenian, Sarmațian, Ponțian, Dacian, Romanian).",
        defEn: "A vast Oligocene–Pliocene epicontinental sea stretching north of the Alpine–Carpathian belt from the Alps to the Aral Sea. Periodic isolation gave rise to regional stages (Badenian, Sarmatian, Pontian, Dacian, Romanian).",
        refs: ["sarmatian", "evaporites", "facies"],
        appLink: { type: "event", id: "bsee", labelRo: "Vezi Extincția BSEE (Paratethys)", labelEn: "View BSEE Event (Paratethys)" }
    },
    {
        id: "sarmatian",
        termRo: "Sarmațian",
        termEn: "Sarmatian",
        cat: "stratigraphy",
        cats: ["stratigraphy", "sedimentology"],
        defRo: "Etaj regional al Miocenului din domeniul Paratethys (~12,7 – 11,6 Ma, echivalent părții superioare a Serravallianului până la limita cu Tortonianul), caracterizat prin trecerea de la ape marine normale la ape salmastre după criza BSEE; larg răspândit în Platforma Moldovenească, Avanfosa Carpatică și Bazinul Transilvaniei.",
        defEn: "A regional Miocene stage of the Paratethys realm (~12.7 – 11.6 Ma, corresponding to the upper Serravallian up to the Tortonian boundary), marked by the shift from normal-marine to brackish conditions following the BSEE crisis; widely exposed in the Moldavian Platform, Carpathian Foredeep, and Transylvanian Basin.",
        refs: ["paratethys", "chronostratigraphy", "facies", "evaporites"],
        appLink: { type: "local", id: "sarmatian", labelRo: "Vezi Sarmațian în Scara Stratigrafică", labelEn: "View Sarmatian in Stratigraphic Chart" }
    },
    {
        id: "radiometric_dating",
        termRo: "Datare radiometrică",
        termEn: "Radiometric dating",
        cat: "stratigraphy",
        defRo: "Metodă de determinare a vârstei absolute a rocilor și mineralelor bazată pe dezintegrarea radioactivă cu rată constantă a izotopilor părinte în izotopi fiică (ex. U–Pb pe zircon, ⁴⁰Ar/³⁹Ar, Rb–Sr, ¹⁴C).",
        defEn: "Determination of absolute rock and mineral ages using the constant radioactive decay rate of parent isotopes into daughter products (e.g., U–Pb in zircon, ⁴⁰Ar/³⁹Ar, Rb–Sr, ¹⁴C).",
        formula: "t = (1/λ) · ln(1 + D/P)",
        refs: ["chronostratigraphy", "isotopes"]
    },

    // ==================== 4. PETROLOGIE & ROCI ====================
    {
        id: "magma",
        termRo: "Magmă",
        termEn: "Magma",
        cat: "petrology",
        defRo: "Topitură naturală silicatată (rar carbonatitică) aflată în subteran, formată prin topirea parțială a mantalei sau crustei, alcătuită din fază lichidă, cristale în suspensie și gaze dizolvate (H₂O, CO₂, SO₂).",
        defEn: "Naturally occurring molten silicate (rarely carbonatitic) material beneath Earth's surface, consisting of liquid melt, suspended crystals, and dissolved volatile gases (H₂O, CO₂, SO₂).",
        refs: ["granite", "basalt", "andesite", "rhyolite"]
    },
    {
        id: "granite",
        termRo: "Granit",
        termEn: "Granite",
        cat: "petrology",
        defRo: "Rocă magmatică plutonică (intruzivă) acidă (>66% SiO₂), cu structură faneritică (cristale vizibile cu ochiul liber), formată predominant din cuarț, feldspat alcalin, plagioclaz și mice (biotit/muscovit).",
        defEn: "A coarse-grained (phaneritic) felsic intrusive igneous rock (>66% SiO₂) composed primarily of quartz, alkali feldspar, plagioclase, and micas (biotite/muscovite).",
        refs: ["rhyolite", "magma", "quartz", "feldspar"]
    },
    {
        id: "rhyolite",
        termRo: "Riolit",
        termEn: "Rhyolite",
        cat: "petrology",
        defRo: "Echivalentul vulcanic (efuziv) al granitului: rocă acidă de culoare deschisă, bogată în silice, formată din magme foarte vâscoase care produc adesea erupții explozive și tufuri.",
        defEn: "The volcanic (extrusive) equivalent of granite: a light-colored, silica-rich rock formed from highly viscous magmas that frequently produce explosive eruptions and tuffs.",
        refs: ["granite", "pyroclastics", "caldera"]
    },
    {
        id: "basalt",
        termRo: "Bazalt",
        termEn: "Basalt",
        cat: "petrology",
        defRo: "Rocă magmatică vulcanică bazică (45–52% SiO₂), de culoare închisă, fin granulată, bogată în plagioclaz calcic, piroxeni și olivină. Constituie cea mai mare parte a crustei oceanice.",
        defEn: "A dark, fine-grained mafic volcanic rock (45–52% SiO₂) rich in calcic plagioclase, pyroxene, and olivine; the primary constituent of Earth's oceanic crust.",
        refs: ["gabbro", "mid_ocean_ridge", "lava_aa_pahoehoe"]
    },
    {
        id: "gabbro",
        termRo: "Gabrou",
        termEn: "Gabbro",
        cat: "petrology",
        defRo: "Echivalentul plutonic (larg cristalizat) al bazaltului: rocă magmatică intruzivă bazică, bogată în plagioclaz calcic și piroxeni, component principal al crustei oceanice inferioare.",
        defEn: "The coarse-grained intrusive equivalent of basalt, composed predominantly of calcic plagioclase and pyroxene; a major component of the lower oceanic crust.",
        refs: ["basalt", "peridotite", "pyroxene"]
    },
    {
        id: "andesite",
        termRo: "Andezit",
        termEn: "Andesite",
        cat: "petrology",
        defRo: "Rocă vulcanică intermediară (52–63% SiO₂), frecvent porfirică, formată din plagioclaz, hornblendă, biotit și piroxeni; este roca tipică arcurilor vulcanice de subducție (inclusiv lanțul Călimani–Gurghiu–Harghita și Munții Apuseni).",
        defEn: "An intermediate volcanic rock (52–63% SiO₂), commonly porphyritic, composed of plagioclase, hornblende, biotite, and pyroxene; characteristic of subduction volcanic arcs (including the Carpathian Neogene arc).",
        refs: ["volcanic_arc", "subduction", "amphibole"]
    },
    {
        id: "peridotite",
        termRo: "Peridotit",
        termEn: "Peridotite",
        cat: "petrology",
        defRo: "Rocă magmatică ultrabazică (<45% SiO₂), densă și de culoare verde-măslinie, alcătuită dominant din olivină și piroxeni; este roca principală a mantalei superioare terestre.",
        defEn: "A dense, olive-green ultramafic rock (<45% SiO₂) composed predominantly of olivine and pyroxene; the dominant rock type of Earth's upper mantle.",
        refs: ["olivine", "pyroxene", "gabbro", "obduction"]
    },
    {
        id: "sandstone",
        termRo: "Gresie",
        termEn: "Sandstone",
        cat: "petrology",
        defRo: "Rocă sedimentară detritică consolidată, alcătuită din granule de dimensiunea nisipului (0,063–2 mm, cel mai frecvent cuarț și feldspați) legate printr-un ciment silicios, calcitic sau feruginos.",
        defEn: "A clastic sedimentary rock composed of sand-sized grains (0.063–2 mm, mainly quartz and feldspar) cemented by silica, calcite, or iron oxides.",
        refs: ["conglomerate", "shale_clay", "quartz", "diagenesis"]
    },
    {
        id: "limestone",
        termRo: "Calcar",
        termEn: "Limestone",
        cat: "petrology",
        defRo: "Rocă sedimentară carbonatică alcătuită predominant din calcit (CaCO₃), formată prin acumulare biogenă (recifi, cochilii, microfosile) sau precipitare chimică; reacționează energic cu HCl diluat și se carstifică ușor.",
        defEn: "A carbonate sedimentary rock composed predominantly of calcite (CaCO₃), formed by biogenic accumulation (reefs, shells, microfossils) or chemical precipitation; effervesces in dilute HCl and develops karst.",
        formula: "CaCO₃",
        refs: ["calcite", "dolomite_rock", "marble", "marl"]
    },
    {
        id: "dolomite_rock",
        termRo: "Dolomit (Rocă dolomitică)",
        termEn: "Dolostone (Dolomite)",
        cat: "petrology",
        defRo: "Rocă sedimentară carbonatică alcătuită din mineralul dolomit (CaMg(CO₃)₂), formată cel mai frecvent prin înlocuirea diagenetică a calciului cu magneziu în calcare preexistente (dolomitizare).",
        defEn: "A carbonate sedimentary rock composed primarily of the mineral dolomite (CaMg(CO₃)₂), commonly formed via diagenetic magnesium replacement of preexisting limestone (dolomitization).",
        formula: "CaMg(CO₃)₂",
        refs: ["limestone", "calcite", "diagenesis"]
    },
    {
        id: "marl",
        termRo: "Marnă",
        termEn: "Marl",
        cat: "petrology",
        defRo: "Rocă sedimentară mixtă, alcătuită în proporții comparabile din carbonat de calciu (35–65%) și minerale argiloase (35–65%). Are competență mecanică scăzută și comportament ductil la cutare.",
        defEn: "A mixed sedimentary rock composed of roughly 35–65% calcium carbonate and 35–65% clay minerals; mechanically weak and prone to ductile folding.",
        refs: ["limestone", "shale_clay", "flysch"]
    },
    {
        id: "shale_clay",
        termRo: "Argilă / Argilit (Shale)",
        termEn: "Clay / Shale",
        cat: "petrology",
        defRo: "Rocă sedimentară detritică foarte fină (<0,004 mm), bogată în minerale argiloase și impermeabilă. Din punct de vedere structural, acționează frecvent ca rocă acoperiș (caprock) și nivel de dezlipire ductil.",
        defEn: "A very fine-grained (<0.004 mm), clay-rich, low-permeability clastic sedimentary rock. Structurally, shales commonly serve as hydrocarbon seals (caprocks) and ductile detachment horizons.",
        refs: ["marl", "sandstone", "decollement"]
    },
    {
        id: "conglomerate",
        termRo: "Conglomerat",
        termEn: "Conglomerate",
        cat: "petrology",
        defRo: "Rocă sedimentară detritică grosieră formată din fragmente rotunjite (>2 mm, pietrișuri și bolovănișuri) prinse într-o matrice nisipoasă și cimentate; indică medii de transport cu energie mare (râuri montane, delte, zone litorale).",
        defEn: "A coarse-grained clastic sedimentary rock consisting of rounded clasts (>2 mm) set in a finer matrix and cement; indicates high-energy depositional environments (alluvial fans, rivers, beaches).",
        refs: ["sandstone", "molasse", "fault_breccia"]
    },
    {
        id: "evaporites",
        termRo: "Evaporite",
        termEn: "Evaporites",
        cat: "petrology",
        defRo: "Roci sedimentare chimice formate prin precipitarea sărurilor (halit/sare gemă, ghips, anhidrit) din ape marine sau lacustre în bazine restrânse supuse evaporării intense; au plasticitate extremă (diapirism și dezlipire tectonică).",
        defEn: "Chemical sedimentary rocks precipitated from concentrated brines (halite/rock salt, gypsum, anhydrite) in restricted basins under intense evaporation; mechanically very weak (diapirism and décollement).",
        refs: ["halite", "gypsum", "diapirism", "decollement"],
        appLink: { type: "event", id: "badenian_salt", labelRo: "Vezi Criza Sării (Badenian)", labelEn: "View Badenian Salt Event" }
    },
    {
        id: "gneiss",
        termRo: "Gnais",
        termEn: "Gneiss",
        cat: "petrology",
        defRo: "Rocă metamorfică de grad înalt caracterizată prin benzi alternante deschise (cuarț și feldspați) și închise (biotit, hornblendă), formată în condiții de temperatură și presiune ridicate în rădăcinile orogenelor.",
        defEn: "A high-grade metamorphic rock characterized by alternating light (quartz–feldspar) and dark (biotite–hornblende) compositional bands formed at high temperature and pressure in orogenic roots.",
        refs: ["foliation", "schist", "metamorphic_facies"]
    },
    {
        id: "schist",
        termRo: "Șist cristalin",
        termEn: "Schist",
        cat: "petrology",
        defRo: "Rocă metamorfică de grad mediu, puternic foliată (șistoasă), bogată în minerale lamelare vizibile cu ochiul liber (muscovit, biotit, clorit) și minerale index (granat, staurolit, disten).",
        defEn: "A medium-grade, strongly foliated metamorphic rock rich in visible platy minerals (muscovite, biotite, chlorite) and index minerals (garnet, staurolite, kyanite).",
        refs: ["foliation", "gneiss", "metamorphic_facies"]
    },
    {
        id: "marble",
        termRo: "Marmură",
        termEn: "Marble",
        cat: "petrology",
        defRo: "Rocă metamorfică nefoliată rezultată prin recristalizarea calcarului sau dolomitului sub acțiunea temperaturii și presiunii, alcătuită dintr-un mozaic cristalin de calcit sau dolomit.",
        defEn: "A non-foliated metamorphic rock formed by recrystallization of limestone or dolostone under heat and pressure, consisting of an interlocking mosaic of calcite or dolomite crystals.",
        formula: "CaCO₃",
        refs: ["limestone", "calcite", "metamorphic_facies"]
    },
    {
        id: "metamorphic_facies",
        termRo: "Facies metamorfic (Barrovian / Abukuma)",
        termEn: "Metamorphic facies (Barrovian / Abukuma)",
        cat: "petrology",
        defRo: "Ansamblu de asociații minerale de echilibru care definesc un domeniu specific de presiune și temperatură (ex. șisturi verzi, amfibolite, granulite, șisturi albastre, eclogite). Tipul Barrovian corespunde presiunii medii, iar Abukuma presiunii scăzute.",
        defEn: "A set of equilibrium mineral assemblages diagnostic of a specific pressure–temperature regime (e.g., greenschist, amphibolite, granulite, blueschist, eclogite). Barrovian reflects medium P/T; Abukuma reflects low P/T.",
        refs: ["gneiss", "schist", "subduction"]
    },

    // ==================== 5. MINERALOGIE & GEOCHIMIE ====================
    {
        id: "mineral",
        termRo: "Mineral",
        termEn: "Mineral",
        cat: "mineralogy",
        defRo: "Substanță solidă naturală, omogenă, de regulă anorganică, cu compoziție chimică definită (sau variabilă în limite precise) și structură internă cristalină ordonată.",
        defEn: "A naturally occurring, homogeneous, typically inorganic solid with a definite chemical composition (or defined range) and an ordered internal crystal structure.",
        refs: ["mohs_scale", "mineral_cleavage", "quartz"]
    },
    {
        id: "quartz",
        termRo: "Cuarț",
        termEn: "Quartz",
        cat: "mineralogy",
        defRo: "Tectosilicat de siliciu (SiO₂), unul dintre cele mai abundente minerale ale crustei continentale. Are duritate 7 pe scara Mohs, spărtură concoidală (fără clivaj) și rezistență chimică și mecanică ridicată.",
        defEn: "A framework silicate (SiO₂) and one of the most abundant minerals in continental crust. Mohs hardness 7, conchoidal fracture (no cleavage), and high chemical/mechanical stability.",
        formula: "SiO₂",
        refs: ["granite", "sandstone", "mohs_scale"]
    },
    {
        id: "feldspar",
        termRo: "Feldspat (Alcalin & Plagioclaz)",
        termEn: "Feldspar (Alkali & Plagioclase)",
        cat: "mineralogy",
        defRo: "Cel mai răspândit grup de minerale din crusta terestră (~60% din volum), alcătuit din aluminosilicați de K, Na și Ca; cuprinde seria alcalină (ortoclaz, microclin, sanidin) și seria plagioclazilor (albit–anortit).",
        defEn: "The most abundant mineral group in Earth's crust (~60% by volume), consisting of K–Na–Ca aluminosilicates divided into alkali feldspars (orthoclase, microcline) and plagioclase series (albite–anorthite).",
        formula: "KAlSi₃O₈ – NaAlSi₃O₈ – CaAl₂Si₂O₈",
        refs: ["granite", "basalt", "andesite"]
    },
    {
        id: "calcite",
        termRo: "Calcit",
        termEn: "Calcite",
        cat: "mineralogy",
        defRo: "Mineral carbonatic (CaCO₃, sistem trigonal) cu duritate Mohs 3, clivaj romboedric perfect, birefringență puternică și efervescență vie în acid clorhidric diluat; constituent principal al calcarelor și marmurei.",
        defEn: "A trigonal carbonate mineral (CaCO₃) with Mohs hardness 3, perfect rhombohedral cleavage, strong birefringence, and vigorous effervescence in dilute HCl; main constituent of limestone and marble.",
        formula: "CaCO₃",
        refs: ["limestone", "marble", "mohs_scale"]
    },
    {
        id: "halite",
        termRo: "Halit (Sare gemă)",
        termEn: "Halite (Rock salt)",
        cat: "mineralogy",
        defRo: "Clorură de sodiu naturală (NaCl, sistem cubic), cu clivaj cubic perfect, gust sărat și solubilitate ridicată. În masive groase curge plastic sub presiune litostatică, generând diapire și niveluri de dezlipire.",
        defEn: "Naturally occurring sodium chloride (NaCl, isometric) with perfect cubic cleavage, salty taste, and high solubility. Flows plastically in thick beds, driving salt diapirism and décollements.",
        formula: "NaCl",
        refs: ["evaporites", "diapirism", "decollement"]
    },
    {
        id: "gypsum",
        termRo: "Ghips",
        termEn: "Gypsum",
        cat: "mineralogy",
        defRo: "Sulfat de calciu hidratat (CaSO₄·2H₂O), mineral evaporitic foarte moale (duritate 2 pe scara Mohs — poate fi zgâriat cu unghia), asociat frecvent cu halitul și anhidritul în bazine evaporitice.",
        defEn: "Hydrated calcium sulfate (CaSO₄·2H₂O), a very soft evaporite mineral (Mohs hardness 2—scratched by a fingernail), commonly associated with halite and anhydrite.",
        formula: "CaSO₄·2H₂O",
        refs: ["evaporites", "halite", "mohs_scale"]
    },
    {
        id: "olivine",
        termRo: "Olivină",
        termEn: "Olivine",
        cat: "mineralogy",
        defRo: "Nezosilicat de magneziu și fier ((Mg,Fe)₂SiO₄) de culoare verde-oliv, constituent major al mantalei superioare (peridotite) și al bazaltelor; cristalizează printre primele din magmele bazice.",
        defEn: "An olive-green magnesium–iron nesosilicate ((Mg,Fe)₂SiO₄), the dominant mineral of Earth's upper mantle (peridotites) and a common early-crystallizing phase in basalts.",
        formula: "(Mg,Fe)₂SiO₄",
        refs: ["peridotite", "basalt", "pyroxene"]
    },
    {
        id: "pyroxene",
        termRo: "Piroxeni",
        termEn: "Pyroxenes",
        cat: "mineralogy",
        defRo: "Grup de inosilicați cu lanț simplu (ex. augit, diopsid, hipersten), de culoare închisă și cu două direcții de clivaj la ~87°/93°; minerale esențiale ale rocilor bazice și ultrabazice.",
        defEn: "A group of single-chain inosilicates (e.g., augite, diopside, hypersthene) that are dark-colored with two cleavage planes intersecting near 87°/93°; essential in mafic and ultramafic rocks.",
        formula: "XY(Si,Al)₂O₆",
        refs: ["amphibole", "basalt", "gabbro", "peridotite"]
    },
    {
        id: "amphibole",
        termRo: "Amfiboli (Hornblendă / Actinolit)",
        termEn: "Amphiboles (Hornblende / Actinolite)",
        cat: "mineralogy",
        defRo: "Grup de inosilicați hidratați cu lanț dublu (ex. hornblendă, actinolit, tremolit), caracterizați prin două plane de clivaj ce se intersectează la 56° și 124°; frecvenți în andezite, diorite și amfibolite.",
        defEn: "A group of hydrous double-chain inosilicates (e.g., hornblende, actinolite, tremolite) characterized by two cleavage directions intersecting at 56° and 124°; common in andesites, diorites, and amphibolites.",
        refs: ["pyroxene", "andesite", "metamorphic_facies"]
    },
    {
        id: "micas",
        termRo: "Mice (Biotit & Muscovit)",
        termEn: "Micas (Biotite & Muscovite)",
        cat: "mineralogy",
        defRo: "Filosilicați (silicați în foi) cu clivaj bazal perfect în foițe elastice și lucioase: muscovitul este incolor/argintiu, iar biotitul este negru-brun bogat în Fe și Mg; definitorii pentru granite, șisturi și gnaise.",
        defEn: "Sheet silicates (phyllosilicates) with perfect basal cleavage yielding elastic, shiny flakes: muscovite (colorless/silvery) and biotite (dark Fe–Mg-rich); common in granites, schists, and gneisses.",
        refs: ["foliation", "schist", "granite"]
    },
    {
        id: "pyrite",
        termRo: "Pirită",
        termEn: "Pyrite",
        cat: "mineralogy",
        defRo: "Sulfură de fier (FeS₂, sistem cubic) cu luciu metalic auriu-alamiu („aurul nebunilor”), duritate 6–6,5 și urmă negru-verzuie; larg răspândită în zăcăminte hidrotermale și sedimente anoxice.",
        defEn: "Iron disulfide (FeS₂, isometric) with brassy metallic luster ('fool's gold'), hardness 6–6.5, and greenish-black streak; widespread in hydrothermal ore deposits and anoxic sediments.",
        formula: "FeS₂",
        refs: ["mineral", "mohs_scale"]
    },
    {
        id: "mohs_scale",
        termRo: "Scara de duritate Mohs",
        termEn: "Mohs hardness scale",
        cat: "mineralogy",
        defRo: "Scară relativă de duritate la zgâriere de la 1 la 10: 1 Talc, 2 Ghips, 3 Calcit, 4 Fluorit, 5 Apatit, 6 Ortoclaz, 7 Cuarț, 8 Topaz, 9 Corindon, 10 Diamant.",
        defEn: "A relative scratch-hardness scale from 1 to 10: 1 Talc, 2 Gypsum, 3 Calcite, 4 Fluorite, 5 Apatite, 6 Orthoclase, 7 Quartz, 8 Topaz, 9 Corundum, 10 Diamond.",
        refs: ["mineral", "quartz", "calcite", "gypsum"]
    },
    {
        id: "mineral_cleavage",
        termRo: "Clivaj mineralogic",
        termEn: "Mineral cleavage",
        cat: "mineralogy",
        defRo: "Proprietatea unui cristal de a se despica preferențial de-a lungul unor plane netede și paralele, controlate de legăturile chimice mai slabe din rețeaua cristalină (ex. clivaj bazal la mice, cubic la halit, romboedric la calcit).",
        defEn: "The tendency of a crystal to break along smooth, flat planes controlled by weaker chemical bonds in its crystal lattice (e.g., basal in micas, cubic in halite, rhombohedral in calcite).",
        refs: ["mineral", "calcite", "halite", "micas"]
    },
    {
        id: "isotopes",
        termRo: "Izotopi (Stabili & Radioactivi)",
        termEn: "Isotopes (Stable & Radiogenic)",
        cat: "mineralogy",
        defRo: "Atomi ai aceluiași element chimic cu număr diferit de neutroni. Izotopii radioactivi permit datarea absolută (U–Pb, K–Ar), iar izotopii stabili (δ¹⁸O, δ¹³C) reconstruiesc paleotemperatura și paleoclimatul.",
        defEn: "Atoms of the same chemical element with different numbers of neutrons. Radioactive isotopes enable absolute dating (U–Pb, K–Ar), while stable isotopes (δ¹⁸O, δ¹³C) reconstruct paleotemperatures and paleoclimate.",
        refs: ["radiometric_dating"]
    },

    // ==================== 6. SEDIMENTOLOGIE & BAZINE ====================
    {
        id: "diagenesis",
        termRo: "Diageneză",
        termEn: "Diagenesis",
        cat: "sedimentology",
        defRo: "Ansamblul transformărilor fizice, chimice și biologice (compactare, cimentare, recristalizare, dizolvare) prin care sedimentele afânate devin roci sedimentare consolidate, la temperaturi și presiuni sub limita metamorfismului.",
        defEn: "The physical, chemical, and biological processes (compaction, cementation, recrystallization, dissolution) converting loose sediment into lithified sedimentary rock at temperatures/pressures below metamorphism.",
        refs: ["sandstone", "dolomite_rock", "subsidence"]
    },
    {
        id: "flysch",
        termRo: "Fliș",
        termEn: "Flysch",
        cat: "sedimentology",
        defRo: "Succesiune marină profundă, groasă și ritmică (alternanțe de gresii turbiditice, marne și argile), depusă sin-orogenic în fosele și bazinele de la marginea unui orogen în curs de ridicare (ex. Pânzele de Fliș din Carpații Orientali).",
        defEn: "A thick, rhythmically bedded marine succession of alternating turbiditic sandstones, marls, and shales deposited syn-orogenically in deep troughs adjacent to a rising mountain belt (e.g., Eastern Carpathian Flysch).",
        refs: ["molasse", "turbidite", "foreland_basin"]
    },
    {
        id: "molasse",
        termRo: "Molasă",
        termEn: "Molasse",
        cat: "sedimentology",
        defRo: "Depozite sedimentare groase, predominant continentale, deltaice sau marin-litorale (conglomerate, gresii, argile, evaporite), acumulate tardi- și post-orogenic în avanfose și depresiuni intramontane prin eroziunea intensă a munților nou formați.",
        defEn: "Thick terrestrial, deltaic, or shallow-marine clastic deposits (conglomerates, sandstones, shales, evaporites) accumulated late- to post-orogenically in foreland and intramontane basins from erosion of rising mountains.",
        refs: ["flysch", "foreland_basin", "conglomerate"]
    },
    {
        id: "turbidite",
        termRo: "Turbidit & Secvența Bouma",
        termEn: "Turbidite & Bouma sequence",
        cat: "sedimentology",
        defRo: "Depozit sedimentar depus din curenți de turbiditate (avalanșe subacvatice dense de sediment și apă) pe taluzul și câmpia abisală; prezintă frecvent o succesiune verticală ideală granoclasată (Secvența Bouma: Ta–Te).",
        defEn: "A sedimentary deposit laid down by a submarine turbidity current on continental slopes and abyssal plains, commonly exhibiting an idealized graded vertical succession (Bouma sequence: Ta–Te).",
        refs: ["flysch", "graded_bedding"]
    },
    {
        id: "graded_bedding",
        termRo: "Granoclasare",
        termEn: "Graded bedding",
        cat: "sedimentology",
        defRo: "Variație sistematică a dimensiunii granulelor în interiorul aceluiași strat: granoclasarea normală (grosier la bază → fin la acoperiș) este un criteriu excelent de polaritate stratigrafică pentru a recunoaște stratele răsturnate.",
        defEn: "A systematic vertical change in grain size within a single bed; normal grading (coarse at base to fine at top) is a classic way-up (polarity) indicator used to identify overturned strata.",
        refs: ["turbidite", "cross_bedding", "overturned_fold"]
    },
    {
        id: "cross_bedding",
        termRo: "Stratificație oblică (Încrucișată)",
        termEn: "Cross-bedding",
        cat: "sedimentology",
        defRo: "Lamine interne înclinate față de limitele principale ale stratului, formate prin migrarea dunelor și ridurilor (ripples) sub acțiunea curenților de apă sau vânt; indică direcția paleocurentului și polaritatea stratului.",
        defEn: "Internal inclined laminae angled relative to main bedding planes, formed by migrating ripples and dunes under water or wind currents; records paleocurrent direction and stratigraphic way-up.",
        refs: ["graded_bedding", "sandstone"]
    },
    {
        id: "stromatolite",
        termRo: "Stromatolit",
        termEn: "Stromatolite",
        cat: "sedimentology",
        defRo: "Structură organo-sedimentară laminată (adesea domală sau columnară) construită prin captarea și precipitarea carbonaților de către covoare microbiene de cianobacterii; reprezintă unele dintre cele mai vechi dovezi ale vieții pe Pământ (>3,5 Ga).",
        defEn: "A laminated organo-sedimentary structure built by sediment trapping and carbonate precipitation by cyanobacterial mats; among the oldest macroscopic records of life on Earth (>3.5 Ga).",
        refs: ["limestone"],
        appLink: { type: "event", id: "goe", labelRo: "Vezi Marea Oxidare (GOE)", labelEn: "View Great Oxidation Event" }
    },
    {
        id: "subsidence",
        termRo: "Subsidență",
        termEn: "Subsidence",
        cat: "sedimentology",
        defRo: "Coborârea treptată a scoarței terestre pe suprafețe extinse (din cauze tectonice, termice sau de încărcare sedimentară), creând spațiul de acomodare necesar formării bazinelor sedimentare.",
        defEn: "Gradual downward sinking of Earth's crust over broad areas (driven by tectonic extension, thermal cooling, or sediment loading), creating accommodation space for sedimentary basins.",
        refs: ["foreland_basin", "transgression", "isostasy"]
    },
    {
        id: "pinch_out",
        termRo: "Efilare stratigrafică (Pinch-out)",
        termEn: "Pinch-out (Stratigraphic wedge)",
        cat: "sedimentology",
        defRo: "Subțierea laterală treptată până la dispariție completă a unui strat sedimentar (de regulă un rezervor poros de gresie sau calcar) între strate impermeabile, formând o capcană stratigrafică clasică pentru hidrocarburi.",
        defEn: "The lateral thinning and disappearance of a sedimentary bed (often a porous sandstone or limestone reservoir) between impermeable strata, forming a classic stratigraphic hydrocarbon trap.",
        refs: ["onlap", "facies"],
        appLink: { type: "sandbox", labelRo: "Activează Efilări în Sandbox", labelEn: "Toggle Pinch-Outs in Sandbox" }
    },

    // ==================== 7. CARTOGRAFIE & TEREN ====================
    {
        id: "strike_dip",
        termRo: "Direcție & Înclinare (Strike & Dip)",
        termEn: "Strike & Dip",
        cat: "mapping",
        defRo: "Cele două coordonate unghiulare ce definesc complet orientarea în spațiu 3D a unui strat sau plan de falie: Direcția (Strike) este azimutul liniei orizontale din plan, iar Înclinarea (Dip) este unghiul maxim față de orizontală măsurat perpendicular pe direcție.",
        defEn: "The two angular measurements defining the 3D orientation of a bedding or fault plane: Strike is the compass azimuth of a horizontal line on the plane; Dip is the steepest inclination measured perpendicular to strike.",
        refs: ["geological_compass", "rule_of_vs", "geological_map"],
        appLink: { type: "sim3d", labelRo: "Exersează în Simulatorul 3D", labelEn: "Practice in 3D Simulator" }
    },
    {
        id: "geological_compass",
        termRo: "Busolă geologică (cu clinometru)",
        termEn: "Geological compass (Brunton / Clar)",
        cat: "mapping",
        defRo: "Instrument de teren ce combină o busolă azimutală cu un clinometru și nivelă cu bulă, utilizat pentru măsurarea rapidă a direcției, înclinării și direcției de înclinare a stratelor, faliilor și foliațiilor.",
        defEn: "A field instrument combining an azimuthal compass, clinometer, and spirit level to measure strike, dip, and dip direction of bedding, faults, and foliations.",
        refs: ["strike_dip", "outcrop"]
    },
    {
        id: "outcrop",
        termRo: "Afloriment",
        termEn: "Outcrop",
        cat: "mapping",
        defRo: "Locul unde rocile fundamentului sau stratele geologice apar la zi (la suprafața terenului), neacoperite de sol sau vegetație — de exemplu pe malurile văilor, în versanți abrupți sau cariere.",
        defEn: "A visible exposure of bedrock or geological strata at Earth's surface free of soil or vegetation cover, commonly found along river valleys, cliffs, road cuts, or quarries.",
        refs: ["geological_map", "strike_dip", "geological_compass"]
    },
    {
        id: "rule_of_vs",
        termRo: "Regula V-urilor",
        termEn: "Rule of V's",
        cat: "mapping",
        defRo: "Regulă cartografică practică: intersecția unui strat înclinat cu o vale formează pe hartă o curbă în formă de „V” al cărei vârf indică, în general, sensul de înclinare al stratului (excepție când panta stratului este mai mică decât panta văii).",
        defEn: "A mapping rule of thumb: where an inclined rock layer crosses a valley, its outcrop trace forms a 'V' pointing in the direction of dip (unless dip is gentler than the valley gradient).",
        refs: ["strike_dip", "contour_lines", "geological_map"],
        appLink: { type: "sim3d", labelRo: "Observă Regula V-urilor în 3D", labelEn: "Observe Rule of V's in 3D" }
    },
    {
        id: "contour_lines",
        termRo: "Curbe de nivel (Izohipse)",
        termEn: "Contour lines",
        cat: "mapping",
        defRo: "Linii trasate pe hărțile topografice care unesc toate punctele de pe teren aflate la aceeași altitudine (cotă Z); distanța verticală constantă dintre două curbe succesive se numește echidistanță.",
        defEn: "Lines on a topographic map connecting points of equal elevation (Z); the constant vertical spacing between adjacent lines is the contour interval.",
        refs: ["rule_of_vs", "geological_map", "cross_section"]
    },
    {
        id: "geological_map",
        termRo: "Hartă geologică",
        termEn: "Geological map",
        cat: "mapping",
        defRo: "Reprezentare cartografică la scară a distribuției la suprafață a formațiunilor geologice (colorate după standardul IUGS/ICS), a contactelor stratigrafice, faliilor, axelor de cute și simbolurilor de direcție și înclinare.",
        defEn: "A scaled map portraying the surface distribution of rock units (colored per IUGS/ICS standards), stratigraphic contacts, faults, fold axes, and strike-and-dip symbols.",
        refs: ["cross_section", "strat_column", "strike_dip"],
        appLink: { type: "sim3d", labelRo: "Generează Hărți în Simulatorul 3D", labelEn: "Generate Maps in 3D Simulator" }
    },
    {
        id: "cross_section",
        termRo: "Secțiune geologică (Profil A–A')",
        termEn: "Geological cross-section",
        cat: "mapping",
        defRo: "Interpretare verticală bidimensională a structurii geologice din adâncime de-a lungul unui aliniament de pe hartă (A–A'), reconstituită din aflorimente, măsurători de teren, foraje și date geofizice.",
        defEn: "A vertical 2D interpretation of subsurface geological structure along a map line (A–A'), constructed from surface outcrops, structural measurements, boreholes, and geophysical data.",
        refs: ["geological_map", "contour_lines", "strat_column"],
        appLink: { type: "simulation", labelRo: "Explorează Secțiuni în Simulator", labelEn: "Explore Sections in Simulator" }
    },
    {
        id: "strat_column",
        termRo: "Coloană litostratigrafică",
        termEn: "Lithostratigraphic column",
        cat: "mapping",
        defRo: "Reprezentare grafică verticală a succesiunii de strate dintr-o regiune (de la cel mai vechi la bază până la cel mai tânăr la partea superioară), indicând grosimile, litologia (semne convenționale), vârstele și discordanțele.",
        defEn: "A vertical graphic representation of a region's rock succession (oldest at the base, youngest at the top), showing thicknesses, lithology patterns, ages, and unconformities.",
        refs: ["lithostratigraphy", "superposition", "geological_map"]
    },
    {
        id: "stereonet",
        termRo: "Proiecție stereografică (Rețea Wulff / Schmidt)",
        termEn: "Stereographic projection (Stereonet)",
        cat: "mapping",
        defRo: "Metodă grafică 2D (emisfera inferioară) de reprezentare și analiză statistică a orientărilor 3D ale planelor (strate, falii, fisuri) și liniilor (axe de cute, striuri de fricțiune) în geologia structurală.",
        defEn: "A 2D lower-hemisphere graphical method for plotting and statistically analyzing 3D orientations of planes (bedding, faults, joints) and lines (fold axes, slickenlines) in structural geology.",
        refs: ["strike_dip", "axial_plane", "slickenside"]
    },

    // ==================== 8. VULCANOLOGIE & SEISMOLOGIE ====================
    {
        id: "batholith",
        termRo: "Batolit (Pluton)",
        termEn: "Batholith (Pluton)",
        cat: "petrology",
        cats: ["petrology", "volcanology"],
        defRo: "Corp magmatic intruziv discordant de dimensiuni foarte mari (>100 km² la aflorare), de regulă de compoziție granitică–granodioritică, format prin cristalizarea lentă a magmei în adâncime în rădăcinile orogenelor; generează adesea o aureolă de metamorfism de contact.",
        defEn: "A very large discordant intrusive igneous body (>100 km² exposed area), typically granitic to granodioritic, formed by slow deep-crustal crystallization in orogenic roots; commonly surrounded by a contact-metamorphic aureole.",
        refs: ["granite", "magma", "dike", "laccolith"],
        appLink: { type: "simulation", labelRo: "Injectează Batolit în Simulator 3D", labelEn: "Inject Batholith in 3D Simulator" }
    },
    {
        id: "dike",
        termRo: "Dike (Filon discordant)",
        termEn: "Dike (Dyke)",
        cat: "petrology",
        cats: ["petrology", "volcanology", "structural"],
        defRo: "Intruziune magmatică tabulară discordantă (subverticală sau înclinată) care taie transversal stratele sau foliația rocilor gazdă; este exemplul clasic pentru Principiul Întretăierii (dike-ul este întotdeauna mai tânăr decât rocile pe care le taie).",
        defEn: "A discordant tabular igneous intrusion (steep to vertical) cutting across host-rock bedding or foliation; a textbook illustration of the Principle of Cross-Cutting Relationships (always younger than the rocks it cuts).",
        refs: ["sill", "batholith", "laccolith"],
        appLink: { type: "simulation", labelRo: "Simulează Dike (Pre/Post-falie)", labelEn: "Simulate Dike (Pre/Post-fault)" }
    },
    {
        id: "sill",
        termRo: "Sill (Filon-strat concordant)",
        termEn: "Sill",
        cat: "petrology",
        cats: ["petrology", "volcanology"],
        defRo: "Intruziune magmatică tabulară concordantă, injectată paralel cu planele de stratificație ale rocilor sedimentare sau cu foliația rocilor metamorfice; dacă este cutată ulterior, se îndoaie împreună cu stratele gazdă.",
        defEn: "A concordant tabular igneous intrusion injected parallel to host sedimentary bedding or metamorphic foliation; if subsequently folded, it bends concordantly with the enclosing strata.",
        refs: ["dike", "laccolith", "phacolith"],
        appLink: { type: "simulation", labelRo: "Simulează Sill în Simulator 3D", labelEn: "Simulate Sill in 3D Simulator" }
    },
    {
        id: "laccolith",
        termRo: "Lacolit",
        termEn: "Laccolith",
        cat: "petrology",
        cats: ["petrology", "volcanology"],
        defRo: "Intruziune magmatică concordantă de formă plano-convexă (bază plană și acoperiș bombat în formă de cupolă/ciupercă), alimentată de un canal subiacent, care boltește stratele sedimentare de deasupra.",
        defEn: "A concordant plano-convex (mushroom- or dome-shaped) igneous intrusion fed by a conduit from below, with a flat floor and arched roof that domes overlying strata.",
        refs: ["sill", "phacolith", "batholith"],
        appLink: { type: "simulation", labelRo: "Simulează Lacolit în Simulator 3D", labelEn: "Simulate Laccolith in 3D Simulator" }
    },
    {
        id: "phacolith",
        termRo: "Facolit",
        termEn: "Phacolith",
        cat: "petrology",
        cats: ["petrology", "structural", "volcanology"],
        defRo: "Intruziune magmatică concordantă în formă de lentilă sau semilună, pusă în loc preferențial în zona de șarnieră (creasta unui anticlinal sau baza unui sinclinal) a rocilor cutate, unde presiunea litostatică locală este mai scăzută.",
        defEn: "A concordant lens- or crescent-shaped igneous intrusion emplaced preferentially in the hinge zone (crest of an anticline or trough of a syncline) of folded strata where local confining stress is reduced.",
        refs: ["laccolith", "sill", "anticline", "fold_hinge"],
        appLink: { type: "simulation", labelRo: "Simulează Facolit în Șarnieră 3D", labelEn: "Simulate Phacolith in 3D Hinge" }
    },
    {
        id: "lava_aa_pahoehoe",
        termRo: "Lavă Aa & Pahoehoe",
        termEn: "Aa & Pahoehoe lava",
        cat: "volcanology",
        defRo: "Cele două morfologii principale ale curgerilor de lavă bazaltică: Pahoehoe este fluidă și formează o crustă netedă, ondulată (în frânghii), iar Aa este mai vâscoasă și se fragmentează la suprafață în blocuri colțuroase, scoriacee.",
        defEn: "The two primary basaltic lava-flow morphologies: pahoehoe is fluid with a smooth, ropey surface, whereas aa is more viscous and breaks into rough, jagged, clinkery blocks.",
        refs: ["basalt", "magma", "pyroclastics"]
    },
    {
        id: "pyroclastics",
        termRo: "Piroclastite & Tuf vulcanic",
        termEn: "Pyroclastics & Volcanic tuff",
        cat: "volcanology",
        defRo: "Fragmente de rocă și magmă expulzate în aer în timpul erupțiilor vulcanice explozive (cenușă <2 mm, lapili 2–64 mm, bombe/blocuri >64 mm). Prin consolidarea cenușii vulcanice rezultă tuful vulcanic (ex. Tuful de Dej).",
        defEn: "Fragmental rock and magma ejected during explosive volcanic eruptions (ash <2 mm, lapilli 2–64 mm, bombs/blocks >64 mm). Consolidated volcanic ash forms volcanic tuff (e.g., Dej Tuff).",
        refs: ["rhyolite", "caldera", "andesite"]
    },
    {
        id: "caldera",
        termRo: "Caldeiră",
        termEn: "Caldera",
        cat: "volcanology",
        defRo: "Depresiune vulcanică circulară de mari dimensiuni (kilometri până la zeci de kilometri diametru), formată prin prăbușirea tavanului camerei magmatice în urma golirii rapide într-o erupție explozivă majoră.",
        defEn: "A large circular volcanic depression (kilometers to tens of kilometers wide) formed by collapse of a magma-chamber roof following rapid evacuation during a major explosive eruption.",
        refs: ["pyroclastics", "rhyolite", "magma"]
    },
    {
        id: "hypocenter_epicenter",
        termRo: "Hipocentru (Focar) & Epicentru",
        termEn: "Hypocenter (Focus) & Epicenter",
        cat: "seismology",
        defRo: "Hipocentrul (focarul) este punctul din adâncime al planului de falie unde începe ruperea seismică, iar epicentrul este proiecția sa verticală la suprafața Pământului.",
        defEn: "The hypocenter (focus) is the subsurface point on a fault where seismic rupture initiates; the epicenter is its vertical projection onto Earth's surface.",
        refs: ["seismic_waves", "magnitude", "active_fault"]
    },
    {
        id: "seismic_waves",
        termRo: "Unde seismice (P, S și de suprafață)",
        termEn: "Seismic waves (P, S & Surface)",
        cat: "seismology",
        defRo: "Unde elastice radiate de un cutremur: undele P (primare, longitudinale) sunt cele mai rapide și traversează solide și lichide; undele S (secundare, transversale) nu traversează lichide (miezul extern); undele Love și Rayleigh se propagă la suprafață și produc cele mai mari pagube.",
        defEn: "Elastic waves radiated by an earthquake: P-waves (primary, compressional) travel fastest through solids and liquids; S-waves (secondary, shear) cannot pass through liquids (outer core); Love and Rayleigh surface waves cause the greatest damage.",
        refs: ["hypocenter_epicenter", "magnitude"]
    },
    {
        id: "magnitude",
        termRo: "Magnitudine seismică (Mw / Richter)",
        termEn: "Earthquake magnitude (Mw / Richter)",
        cat: "seismology",
        defRo: "Măsură logaritmică a energiei eliberate în focarul unui cutremur. Fiecare creștere cu 1 unitate de magnitudine corespunde unei amplitudini de 10× mai mari și unei energii eliberate de ~31,6× mai mari; scara standard modernă este magnitudinea de moment (Mw).",
        defEn: "A logarithmic measure of energy released at an earthquake focus. Each 1-unit increase represents 10× greater ground-motion amplitude and ~31.6× more energy; moment magnitude (Mw) is the modern standard.",
        refs: ["hypocenter_epicenter", "seismic_waves", "active_fault"]
    },
    {
        id: "active_fault",
        termRo: "Falie activă",
        termEn: "Active fault",
        cat: "structural",
        cats: ["structural", "seismology"],
        defRo: "Falie care a înregistrat mișcări recente (de regulă în Holocen sau Pleistocenul târziu) și prezintă potențial de reactivare și generare de cutremure în regimul de stres tectonic actual.",
        defEn: "A fault that has experienced geologically recent slip (typically Holocene or Late Pleistocene) and retains potential to generate earthquakes under the current tectonic stress regime.",
        refs: ["hypocenter_epicenter", "normal_fault", "strike_slip_fault"]
    },
    {
        id: "liquefaction",
        termRo: "Lichefiere seismică",
        termEn: "Seismic liquefaction",
        cat: "seismology",
        defRo: "Fenomen prin care nisipurile și mâlurile saturate cu apă își pierd brusc rezistența la forfecare sub acțiunea vibrațiilor seismice, comportându-se temporar ca un fluid vâscos.",
        defEn: "A phenomenon in which water-saturated loose sands and silts abruptly lose shear strength during earthquake shaking and behave temporarily like a viscous fluid.",
        refs: ["seismic_waves", "sandstone"]
    }
];
