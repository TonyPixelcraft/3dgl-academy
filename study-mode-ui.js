/**
 * study-mode-ui.js — 3DGLAcademy v4.3.0 Bilingual (RO/EN) Q1-Grade Study Mode UI
 *
 * Upgrades in v4.3.0:
 *   1. 18-Item Isometric Pre-Test & Post-Test Bank (`QUESTION_BANK`: 6 constructs C1..C6 × 3 paired items, RO & EN)
 *      - Deterministic per-user option shuffling while preserving canonical correct index (0..3)
 *      - Overall score (0..18), per-construct scores (c1..c6, each 0..3), and per-item response times (rt_ms)
 *   2. Expanded 5-Step Multi-Module Guided Intervention (~6–8 min, verification-gated):
 *      - Step 1: 3D Block & Mandatory Erosion (`#slider-clip-top` + `addRiverValley3D()`)
 *      - Step 2: Orthogonal Sections & Map View (`setSim3DCamera('top')`, `#slider-clip-x`, `#slider-clip-z`)
 *      - Step 3: Stratigraphy Atlas (`openStratigraphyModal('chart')` -> ICS vs. Paratethys & legend order)
 *      - Step 4: Conventional Geological Symbols (`window.GeoSymbolsAPI.openFromAnywhere('faults')`)
 *      - Step 5: 2 Hands-On 3D Challenges with Active Erosion:
 *          * 3D Task 1: Faulted & Eroded Dipping Strata (fault type + observed θ + borehole depth z = 100·tan θ)
 *          * 3D Task 2: Eroded Fold (Anticline vs. Syncline via limb dips & core age)
 *   3. 10-Item System Usability Scale (Brooke, 1996) -> POST telemetry payload (`v4.3.0`) + JSON/CSV fallback
 */
(function (global) {
    'use strict';

    if (global.StudyModeUI) return;

    const APP_VERSION = 'v4.3.0';

    const CONSTRUCT_META = {
        C1: { ro: 'C1 • Corelație 2D–3D & Eroziune', en: 'C1 • 2D–3D Correlation & Erosion', color: 'cyan' },
        C2: { ro: 'C2 • Geometria & Evoluția Cutelor', en: 'C2 • Fold Geometry & Evolution', color: 'indigo' },
        C3: { ro: 'C3 • Mecanica & Cinematica Faliilor', en: 'C3 • Fault Mechanics & Kinematics', color: 'rose' },
        C4: { ro: 'C4 • Cazuri Limită & Limbaj Cartografic', en: 'C4 • Edge Cases & Cartographic Language', color: 'amber' },
        C5: { ro: 'C5 • Cronostratigrafie & Polaritate', en: 'C5 • Chronostratigraphy & Polarity', color: 'emerald' },
        C6: { ro: 'C6 • Geometrie Proiectivă & Topografie', en: 'C6 • Projective Geometry & Topography', color: 'violet' }
    };

    const SUS_ITEMS = [
        { ro: '1. Cred că aș dori să folosesc această aplicație frecvent.', en: '1. I think that I would like to use this system frequently.' },
        { ro: '2. Am găsit aplicația inutil de complexă.', en: '2. I found the system unnecessarily complex.' },
        { ro: '3. Am considerat aplicația ușor de utilizat.', en: '3. I thought the system was easy to use.' },
        { ro: '4. Cred că aș avea nevoie de sprijin tehnic pentru a putea utiliza această aplicație.', en: '4. I think that I would need the support of a technical person to be able to use this system.' },
        { ro: '5. Am constatat că diversele funcții ale aplicației sunt bine integrate.', en: '5. I found the various functions in this system were well integrated.' },
        { ro: '6. Am considerat că există prea multe inconsecvențe în aplicație.', en: '6. I thought there was too much inconsistency in this system.' },
        { ro: '7. Îmi imaginez că majoritatea oamenilor ar învăța să folosească aplicația foarte rapid.', en: '7. I would imagine that most people would learn to use this system very quickly.' },
        { ro: '8. Am găsit aplicația foarte greoaie / incomodă de utilizat.', en: '8. I found the system very cumbersome to use.' },
        { ro: '9. M-am simțit foarte încrezător(oare) folosind aplicația.', en: '9. I felt very confident using the system.' },
        { ro: '10. A trebuit să învăț multe lucruri înainte să pot lucra efectiv cu aplicația.', en: '10. I needed to learn a lot of things before I could get going with this system.' }
    ];

    /**
     * 18-Item Isometric Pre-Test & Post-Test Bank (6 Constructs × 3 Items, Bilingual RO & EN).
     * Canonical `correct` is 0..3; options are deterministically shuffled at runtime per user & item.
     */
    const QUESTION_BANK = [
        // ==================== C1: 2D–3D Correlation & Erosion ====================
        {
            id: 'Q01',
            construct: 'C1',
            pre: {
                ro: {
                    stem: 'Pe o hartă geologică, limita dintre două formațiuni sedimentare înclinate reprezintă în spațiul 3D:',
                    options: [
                        'Intersecția unui plan (sau suprafețe) geologic 3D înclinat cu suprafața topografică actuală',
                        'O linie strict verticală care separă două coloane de roci fără înclinare în adâncime',
                        'Doar limita exterioară a unui depozit aluvionar de suprafață gros de 1–2 m',
                        'O curbă de nivel topografică care nu depinde de geometria stratelor din adâncime'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On a geological map, the boundary between two dipping sedimentary formations represents in 3D space:',
                    options: [
                        'The intersection of an inclined 3D geological surface with the present topographic surface',
                        'A strictly vertical wall separating two rock columns with no subsurface inclination',
                        'Only the outer edge of a 1–2 m thick surficial alluvial cover',
                        'A topographic contour line independent of subsurface bed geometry'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Pentru a proiecta corect în adâncime (într-o secțiune geologică) un contact cartat la suprafață pe hartă, trebuie să proiectezi limita:',
                    options: [
                        'De-a lungul direcției și unghiului de înclinare ale suprafeței stratigrafice 3D, raportat la profilul topografic',
                        'Strict vertical în jos de la linia trasată pe hartă, indiferent de înclinarea stratului',
                        'Întotdeauna orizontal, paralel cu baza secțiunii geologice',
                        'Doar prin unirea cotelor maxime ale versanților, ignorând poziția contactului în văi'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'To accurately project a mapped surface formation contact into a subsurface geological cross-section, you must project the boundary:',
                    options: [
                        'Along the 3D stratigraphic surface dip direction and dip angle relative to the topographic profile',
                        'Straight down vertically from its map trace regardless of bed inclination',
                        'Always horizontally parallel to the base of the cross-section',
                        'Simply by connecting ridge crests while ignoring where the contact crosses valleys'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q02',
            construct: 'C1',
            pre: {
                ro: {
                    stem: 'Dacă un bloc cu strate monoclinal înclinate este erodat la două niveluri diferite (eroziune superficială vs. eroziune profundă), ce se întâmplă cu structura geologică?',
                    options: [
                        'Modelul aflorimentelor pe hartă se deplasează lateral, dar direcția și unghiul de înclinare ale stratelor rămân neschimbate',
                        'Unghiul de înclinare al stratelor se modifică proporțional cu adâncimea eroziunii',
                        'Stratele devin automat orizontale odată ce eroziunea depășește 50% din bloc',
                        'Direcția stratelor se rotește cu 90° la fiecare nivel nou de peneplanizare'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'If a block of monoclinally dipping strata is eroded to two different levels (shallow vs. deep erosion), what happens to the underlying geological structure?',
                    options: [
                        'The map outcrop bands shift laterally, while the true strike and dip of the beds remain unchanged',
                        'The dip angle of the strata changes proportionally with erosion depth',
                        'The beds automatically flatten to horizontal once erosion exceeds 50% of the block',
                        'The strike rotates by 90° at every deeper peneplanation level'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Două hărți geologice reprezintă același anticlinal drept erodat la două adâncimi diferite. Cum diferă banda centrală (nucleul) a anticlinalului pe harta cu eroziune mai profundă?',
                    options: [
                        'Banda centrală expune strate mai vechi și devine mai lată pe măsură ce eroziunea taie mai adânc în nucleu',
                        'Banda centrală dispare complet și este înlocuită de strate mai noi fără a schimba forma benzilor',
                        'Banda centrală rămâne identică ca lățime și vârstă, indiferent de cât de adânc taie eroziunea',
                        'Flancurile anticlinalului își inversează sensul de înclinare de la divergent la convergent'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Two geological maps show the same upright anticline eroded to two different depths. How does the central core band appear on the more deeply eroded map?',
                    options: [
                        'The core exposes older strata and widens as erosion cuts deeper into the anticlinal hinge',
                        'The core disappears and is replaced by younger strata without changing outcrop width',
                        'The core band remains identical in width and age regardless of erosion depth',
                        'The fold limbs reverse from divergent dips to convergent dips'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q03',
            construct: 'C1',
            pre: {
                ro: {
                    stem: 'Conform Regulii V-urilor, un strat care înclină spre AVAL cu un unghi mai mare decât panta văii formează pe hartă:',
                    options: [
                        'Un „V” orientat spre AVAL în lungul văii și un „V” orientat spre AMONTE (în sens opus) pe interfluvii/creste',
                        'Un „V” orientat spre AMONTE atât în vale, cât și pe interfluvii',
                        'O linie dreaptă perfectă, complet neafectată de văi sau creste',
                        'Contururi închise strict paralele cu curbele de nivel'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'According to the Rule of V\'s, a stratum dipping DOWNSTREAM more steeply than the valley gradient forms on a geological map:',
                    options: [
                        'A "V" pointing DOWNSTREAM inside the valley and a "V" pointing UPSTREAM (opposite) across interfluves/ridges',
                        'A "V" pointing UPSTREAM in both the valley and on interfluves',
                        'A perfectly straight trace completely unaffected by valleys or ridges',
                        'Closed outcrop rings strictly parallel to topographic contour lines'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Pe o hartă geologică cu relief accentuat, contactul unui strat formează un „V” cu vârful spre AMONTE pe o creastă (interfluviu) și un „V” cu vârful spre AVAL în valea alăturată. Ce indică acest tipar?',
                    options: [
                        'Stratul înclină spre AVAL cu un unghi de înclinare mai mare decât panta longitudinală a văii',
                        'Stratul înclină spre AMONTE (în sens opus curgerii râului)',
                        'Stratul este perfect orizontal (0°)',
                        'Stratul este strict vertical (90°)'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On a geological map with incised topography, a formation contact forms a "V" pointing UPSTREAM on a ridge (interfluve) and a "V" pointing DOWNSTREAM in the adjacent stream valley. What does this indicate?',
                    options: [
                        'The bed dips DOWNSTREAM at an angle steeper than the stream valley gradient',
                        'The bed dips UPSTREAM (opposite to stream flow)',
                        'The bed is perfectly horizontal (0°)',
                        'The bed is strictly vertical (90°)'
                    ],
                    correct: 0
                }
            }
        },

        // ==================== C2: Fold Geometry & Evolution ====================
        {
            id: 'Q04',
            construct: 'C2',
            pre: {
                ro: {
                    stem: 'Pe o hartă geologică cu strate cutate erodate, observi două flancuri ale aceleiași formațiuni ale căror simboluri de înclinare (⊤) sunt CONVERGENTE (înclină unul spre celălalt către ax). Ce structură este?',
                    options: [
                        'Un sinclinal (cu strate mai noi în zona axială, în succesiune normală)',
                        'Un anticlinal (cu strate mai vechi în zona axială)',
                        'O falie de decroșare pur orizontală',
                        'O structură strict tabulară orizontală'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On an eroded geological map of folded strata, two limbs of the same formation show CONVERGENT dip symbols (⊤ pointing toward each other across the axis). What structure is this?',
                    options: [
                        'A syncline (with younger strata in the core under normal stratigraphic polarity)',
                        'An anticline (with older strata in the core)',
                        'A pure horizontal strike-slip fault',
                        'A flat-lying horizontal tabular sequence'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Dacă pe ambele părți ale unui ax de cută simbolurile de înclinare (⊤) sunt DIVERGENTE (înclină în sensuri opuse, depărtându-se de ax), iar în ax aflorează formațiuni mai vechi, structura este:',
                    options: [
                        'Un anticlinal',
                        'Un sinclinal',
                        'Un graben extensiv cu strate orizontale',
                        'Un bazin sedimentar neformat'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'If dip symbols (⊤) on both sides of a fold axis are DIVERGENT (dipping away from the axis in opposite directions) and older formations crop out along the axis, the structure is:',
                    options: [
                        'An anticline',
                        'A syncline',
                        'An extensional graben in horizontal beds',
                        'An undeformed sedimentary basin'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q05',
            construct: 'C2',
            pre: {
                ro: {
                    stem: 'Pe flancul răsturnat (invers) al unei cute deversate sau culcate, ce particularitate apare la suprafață?',
                    options: [
                        'Ambele flancuri înclină în aceeași direcție la suprafață, iar flancul răsturnat prezintă succesiune stratigrafică inversată (mai vechi peste mai nou)',
                        'Flancul răsturnat devine obligatoriu orizontal și păstrează succesiunea normală',
                        'Stratele din flancul răsturnat dispar prin dizolvare chimică și nu mai pot fi cartate',
                        'Flancurile rămân simetrice și divergente cu unghiuri egale de sens opus'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On the overturned limb of an overturned or recumbent fold, what characteristic appears at the surface?',
                    options: [
                        'Both limbs dip in the same direction at the surface, and the overturned limb exhibits inverted stratigraphic order (older over younger)',
                        'The overturned limb becomes strictly horizontal while keeping normal stratigraphic order',
                        'Strata on the overturned limb dissolve away and cannot be mapped',
                        'Both limbs remain symmetric and dip symmetrically in opposite directions'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Un foraj vertical care străbate complet o cută răsturnată (deversată/culcată) va întâlni:',
                    options: [
                        'Repetarea acelorași formațiuni, cu o secțiune în polaritate normală și o secțiune inversată pe flancul răsturnat',
                        'O succesiune monotonă fără nicio repetare, identică cu stratele orizontale',
                        'Doar falii normale cu omiterea tuturor formațiunilor din nucleu',
                        'Aceeași vârstă cronostratigrafică pe întreaga lungime a forajului'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'A vertical borehole drilled completely through an overturned or recumbent fold will encounter:',
                    options: [
                        'Repeated formations, including both a right-way-up section and an inverted stratigraphic section on the overturned limb',
                        'A monotonic succession with no repetition, identical to horizontal beds',
                        'Only stratigraphic omissions removing all core formations',
                        'The exact same chronostratigraphic age throughout the entire borehole'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q06',
            construct: 'C2',
            pre: {
                ro: {
                    stem: 'În timpul unei compresiuni tectonice progresive a unei stive sedimentare, care este succesiunea evolutivă tipică de deformare?',
                    options: [
                        'Deformare ductilă inițială (cutare progresivă) urmată de rupere casantă (falie inversă / șariaj) odată cu depășirea limitei de rezistență',
                        'Falii normale extensive urmate de revenirea elastică a stratelor la orizontalitate',
                        'Fracturare de decroșare urmată de topirea completă a tuturor stratelor sedimentare',
                        'Eroziune glaciară urmată de depunerea spontană a unui anticlinal fără stres tectonic'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'During progressive tectonic compression of a sedimentary succession, what is the typical evolutionary deformation sequence?',
                    options: [
                        'Initial ductile folding followed by brittle reverse/thrust faulting once the rock yield strength is exceeded',
                        'Extensional normal faulting followed by elastic return to perfectly horizontal beds',
                        'Pure strike-slip fracturing followed by complete melting of all sedimentary layers',
                        'Surface erosion directly generating an anticline without any tectonic stress'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Care factori fizici controlează tranziția dintre comportamentul casant (faliere) și cel ductil (cutare) al rocilor din scoarță?',
                    options: [
                        'Competența litologică, adâncimea (presiunea de confinare), temperatura, fluidele și rata de deformare',
                        'Doar culoarea rocii de pe harta geologică și direcția vântului dominant',
                        'Exclusiv grosimea solului de la suprafață și debitul râurilor',
                        'Numai vârsta cronostratigrafică absolută, indiferent de presiune și temperatură'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Which physical factors control the brittle-to-ductile transition between fracturing (faulting) and folding in crustal rocks?',
                    options: [
                        'Rock competency/lithology, depth (confining pressure), temperature, pore fluids, and strain rate',
                        'Only the rock\'s geological map color and prevailing wind direction',
                        'Exclusively surface soil thickness and river discharge',
                        'Only absolute chronostratigraphic age, independent of pressure and temperature'
                    ],
                    correct: 0
                }
            }
        },

        // ==================== C3: Fault Mechanics & Kinematics ====================
        {
            id: 'Q07',
            construct: 'C3',
            pre: {
                ro: {
                    stem: 'Din punct de vedere fizic și structural, ce este un plan de falie?',
                    options: [
                        'O discontinuitate mecanică (fractură) cu deplasare relativă între două blocuri, adesea însoțită de brecie de falie, argilă de frecare sau milonite — nu un strat sedimentar',
                        'Un strat sedimentar subțire de culoare roșie depus simultan cu rocile înconjurătoare',
                        'O limită de eroziune orizontală care separă două pachete fără deplasare',
                        'Un filon magmatic care nu produce niciun decalaj al stratelor traversate'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Physically and structurally, what is a fault plane?',
                    options: [
                        'A mechanical fracture/discontinuity with relative block displacement (optionally containing fault breccia, gouge, or mylonite) — not a stratigraphic bed',
                        'A thin red sedimentary bed deposited conformably with the surrounding strata',
                        'A horizontal erosional unconformity with zero block displacement',
                        'An igneous dike that never offsets the strata it cuts'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'De ce linia roșie/îngroșată a unei falii pe o hartă sau secțiune geologică NU este trecută în coloana stratigrafică ca formațiune de rocă?',
                    options: [
                        'Deoarece reprezintă o suprafață structurală de ruptură care taie și decalează formațiunile, nu o unitate stratigrafică depusă într-un interval de timp geologic',
                        'Deoarece faliile există doar pe hărțile topografice și nu pătrund în adâncime',
                        'Deoarece toate faliile au aceeași vârstă cu cel mai vechi strat din bazin',
                        'Deoarece brecia de falie nu poate fi observată niciodată pe teren'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Why is a fault line on a geological map or cross-section NOT listed as a sedimentary rock unit inside a stratigraphic column?',
                    options: [
                        'Because it is a structural discontinuity that cuts and offsets rock units rather than a depositional layer formed during a geological time interval',
                        'Because faults exist only on surface topographic maps and do not extend underground',
                        'Because all faults share the exact same age as the oldest basement stratum',
                        'Because fault breccia or slickensides can never be observed in outcrops'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q08',
            construct: 'C3',
            pre: {
                ro: {
                    stem: 'Într-un foraj vertical care traversează o falie INVERSĂ (sau un plan de șariaj), ce anomalie stratigrafică este diagnostică?',
                    options: [
                        'Repetarea stratigrafică și apariția unor formațiuni mai vechi peste formațiuni mai noi',
                        'Omiterea (lipsa) unor strate fără nicio repetare în profilul de foraj',
                        'Dispariția completă a oricărei înclinări a stratelor de sub falie',
                        'Apariția automată a unei discordanțe erozive fără deplasare tectonică'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'In a vertical borehole intersecting a REVERSE fault (or thrust plane), which stratigraphic anomaly is diagnostic?',
                    options: [
                        'Stratigraphic repetition placing older formations structurally on top of younger formations',
                        'Stratigraphic omission (missing beds) with no repeated intervals',
                        'Complete flattening of all beds below the fault plane',
                        'An erosional unconformity with zero tectonic displacement'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Un foraj vertical străbate o falie NORMALĂ cu înclinare de 60° într-o stivă de strate orizontale. Ce efect produce falia în coloana forajului?',
                    options: [
                        'Omisiune stratigrafică (lipsa unui interval de strate care este „sărit” la traversarea planului de falie)',
                        'Repetarea dublă a stratului din acoperiș (mai vechi peste mai nou)',
                        'Îngroșarea tectonică aparentă a tuturor stratelor cu exact 100%',
                        'Inversarea completă a vârstei tuturor formațiunilor de la suprafață până la bază'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'A vertical borehole intersects a 60°-dipping NORMAL fault cutting horizontal strata. What effect does this produce in the borehole log?',
                    options: [
                        'Stratigraphic omission (missing section where beds are cut out across the fault plane)',
                        'Stratigraphic repetition placing older beds above younger beds',
                        'Apparent doubling of every layer\'s thickness by exactly 100%',
                        'Complete inversion of stratigraphic age from surface to total depth'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q09',
            construct: 'C3',
            pre: {
                ro: {
                    stem: 'Ce regim tectonic de stres generează asocierea tipică de cute, falii inverse și pânze de șariaj?',
                    options: [
                        'Compresiune crustală (scurtare orizontală care împinge blocurile unul spre celălalt)',
                        'Extensie crustală (alungire care desparte blocurile și coboară acoperișul gravitațional)',
                        'Sedimentare liniștită fără niciun stres tectonic orizontal',
                        'Compactare diagenetică pur verticală în bazine nedeformate'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Which tectonic stress regime produces the characteristic association of folds, reverse faults, and thrust nappes?',
                    options: [
                        'Crustal compression (horizontal shortening pushing rock blocks together)',
                        'Crustal extension (horizontal stretching pulling blocks apart)',
                        'Quiescent sedimentation with zero horizontal tectonic stress',
                        'Purely vertical diagenetic compaction in undeformed basins'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'În regim de EXTENSIE crustală (ex. bazine de rift și grabene), cum se deplasează compartimentul acoperiș (hanging wall) al unei falii normale?',
                    options: [
                        'Coboară în jos pe planul de falie față de culcuș (footwall), acomodând alungirea scoarței',
                        'Urcă peste culcuș, producând scurtare crustală și repetare stratigrafică',
                        'Se deplasează exclusiv orizontal fără nicio componentă verticală',
                        'Rămâne imobil în timp ce planul de falie dispare prin cutare izoclinală'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Under crustal EXTENSION (e.g., rift basins and grabens), how does the hanging wall move along a normal fault?',
                    options: [
                        'It drops downward relative to the footwall along the fault plane, accommodating crustal stretching',
                        'It moves upward over the footwall, causing crustal shortening and bed repetition',
                        'It moves purely horizontally with zero vertical throw',
                        'It remains fixed while the fault plane transforms into an isoclinal fold'
                    ],
                    correct: 0
                }
            }
        },

        // ==================== C4: Edge Cases & Cartographic Language ====================
        {
            id: 'Q10',
            construct: 'C4',
            pre: {
                ro: {
                    stem: 'Pe măsură ce înclinarea unei falii se apropie de 90° (falie subverticală, 80°–90°), ce dificultate geometrică apare în clasificarea ei?',
                    options: [
                        'Distincția dintre acoperiș (hanging wall) și culcuș (footwall) devine ambiguă sau dispare la 90°, necesitând identificarea blocului ridicat/coborât sau a mișcării laterale',
                        'Falia devine automat o pânză de șariaj cu săritură orizontală kilometrică',
                        'Falia nu mai poate avea deplasare verticală în niciun regim tectonic',
                        'Urma faliei pe hartă devine întotdeauna un cerc închis paralel cu curbele de nivel'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'As a fault\'s dip approaches 90° (subvertical fault, 80°–90°), what geometric ambiguity arises in classifying it?',
                    options: [
                        'The hanging-wall vs. footwall distinction becomes ambiguous and disappears at 90°, requiring upthrown/downthrown or lateral-slip markers',
                        'The fault automatically becomes a low-angle thrust nappe',
                        'The fault can no longer accommodate any vertical throw',
                        'Its map trace always becomes a closed ring parallel to topographic contours'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'De ce faliile verticale sau subverticale (85°–90°) sunt dificil de interceptat prin foraje verticale standard?',
                    options: [
                        'Deoarece traiectoria verticală a forajului este aproape paralelă cu planul faliei, fiind necesare markeri de suprafață, seismica 3D sau foraje înclinate',
                        'Deoarece rocile de lângă faliile verticale nu pot fi forate mecanic',
                        'Deoarece faliile verticale nu taie niciodată stratele sedimentare de la suprafață',
                        'Deoarece faliile verticale nu modifică poziția niciunui reper geologic'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Why are vertical or subvertical faults (85°–90°) poorly sampled by standard vertical boreholes?',
                    options: [
                        'Because a vertical borehole runs nearly parallel to the fault plane, so detection relies on surface/horizontal markers, seismic data, or deviated drilling',
                        'Because rocks near vertical faults are impossible to drill mechanically',
                        'Because vertical faults never reach the topographic surface',
                        'Because vertical faults never offset any geological markers'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q11',
            construct: 'C4',
            pre: {
                ro: {
                    stem: 'O falie de DECROȘARE pură (strike-slip, săritură verticală = 0) taie strate perfect orizontale. Cum apare aceasta într-o secțiune verticală perpendiculară pe falie față de o hartă geologică?',
                    options: [
                        'În secțiunea verticală nu se observă decalaj vertical al stratelor orizontale, dar în hartă (plan orizontal) reperele verticale/oblice sau văile sunt clar decalate lateral',
                        'În secțiunea verticală produce o repetare masivă a stratelor, iar în hartă este complet invizibilă',
                        'Este invizibilă atât în secțiune, cât și pe hartă indiferent de reperele existente',
                        'Transformă stratele orizontale într-un anticlinal simetric vizibil doar în secțiune'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'A pure STRIKE-SLIP fault (zero vertical throw) cuts perfectly horizontal strata. How does it appear in a perpendicular vertical cross-section compared with map view?',
                    options: [
                        'It shows no vertical bed offset in the vertical cross-section, whereas map view clearly reveals lateral offset of vertical/oblique markers or valleys',
                        'It produces massive vertical bed repetition in cross-section while remaining invisible in map view',
                        'It is completely invisible in both cross-section and map view regardless of markers',
                        'It converts the horizontal beds into a symmetric anticline visible only in cross-section'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Pe o hartă geologică, un filon vertical și o creastă sunt deplasate spre DREAPTA atunci când privești peste linia de falie, în timp ce secțiunea verticală nu arată săritură verticală. Ce tip de falie este?',
                    options: [
                        'Falie de decroșare dextră (right-lateral strike-slip)',
                        'Falie de decroșare senestră (left-lateral strike-slip)',
                        'Falie normală pur verticală',
                        'Șariaj orizontal cu săritură inversă'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On a geological map, a vertical dike and ridge are offset to the RIGHT when looking across the fault trace, while a vertical cross-section shows zero vertical throw. What fault type is this?',
                    options: [
                        'A dextral (right-lateral) strike-slip fault',
                        'A sinistral (left-lateral) strike-slip fault',
                        'A pure dip-slip normal fault',
                        'A low-angle reverse thrust fault'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q12',
            construct: 'C4',
            pre: {
                ro: {
                    stem: 'Pe o hartă geologică standard (CGMW/IUGS sau IGR), ce codifică în principal CULORILE și ce codifică SEMNELE CONVENȚIONALE / HAȘURILE?',
                    options: [
                        'Culorile indică vârsta cronostratigrafică a formațiunilor, iar hașurile și semnele convenționale indică litologia/petrografia și elementele structurale (falii, cute, poziții de strate)',
                        'Culorile indică exclusiv altitudinea topografică, iar hașurile indică vârsta absolută în Ma',
                        'Culorile indică tipul de rocă (ex. galben = calcar), iar faliile nu au semne convenționale',
                        'Culorile și hașurile sunt alese aleatoriu doar pentru contrast estetic'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On a standard geological map (CGMW/IUGS or national survey), what is primarily encoded by COLORS versus CONVENTIONAL SYMBOLS / HATCHINGS?',
                    options: [
                        'Colors encode chronostratigraphic age, while hatchings and conventional symbols encode lithology/petrography and structural features (faults, folds, bedding attitudes)',
                        'Colors encode topographic elevation only, while hatchings encode absolute age in Ma',
                        'Colors encode rock lithology (e.g., yellow = limestone), and faults have no standard symbols',
                        'Both colors and hatchings are chosen arbitrarily purely for visual contrast'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'De ce două formațiuni sedimentare diferite (de exemplu, un calcar și o gresie) depuse în același etaj geologic (ex. Jurasic) apar pe harta geologică în aceeași culoare de fond, dar cu modele grafice diferite?',
                    options: [
                        'Deoarece culoarea standard reprezintă vârsta cronostratigrafică comună (Jurasic), iar hașura/semnul litologic diferențiază tipul petrografic (calcar vs. gresie)',
                        'Deoarece ambele au aceeași permeabilitate și aceeași rezistență mecanică',
                        'Deoarece pe hărțile geologice nu există culori distincte pentru perioade diferite',
                        'Deoarece modelul grafic indică direcția de curgere a râurilor din zonă'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Why do two different rock formations (e.g., a limestone and a sandstone) deposited during the same geological period (e.g., Jurassic) share the same background map color with different pattern fills?',
                    options: [
                        'Because the standard map color encodes their shared chronostratigraphic age (Jurassic), while the lithological pattern distinguishes rock type (limestone vs. sandstone)',
                        'Because both rocks have identical permeability and mechanical strength',
                        'Because geological maps do not assign distinct colors to different geological periods',
                        'Because the hatching pattern indicates local stream flow direction'
                    ],
                    correct: 0
                }
            }
        },

        // ==================== C5: Chronostratigraphy & Polarity ====================
        {
            id: 'Q13',
            construct: 'C5',
            pre: {
                ro: {
                    stem: 'Conform principiului superpoziției (Steno), într-o succesiune sedimentară normală stratele mai noi stau peste cele mai vechi. Ce indică identificarea unor roci MAI VECHI peste roci MAI NOI?',
                    options: [
                        'O anomalie de polaritate produsă de inversiune tectonică (falie inversă, pânză de șariaj, flanc de cută răsturnată) sau alunecare gravitațională',
                        'O succesiune sedimentară complet nedeformată, tipică platformelor stabile',
                        'Doar o variație laterală de facies în interiorul aceluiași etaj',
                        'O eroziune fluvială normală fără implicarea niciunei forțe tectonice sau gravitaționale'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'By Steno\'s Principle of Superposition, younger beds normally overlie older beds. What does finding OLDER rocks overlying YOUNGER rocks indicate?',
                    options: [
                        'A polarity anomaly caused by tectonic inversion (reverse fault, thrust nappe, overturned fold limb) or gravitational sliding',
                        'A completely undeformed sedimentary succession typical of stable cratons',
                        'Simply a lateral facies transition within the exact same stage',
                        'Normal fluvial valley erosion with no tectonic or gravitational process'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Analiza biostratigrafică a carotelor dintr-un foraj vertical arată că formațiuni cretacice (100 Ma) stau direct deasupra unor formațiuni miocene (15 Ma). Care este diagnosticul corect?',
                    options: [
                        'Inversiune stratigrafică anormală (șariaj, falie inversă majoră, flanc răsturnat sau olistolit gravitațional), nu o depunere normală',
                        'Succesiune concordantă normală care respectă principiul superpoziției',
                        'O lacună de sedimentare simplă fără mișcare tectonică',
                        'O eroare inevitabilă de culoare pe scara cronostratigrafică ICS'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Biostratigraphic core analysis from a vertical borehole reveals Cretaceous beds (100 Ma) sitting directly on top of Miocene beds (15 Ma). What is the correct geological diagnosis?',
                    options: [
                        'An anomalous stratigraphic inversion (thrust nappe, reverse fault, overturned fold limb, or gravity slide), not normal deposition',
                        'A normal conformable succession obeying Steno\'s Principle of Superposition',
                        'A simple erosional hiatus with zero tectonic or gravitational displacement',
                        'A routine color discrepancy in the ICS chronostratigraphic chart'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q14',
            construct: 'C5',
            pre: {
                ro: {
                    stem: 'Care este relația dintre etajele Scării Cronostratigrafice Internaționale (IUGS/ICS) și etajele regionale (ex. Badenian, Sarmatian, Dacian din Paratethys)?',
                    options: [
                        'Etajele ICS oferă cadrul global standardizat (cu limite GSSP), iar etajele regionale Paratethys reflectă bazine endemice locale care se corelează cu intervale ICS echivalente',
                        'Etajele regionale Paratethys înlocuiesc complet scara ICS la nivel planetar',
                        'Etajele ICS și cele regionale nu pot fi corelate cronologic între ele',
                        'Etajele Paratethys reprezintă doar roci magmatice, iar etajele ICS doar roci sedimentare'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'What is the relationship between International Chronostratigraphic Chart (IUGS/ICS) stages and regional stages (e.g., Badenian, Sarmatian, Dacian of the Paratethys)?',
                    options: [
                        'ICS stages provide the global standardized framework (GSSP boundaries), while regional Paratethys stages capture endemic local basins correlated to equivalent ICS intervals',
                        'Regional Paratethys stages completely replace the global ICS chart worldwide',
                        'ICS and regional stages cannot be chronologically correlated with each other',
                        'Paratethys stages apply only to igneous rocks, whereas ICS stages apply only to sedimentary rocks'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Când citești o hartă geologică din România cu etaje regionale precum „Sarmatian” sau „Badenian”, cum le integrezi într-un studiu internațional folosind Atlasul Stratigrafic?',
                    options: [
                        'Le corelezi cu intervalele ICS echivalente din Miocen (ex. Langhian–Serravallian) păstrând atât vârsta numerică (Ma), cât și echivalența regională',
                        'Le tratezi ca fiind automat mai vechi decât întregul Mezozoic',
                        'Elimini complet vârstele numerice în Ma, deoarece etajele regionale nu au calibrare',
                        'Le asignezi aleatoriu oricărei ere din Precambrian'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'When reading a Romanian geological map showing regional stages such as "Sarmatian" or "Badenian", how do you integrate them into an international study using the Stratigraphy Atlas?',
                    options: [
                        'Correlate them to their equivalent global ICS Miocene intervals (e.g., Langhian–Serravallian) while preserving calibrated Ma bounds and regional context',
                        'Treat them as automatically older than the entire Mesozoic Era',
                        'Omit all numerical ages in Ma because regional stages have no time calibration',
                        'Assign them arbitrarily to any Precambrian eon'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q15',
            construct: 'C5',
            pre: {
                ro: {
                    stem: 'Cum sunt ordonate vertical formațiunile sedimentare în legenda unei hărți geologice standard?',
                    options: [
                        'Cronostratigrafic, întotdeauna cu cele mai NOI formațiuni sus (vârf) și cele mai VECHI jos (bază)',
                        'Alfabetic după denumirea rocii, indiferent de vârstă',
                        'Cu cele mai vechi formațiuni sus și cele mai noi la bază',
                        'După suprafața ocupată pe hartă (de la cea mai extinsă la cea mai mică)'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'How are sedimentary formations vertically ordered in a standard geological map legend?',
                    options: [
                        'Chronostratigraphically, always with the YOUNGEST formations at the top and the OLDEST at the base',
                        'Alphabetically by rock name, regardless of geological age',
                        'With the oldest formations at the top and the youngest at the base',
                        'By map outcrop area, from largest polygon to smallest polygon'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Pe o hartă cu benzi paralele cutate, banda din axul unei cute corespunde primei căsuțe de SUS din legenda hărții, iar flancurile corespund căsuțelor de mai JOS. Ce structură identifici doar din legendă?',
                    options: [
                        'Un sinclinal (cele mai noi strate din vârful legendei ocupă nucleul cutei)',
                        'Un anticlinal (cele mai vechi strate ocupă nucleul cutei)',
                        'Un dom granitic intruziv fără strate sedimentare',
                        'O falie de decroșare fără cutare'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On a map of parallel folded bands, the central axial band matches the TOP box of the standard map legend while the outer flanks match lower boxes. What structure can you diagnose from the legend alone?',
                    options: [
                        'A syncline (the youngest strata from the top of the legend occupy the fold core)',
                        'An anticline (the oldest strata occupy the fold core)',
                        'An intrusive granitic dome with no sedimentary cover',
                        'An unfolded pure strike-slip fault'
                    ],
                    correct: 0
                }
            }
        },

        // ==================== C6: Projective Geometry & Topography ====================
        {
            id: 'Q16',
            construct: 'C6',
            pre: {
                ro: {
                    stem: 'O cută cilindrică cu ax orizontal orientat N–S este tăiată de două secțiuni verticale ortogonale: una transversală (V–E, perpendiculară pe ax) și una longitudinală (N–S, paralelă cu axul). Cum apar stratele în cele două secțiuni?',
                    options: [
                        'Secțiunea transversală arată înclinarea adevărată a flancurilor (geometria cutată), iar secțiunea longitudinală arată benzi orizontale (înclinare aparentă 0°)',
                        'Ambele secțiuni arată exact aceeași geometrie de cută cu aceeași înclinare',
                        'Secțiunea longitudinală arată înclinarea adevărată maximă, iar cea transversală arată benzi orizontale',
                        'În ambele secțiuni stratele apar strict verticale (90°)'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'A cylindrical fold with a horizontal N–S axis is sliced by two orthogonal vertical sections: a transverse section (W–E, perpendicular to axis) and a longitudinal section (N–S, parallel to axis). How do the beds appear?',
                    options: [
                        'The transverse section shows true limb dip (folded profile), whereas the longitudinal section shows horizontal bands (0° apparent dip)',
                        'Both orthogonal sections show the exact same folded profile and identical dip angles',
                        'The longitudinal section shows maximum true dip while the transverse section shows horizontal bands',
                        'Beds appear strictly vertical (90°) in both sections'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'De ce o secțiune geologică trasată oblic sau paralel cu direcția (strike-ul) stratelor afișează întotdeauna o înclinare APARENTĂ mai mică decât înclinarea ADEVĂRATĂ?',
                    options: [
                        'Deoarece tan(α_aparent) = tan(θ_adevărat) · sin(β), unde β < 90° este unghiul dintre linia secțiunii și direcția stratului (devenind 0° când secțiunea e paralelă cu direcția)',
                        'Deoarece stratele își reduc fizic panta ori de câte ori sunt tăiate oblic',
                        'Deoarece eroziunea șterge înclinarea reală pe direcțiile oblice',
                        'Deoarece scara verticală a hărților geologice este întotdeauna inversată pe secțiuni oblice'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Why does a geological cross-section drawn obliquely or parallel to bed strike always display an APPARENT dip smaller than the TRUE dip?',
                    options: [
                        'Because tan(α_apparent) = tan(θ_true) · sin(β), where β < 90° is the angle between section line and strike (reaching 0° when parallel to strike)',
                        'Because rock beds physically flatten whenever sliced obliquely',
                        'Because surface erosion erases true inclination along oblique directions',
                        'Because vertical scale is always inverted on oblique cross-sections'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q17',
            construct: 'C6',
            pre: {
                ro: {
                    stem: 'Pe un teren perfect plan (orizontal), compară două strate cu aceeași grosime reală: Stratul A înclină slab (10°), iar Stratul B înclină abrupt (75°). Cum apar benzile lor de aflorare pe hartă?',
                    options: [
                        'Stratul A (înclinare mică) produce o bandă de aflorare mult mai LATĂ decât Stratul B (înclinare mare)',
                        'Stratul B (înclinare mare) produce o bandă de aflorare mult mai lată decât Stratul A',
                        'Ambele strate au exact aceeași lățime de aflorare pe hartă, egală cu grosimea reală',
                        'Stratul A nu poate aflora deloc pe un teren orizontal'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'On perfectly flat horizontal terrain, compare two beds of equal true thickness: Bed A dips gently (10°) and Bed B dips steeply (75°). How do their map outcrop bands compare?',
                    options: [
                        'Bed A (gentle dip) produces a much WIDER outcrop band than Bed B (steep dip)',
                        'Bed B (steep dip) produces a much wider outcrop band than Bed A',
                        'Both beds produce the exact same map width equal to their true thickness',
                        'Bed A cannot crop out on flat horizontal terrain'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'De ce lățimea unei benzi de aflorare măsurată pe o hartă geologică NU poate fi echivalată direct cu grosimea stratigrafică reală fără a cunoaște înclinarea stratului (și panta terenului)?',
                    options: [
                        'Deoarece pe teren plan lățimea de aflorare W = T / sin(θ): un strat subțire ușor înclinat poate părea foarte lat, iar un strat gros abrupt poate părea îngust',
                        'Deoarece grosimea stratigrafică reală este întotdeauna exact dublul lățimii de pe hartă',
                        'Deoarece lățimea de aflorare depinde doar de culoarea stratului din legendă',
                        'Deoarece grosimea reală poate fi egală cu lățimea de aflorare doar la strate perfect orizontale (0°)'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'Why can\'t the map outcrop width of a formation be equated directly to its true stratigraphic thickness without knowing bed dip (and terrain slope)?',
                    options: [
                        'Because on flat terrain outcrop width W = T / sin(θ): a gently dipping thin bed yields a wide band, whereas a steeply dipping thick bed yields a narrow band',
                        'Because true stratigraphic thickness is always exactly twice the map outcrop width',
                        'Because outcrop width depends only on the formation\'s legend color',
                        'Because true thickness equals map outcrop width only when beds are perfectly horizontal (0°)'
                    ],
                    correct: 0
                }
            }
        },
        {
            id: 'Q18',
            construct: 'C6',
            pre: {
                ro: {
                    stem: 'Într-o vale adâncă (depresiune topografică) aflorează roci mai vechi flancate de strate mai noi ale căror înclinări sunt divergente (înclină spre versanți, depărtându-se de vale). Ce demonstrează această situație?',
                    options: [
                        'Este o inversiune de relief (vale anticlinală erodată): topografia singură nu definește un anticlinal sau un sinclinal, ci geometria stratelor și distribuția vârstelor',
                        'Orice vale topografică este în mod obligatoriu un sinclinal structural',
                        'Stratele au suferit obligatoriu o falie normală fără nicio cutare',
                        'Relieful actual coincide întotdeauna cu forma originală a cutelor tectonice'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'In a deep topographic valley, older rocks crop out flanked by younger strata whose dips diverge outward into the valley walls. What does this demonstrate?',
                    options: [
                        'Relief inversion (an eroded anticlinal valley): topography alone does not define anticline vs. syncline—limb dips and age relationships do',
                        'Every topographic valley is automatically a structural syncline',
                        'The strata must have experienced only normal faulting with no folding',
                        'Present topographic elevation always mirrors the original fold shape'
                    ],
                    correct: 0
                }
            },
            post: {
                ro: {
                    stem: 'Un munte / o creastă înaltă este alcătuită în vârf din formațiuni mai NOI cu flancuri convergente (înclinând spre axul crestei), rezistente la eroziune, sprijinite pe strate mai vechi la poale. Ce structură este?',
                    options: [
                        'Un sinclinal suspendat (creastă sinclinală — exemplu clasic de inversiune de relief)',
                        'Un anticlinal clasic de relief conform',
                        'Un horst delimitat de falii de decroșare',
                        'O structură tabulară orizontală necutată'
                    ],
                    correct: 0
                },
                en: {
                    stem: 'A high mountain ridge is capped by erosion-resistant YOUNGER strata whose limbs dip convergently inward toward the ridge crest, resting on older strata around the flanks. What structure is this?',
                    options: [
                        'A perched syncline (synclinal mountain/ridge — a classic case of topographic relief inversion)',
                        'A conformable anticlinal ridge',
                        'A horst bounded purely by strike-slip faults',
                        'An unfolded horizontal tabular plateau'
                    ],
                    correct: 0
                }
            }
        }
    ];

    /**
     * Build deterministic seeded 18-item Pre-Test, 18-item Post-Test (with shuffled options
     * mapped back to canonical index 0..3), plus deterministic Task 1 & Task 2 scenarios.
     */
    function buildSeededAssessment(seed) {
        const stm = global.StudyModeTelemetry;
        const rng = stm && stm.createSeededRng ? stm.createSeededRng(String(seed || '3dgl-v430')) : Math.random;

        function shuffleOrder(n, subSeed) {
            const localRng = stm && stm.createSeededRng ? stm.createSeededRng(String(subSeed)) : rng;
            const order = Array.from({ length: n }, (_, i) => i);
            for (let i = order.length - 1; i > 0; i--) {
                const j = Math.floor(localRng() * (i + 1));
                const tmp = order[i];
                order[i] = order[j];
                order[j] = tmp;
            }
            return order;
        }

        function materializePhase(phase) {
            return QUESTION_BANK.map(item => {
                const order = shuffleOrder(4, `${seed}:${phase}:${item.id}`);
                const roSrc = item[phase].ro;
                const enSrc = item[phase].en;
                return {
                    id: item.id,
                    construct: item.construct,
                    phase: phase,
                    correctCanonical: roSrc.correct, // 0..3
                    roStem: roSrc.stem,
                    enStem: enSrc.stem,
                    options: order.map(canonIdx => ({
                        canonicalIndex: canonIdx,
                        ro: roSrc.options[canonIdx],
                        en: enSrc.options[canonIdx]
                    }))
                };
            });
        }

        // Deterministic 3D Task 1 (Faulted & Eroded Dipping Strata):
        // Uses exact strataTiltDeg = 26, slip = 55, dip = 60, peneplainPct = 74.
        // Analytic surface dip from modal-simulation.html: tiltSlope = tan(26°) * 0.42 => atan(tiltSlope) ≈ 12°
        const task1Regime = rng() < 0.5 ? 'reverse' : 'normal';
        const task1TiltDeg = 26;
        const analyticDipDeg = Math.round((Math.atan(Math.tan((task1TiltDeg * Math.PI) / 180) * 0.42) * 180) / Math.PI);
        const task1DistanceM = 100;
        const task1DepthM = Number((task1DistanceM * Math.tan((analyticDipDeg * Math.PI) / 180)).toFixed(1));

        // Deterministic 3D Task 2 (Eroded Fold — Anticline vs. Syncline):
        // getFold(x) = foldAmp * sin(x * 2π / 220):
        //   East side (x = +55m) => sin(+π/2) = +1 => ANTICLINE (divergent dips, older core)
        //   West side (x = -55m) => sin(-π/2) = -1 => SYNCLINE  (convergent dips, younger core)
        const task2Side = rng() < 0.5 ? 'east' : 'west';
        const task2TrueFold = task2Side === 'east' ? 'anticline' : 'syncline';

        return {
            preTest: materializePhase('pre'),
            postTest: materializePhase('post'),
            task1: {
                id: `task1-${task1Regime}-tilt${task1TiltDeg}`,
                regime: task1Regime,
                faultSlip: 55,
                faultDip: 60,
                strataTiltDeg: task1TiltDeg,
                peneplainPct: 74,
                distanceM: task1DistanceM,
                trueDipDeg: analyticDipDeg,
                trueDepthM: task1DepthM
            },
            task2: {
                id: `task2-fold-${task2TrueFold}`,
                foldShortening: 58,
                foldVergence: 0,
                foldWavelength: 220,
                peneplainPct: 72,
                targetSide: task2Side,
                trueFold: task2TrueFold
            }
        };
    }

    const uiState = {
        lang: 'ro',
        authTab: 'course',       // 'course' | 'external'
        stage: 'onboarding',     // onboarding | pretest | lab_hud | challenge | posttest | sus | done
        guidedStep: 1,           // 1..5 in lab_hud
        step1Eroded: false,
        step2Checks: { top: false, clipX: false, clipZ: false },
        step3Opened: false,
        step4Opened: false,
        activeTaskView: 1,       // 1 or 2 when previewing 3D tasks
        assessment: null,
        labStartMs: null,
        quizPhaseStartMs: null,
        quizLastClickMs: null,
        draftAnswers: { pre: {}, post: {} },   // { Q01: { canonicalIndex, rt_ms } }
        draftTaskInputs: { regime: '', dip: '', depth: '', fold: '' },
        challengeAttempts: 0,
        lastChallenge: null,
        lastSubmitResult: null,
        step1Initialized: false,
        hudTimer: null,
        viewHooksBound: false
    };

    function detectInitialLang() {
        try {
            const p = new URLSearchParams(global.location.search).get('lang');
            if (p === 'en' || p === 'ro') return p;
            if (global.localStorage && global.localStorage.getItem('tectonolab_lang') === 'en') return 'en';
        } catch (e) {}
        return 'ro';
    }

    function fmtTime(ms) {
        const totalS = Math.max(0, Math.floor((ms || 0) / 1000));
        const m = String(Math.floor(totalS / 60)).padStart(2, '0');
        const s = String(totalS % 60).padStart(2, '0');
        return `${m}:${s}`;
    }

    function ensureAssessment() {
        const stm = global.StudyModeTelemetry;
        const seed = stm ? stm.getState().variant_seed : '3dgl-v430';
        if (!uiState.assessment || uiState.assessment._seed !== seed) {
            const built = buildSeededAssessment(seed);
            built._seed = seed;
            uiState.assessment = built;
        }
        return uiState.assessment;
    }

    /**
     * Helper to wait until 3D Tectonic Lab is initialized and then safely apply a scene configuration.
     */
    function with3DLabReady(callback) {
        if (typeof global.openSimulationModal === 'function') {
            global.openSimulationModal();
        }
        let retries = 0;
        const timer = setInterval(() => {
            retries += 1;
            if (global.sim3DState && typeof global.update3DModelParams === 'function') {
                clearInterval(timer);
                try { callback(global.sim3DState); } catch (e) {}
            } else if (retries > 30) {
                clearInterval(timer);
            }
        }, 120);
    }

    function setSliderVal(id, val) {
        const el = document.getElementById(id);
        if (el) el.value = String(val);
    }

    function setCheckboxVal(id, checked) {
        const el = document.getElementById(id);
        if (el) el.checked = !!checked;
    }

    function apply3DBaseClean(st) {
        if (typeof global.flattenTopography === 'function') {
            try { global.flattenTopography(); } catch (e) {}
        }
        if (Array.isArray(global.sim3DExtraFaults)) global.sim3DExtraFaults.length = 0;
        if (Array.isArray(global.sim3DVolcanics)) global.sim3DVolcanics.length = 0;
        if (typeof global.renderExtraFaults3DList === 'function') global.renderExtraFaults3DList();
        if (typeof global.render3DVolcanicsList === 'function') global.render3DVolcanicsList();
        setSliderVal('slider-clip-x', 300);
        setSliderVal('slider-clip-z', 200);
        setSliderVal('slider-clip-rot-dist', 360);
        setSliderVal('slider-3d-curvature', 0);
        setSliderVal('slider-3d-strike', 0);
        setSliderVal('slider-3d-posx', 0);
        setSliderVal('slider-3d-posz', 0);
        setSliderVal('slider-3d-fault-top', 100);
        setSliderVal('slider-3d-fault-bot', 0);
        st.faultTopPct = 100;
        st.faultBotPct = 0;
        st.faultCurvature = 0;
        st.faultDipDir = 1;
        st.strikeSlipTrimBox = true;
        setCheckboxVal('chk-strikeslip-trim-box', true);
    }

    // --- Step 1: Un-eroded tilted+faulted block first, then mandatory erosion ---
    function configureStep1Initial() {
        with3DLabReady((st) => {
            apply3DBaseClean(st);
            if (typeof global.setSim3DFaultProcess === 'function') global.setSim3DFaultProcess('normal');
            st.process = 'normal';
            setSliderVal('slider-3d-dip', 60);
            setSliderVal('slider-3d-slip', 50);
            setSliderVal('slider-3d-strata-tilt', 22);
            if (typeof global.onInputStrataStrike3D === 'function') global.onInputStrataStrike3D(0);
            setSliderVal('slider-3d-fold-short', 0);
            setSliderVal('slider-3d-fold-vergence', 0);
            setSliderVal('slider-clip-top', 100); // NO erosion yet!
            st.peneplainPct = 100;
            st.showStreamContacts = true;
            st.showStrikeDipSymbol = true;
            st.showStrikeDipText = true;
            setCheckboxVal('chk-stream-contacts-3d', true);
            setCheckboxVal('chk-sd-symbol-3d', true);
            setCheckboxVal('chk-sd-text-3d', true);
            global.update3DModelParams();
            if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
            uiState.step1Initialized = true;
            renderHud();
        });
    }

    function applyStep1Erosion() {
        with3DLabReady((st) => {
            setSliderVal('slider-clip-top', 74);
            st.peneplainPct = 74;
            st.showStreamContacts = true;
            st.showStrikeDipSymbol = true;
            st.showStrikeDipText = true;
            setCheckboxVal('chk-stream-contacts-3d', true);
            setCheckboxVal('chk-sd-symbol-3d', true);
            setCheckboxVal('chk-sd-text-3d', true);
            global.update3DModelParams();
            if (typeof global.addRiverValley3D === 'function') {
                global.addRiverValley3D();
            }
            if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
            uiState.step1Eroded = true;
            if (global.StudyModeTelemetry) global.StudyModeTelemetry.markTutorialStep('step1_erosion');
            renderHud();
        });
    }

    // --- Step 2: Eroded Fold + Orthogonal Sections (Top, Clip-X, Clip-Z) ---
    function configureStep2Fold() {
        with3DLabReady((st) => {
            if (typeof global.closeStratigraphyModal === 'function') global.closeStratigraphyModal();
            apply3DBaseClean(st);
            setSliderVal('slider-3d-slip', 0);
            setSliderVal('slider-3d-strata-tilt', 0);
            if (typeof global.onInputStrataStrike3D === 'function') global.onInputStrataStrike3D(0);
            setSliderVal('slider-3d-fold-short', 50);
            setSliderVal('slider-3d-fold-vergence', 0);
            setSliderVal('slider-3d-fold-wave', 220);
            setSliderVal('slider-clip-top', 76);
            st.peneplainPct = 76;
            st.showStreamContacts = true;
            st.showStrikeDipSymbol = true;
            st.showStrikeDipText = true;
            global.update3DModelParams();
            if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
            renderHud();
        });
    }

    function runStep2Action(which) {
        with3DLabReady(() => {
            if (which === 'top') {
                setSliderVal('slider-clip-x', 300);
                setSliderVal('slider-clip-z', 200);
                global.update3DModelParams();
                if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('top');
                uiState.step2Checks.top = true;
            } else if (which === 'clipX') {
                setSliderVal('slider-clip-x', 40);
                setSliderVal('slider-clip-z', 200);
                global.update3DModelParams();
                if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('front');
                uiState.step2Checks.clipX = true;
            } else if (which === 'clipZ') {
                setSliderVal('slider-clip-x', 300);
                setSliderVal('slider-clip-z', 15);
                global.update3DModelParams();
                if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
                uiState.step2Checks.clipZ = true;
            }
            checkStep2Completion();
            renderHud();
        });
    }

    function checkStep2Completion() {
        if (uiState.step2Checks.top && uiState.step2Checks.clipX && uiState.step2Checks.clipZ) {
            if (global.StudyModeTelemetry) global.StudyModeTelemetry.markTutorialStep('step2_sections');
        }
    }

    // --- Step 3: Stratigraphy Atlas ---
    function openStep3Atlas() {
        if (typeof global.openStratigraphyModal === 'function') {
            global.openStratigraphyModal('chart');
        }
        uiState.step3Opened = true;
        if (global.StudyModeTelemetry) global.StudyModeTelemetry.markTutorialStep('step3_stratigraphy');
        renderHud();
    }

    // --- Step 4: Conventional Geological Symbols ---
    function openStep4Symbols() {
        if (global.GeoSymbolsAPI && typeof global.GeoSymbolsAPI.openFromAnywhere === 'function') {
            global.GeoSymbolsAPI.openFromAnywhere('faults');
        } else if (typeof global.openStratigraphyModal === 'function') {
            global.openStratigraphyModal('symbols');
        }
        uiState.step4Opened = true;
        if (global.StudyModeTelemetry) global.StudyModeTelemetry.markTutorialStep('step4_symbols');
        renderHud();
    }

    function returnTo3DLabFromAtlas() {
        if (typeof global.closeStratigraphyModal === 'function') global.closeStratigraphyModal();
        if (typeof global.openSimulationModal === 'function') global.openSimulationModal();
        renderHud();
    }

    // --- Step 5: Load 3D Task 1 (Faulted & Eroded Dipping Strata) ---
    function load3DTask1Scene() {
        const asm = ensureAssessment();
        const t1 = asm.task1;
        uiState.activeTaskView = 1;
        with3DLabReady((st) => {
            if (typeof global.closeStratigraphyModal === 'function') global.closeStratigraphyModal();
            apply3DBaseClean(st);
            if (typeof global.setSim3DFaultProcess === 'function') global.setSim3DFaultProcess(t1.regime);
            st.process = t1.regime;
            setSliderVal('slider-3d-dip', t1.faultDip);
            setSliderVal('slider-3d-slip', t1.faultSlip);
            setSliderVal('slider-3d-strata-tilt', t1.strataTiltDeg);
            if (typeof global.onInputStrataStrike3D === 'function') global.onInputStrataStrike3D(0);
            setSliderVal('slider-3d-fold-short', 0);
            setSliderVal('slider-3d-fold-vergence', 0);
            setSliderVal('slider-clip-top', t1.peneplainPct);
            st.peneplainPct = t1.peneplainPct;
            st.showStreamContacts = true;
            st.showStrikeDipSymbol = true;
            st.showStrikeDipText = true;
            setCheckboxVal('chk-stream-contacts-3d', true);
            setCheckboxVal('chk-sd-symbol-3d', true);
            setCheckboxVal('chk-sd-text-3d', true);
            global.update3DModelParams();

            // Sync trueDipDeg with live rendered marker if available so grading matches exact on-screen label
            const mk = (global._lastSim3DContactMarkers || []).find(m => typeof m.dipDeg === 'number' && m.dipDeg > 1);
            if (mk && Number.isFinite(mk.dipDeg)) {
                t1.trueDipDeg = Math.round(mk.dipDeg);
                t1.trueDepthM = Number((t1.distanceM * Math.tan((t1.trueDipDeg * Math.PI) / 180)).toFixed(1));
            }

            if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
            renderHud();
        });
    }

    // --- Step 5: Load 3D Task 2 (Eroded Fold — Anticline vs. Syncline) ---
    function load3DTask2Scene(viewMode) {
        const asm = ensureAssessment();
        const t2 = asm.task2;
        uiState.activeTaskView = 2;
        with3DLabReady((st) => {
            if (typeof global.closeStratigraphyModal === 'function') global.closeStratigraphyModal();
            apply3DBaseClean(st);
            setSliderVal('slider-3d-slip', 0);
            setSliderVal('slider-3d-strata-tilt', 0);
            if (typeof global.onInputStrataStrike3D === 'function') global.onInputStrataStrike3D(0);
            setSliderVal('slider-3d-fold-short', t2.foldShortening);
            setSliderVal('slider-3d-fold-vergence', t2.foldVergence);
            setSliderVal('slider-3d-fold-wave', t2.foldWavelength);
            setSliderVal('slider-clip-top', t2.peneplainPct);
            st.peneplainPct = t2.peneplainPct;
            st.showStreamContacts = true;
            st.showStrikeDipSymbol = true;
            st.showStrikeDipText = true;
            setCheckboxVal('chk-stream-contacts-3d', true);
            setCheckboxVal('chk-sd-symbol-3d', true);
            setCheckboxVal('chk-sd-text-3d', true);
            if (viewMode === 'clipX') {
                setSliderVal('slider-clip-x', 60);
                global.update3DModelParams();
                if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('front');
            } else {
                global.update3DModelParams();
                if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera(viewMode === 'top' ? 'top' : 'iso');
            }
            renderHud();
        });
    }

    function gotoGuidedStep(stepNum) {
        const n = Math.max(1, Math.min(5, Number(stepNum) || 1));
        uiState.guidedStep = n;
        if (n === 1) {
            if (!uiState.step1Eroded) configureStep1Initial();
            else returnTo3DLabFromAtlas();
        } else if (n === 2) {
            configureStep2Fold();
        } else if (n === 3) {
            openStep3Atlas();
        } else if (n === 4) {
            openStep4Symbols();
        } else if (n === 5) {
            load3DTask1Scene();
        }
        renderHud();
    }

    function bind3DInteractions() {
        if (uiState.viewHooksBound || !global.StudyModeTelemetry) return;
        uiState.viewHooksBound = true;
        const stm = global.StudyModeTelemetry;
        let currentView = '3d';

        document.addEventListener('input', (ev) => {
            const id = (ev.target && ev.target.id) || '';
            const val = Number(ev.target && ev.target.value);
            if (id === 'slider-clip-top' && Number.isFinite(val) && val <= 92) {
                uiState.step1Eroded = true;
                if (stm.markTutorialStep('step1_erosion')) renderHud();
            } else if (id === 'slider-clip-x' && Number.isFinite(val) && val < 260) {
                uiState.step2Checks.clipX = true;
                checkStep2Completion();
                if (uiState.stage === 'lab_hud') renderHud();
            } else if (id === 'slider-clip-z' && Number.isFinite(val) && val < 170) {
                uiState.step2Checks.clipZ = true;
                checkStep2Completion();
                if (uiState.stage === 'lab_hud') renderHud();
            }
        }, true);

        document.addEventListener('click', (ev) => {
            const btn = ev.target && ev.target.closest ? ev.target.closest('button, a, input') : null;
            if (!btn) return;
            const id = (btn.id || '').toLowerCase();
            const oc = (btn.getAttribute('onclick') || '').toLowerCase();

            if (id === 'cam-btn-top' || oc.includes("setsim3dcamera('top')")) {
                uiState.step2Checks.top = true;
                checkStep2Completion();
                if (currentView !== '2d') {
                    stm.recordViewSwitch(currentView, '2d');
                    currentView = '2d';
                    updateHudCounters();
                }
                if (uiState.stage === 'lab_hud') renderHud();
            } else if (id === 'cam-btn-front' || oc.includes("setsim3dcamera('front')")) {
                if (currentView !== '3d') {
                    stm.recordViewSwitch(currentView, '3d');
                    currentView = '3d';
                    updateHudCounters();
                }
            } else if (id === 'cam-btn-iso' || oc.includes('setsim3dcamera(')) {
                if (currentView !== '3d') {
                    stm.recordViewSwitch(currentView, '3d');
                    currentView = '3d';
                    updateHudCounters();
                }
            } else if (oc.includes('addrivervalley3d') || oc.includes('generaterandomrelief3d')) {
                uiState.step1Eroded = true;
                if (stm.markTutorialStep('step1_erosion') && uiState.stage === 'lab_hud') renderHud();
            } else if (id === 'strat-mode-symbols-btn' || id === 'sim3d-btn-symbols' || oc.includes('openfromanywhere')) {
                uiState.step4Opened = true;
                if (stm.markTutorialStep('step4_symbols') && uiState.stage === 'lab_hud') renderHud();
            } else if (id === 'strat-mode-chart-btn' || oc.includes('openstratigraphymodal')) {
                uiState.step3Opened = true;
                if (stm.markTutorialStep('step3_stratigraphy') && uiState.stage === 'lab_hud') renderHud();
            }
        }, true);
    }

    function ensureContainers() {
        if (!document.getElementById('study-mode-modal')) {
            const modal = document.createElement('div');
            modal.id = 'study-mode-modal';
            modal.className = 'hidden fixed inset-0 z-[120] bg-slate-950/88 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto';
            document.body.appendChild(modal);
        }
        if (!document.getElementById('study-mode-hud')) {
            const hud = document.createElement('div');
            hud.id = 'study-mode-hud';
            hud.className = 'hidden fixed bottom-2.5 left-1/2 -translate-x-1/2 z-[115] w-[97%] max-w-6xl rounded-2xl border border-emerald-500/45 bg-slate-900/96 backdrop-blur-md shadow-2xl px-3.5 py-2.5 text-xs text-slate-100';
            document.body.appendChild(hud);
        }
        if (!document.getElementById('study-mode-fab')) {
            const fab = document.createElement('button');
            fab.id = 'study-mode-fab';
            fab.type = 'button';
            fab.className = 'fixed bottom-3 left-3 z-[110] px-3 py-2 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white text-[11px] font-bold shadow-lg border border-indigo-400/40 flex items-center gap-1.5 transition-all';
            fab.innerHTML = '<i class="fa-solid fa-flask"></i><span id="study-fab-lbl">Study Mode</span>';
            fab.addEventListener('click', () => openModal(uiState.stage === 'lab_hud' ? 'challenge' : uiState.stage));
            document.body.appendChild(fab);
        }
    }

    function updateHudCounters() {
        const tEl = document.getElementById('study-hud-time');
        const swEl = document.getElementById('study-hud-switches');
        if (tEl && global.StudyModeTelemetry) {
            tEl.textContent = fmtTime(global.StudyModeTelemetry.getActiveTimeMs());
        }
        if (swEl && global.StudyModeTelemetry) {
            swEl.textContent = String(global.StudyModeTelemetry.buildPayload().view_switch_2d_3d_count);
        }
    }

    function startHudTicker() {
        if (uiState.hudTimer) clearInterval(uiState.hudTimer);
        uiState.hudTimer = setInterval(updateHudCounters, 1000);
    }

    function renderHud() {
        const hud = document.getElementById('study-mode-hud');
        if (!hud) return;
        const isRo = uiState.lang === 'ro';
        const stm = global.StudyModeTelemetry;
        const st = stm ? stm.getState() : {};
        const steps = st.tutorial_steps || {};
        const doneCount = ['step1_erosion', 'step2_sections', 'step3_stratigraphy', 'step4_symbols', 'step5_tasks']
            .filter(k => Boolean(steps[k])).length;
        const sw = stm ? stm.buildPayload().view_switch_2d_3d_count : 0;
        const tm = stm ? fmtTime(stm.getActiveTimeMs()) : '00:00';
        const gStep = uiState.guidedStep || 1;
        const asm = ensureAssessment();

        const markers = global._lastSim3DContactMarkers || [];
        const liveDipHint = markers.length > 0 && markers[0].label
            ? markers[0].label
            : (isRo ? 'Aplică eroziunea pentru a vedea simbolul ⊤' : 'Apply erosion to expose ⊤ symbols');

        const stepTab = (num, key, roLbl, enLbl) => {
            const isDone = Boolean(steps[key]);
            const isActive = gStep === num;
            const cls = isActive
                ? 'bg-emerald-600 text-white border-emerald-400 shadow'
                : (isDone
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 hover:bg-emerald-500/30'
                    : 'bg-slate-950 border-slate-700 hover:border-cyan-400 text-slate-300');
            return `<button type="button" data-guided-step="${num}" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold flex items-center gap-1 transition-all ${cls}">
                <i class="fa-solid ${isDone ? 'fa-circle-check text-emerald-300' : 'fa-circle text-slate-500'} text-[9.5px]"></i>
                <span>${num}. ${isRo ? roLbl : enLbl}</span>
            </button>`;
        };

        let guidanceHtml = '';
        if (gStep === 1) {
            guidanceHtml = `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-cyan-500/35 rounded-xl px-3 py-2">
                    <div class="text-[11px] text-slate-200 leading-snug max-w-2xl">
                        <b class="text-cyan-300">${isRo ? 'Pas 1 — Bloc 3D & Eroziune Obligatorie:' : 'Step 1 — 3D Block & Mandatory Erosion:'}</b>
                        ${uiState.step1Eroded
                            ? (isRo ? '✓ Eroziune activă! Observă cum tăierea suprafeței a expus benzile de aflorare, simbolurile de înclinare (⊤) și Regula V-urilor în vale.' : '✓ Erosion applied! Notice how slicing the surface exposed outcrop bands, strike/dip symbols (⊤), and the Rule of V\'s in the valley.')
                            : (isRo ? 'Momentan blocul NU este erodat (Peneplanizare 100%), deci suprafața ascunde structura. Aplică eroziunea pentru a expune contactele și simbolurile ⊤!' : 'Currently erosion is OFF (Peneplain 100%), hiding the dipping contacts. Apply erosion to expose outcrop bands & strike/dip symbols (⊤)!')}
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" id="hud-btn-apply-erosion" class="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-[11px] shadow">
                            <i class="fa-solid fa-water mr-1"></i>${isRo ? 'Aplică Eroziune + Vale Râu' : 'Apply Erosion + Carve Valley'}
                        </button>
                        ${steps.step1_erosion ? `<button type="button" data-guided-step="2" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]">${isRo ? 'Pas 2 →' : 'Step 2 →'}</button>` : ''}
                    </div>
                </div>
            `;
        } else if (gStep === 2) {
            const c = uiState.step2Checks;
            guidanceHtml = `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-indigo-500/35 rounded-xl px-3 py-2">
                    <div class="text-[11px] text-slate-200 leading-snug max-w-xl">
                        <b class="text-indigo-300">${isRo ? 'Pas 2 — Secțiuni Ortogonale & Hartă:' : 'Step 2 — Orthogonal Sections & Map View:'}</b>
                        ${isRo
                            ? 'Inspectează cuta erodată din Vedere Sus (hartă), Secțiune X (înclinare adevărată) și Secțiune Z (benzi orizontale 0° paralel cu axul cutei).'
                            : 'Inspect the eroded fold from Top View (map), Transverse X-Cut (true limb dip), and Longitudinal Z-Cut (0° apparent dip parallel to fold axis).'}
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 flex-shrink-0">
                        <button type="button" id="hud-s2-top" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold ${c.top ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 hover:border-indigo-400 text-slate-200'}">
                            ${c.top ? '✓ ' : ''}${isRo ? 'Vedere Sus (Top)' : 'Top View (Map)'}
                        </button>
                        <button type="button" id="hud-s2-x" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold ${c.clipX ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 hover:border-indigo-400 text-slate-200'}">
                            ${c.clipX ? '✓ ' : ''}${isRo ? 'Secțiune X (Adevărată)' : 'X-Cut (True Dip)'}
                        </button>
                        <button type="button" id="hud-s2-z" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold ${c.clipZ ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 hover:border-indigo-400 text-slate-200'}">
                            ${c.clipZ ? '✓ ' : ''}${isRo ? 'Secțiune Z (0° Aparent)' : 'Z-Cut (0° Apparent)'}
                        </button>
                        ${steps.step2_sections ? `<button type="button" data-guided-step="3" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]">${isRo ? 'Pas 3 →' : 'Step 3 →'}</button>` : ''}
                    </div>
                </div>
            `;
        } else if (gStep === 3) {
            guidanceHtml = `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-amber-500/35 rounded-xl px-3 py-2">
                    <div class="text-[11px] text-slate-200 leading-snug max-w-2xl">
                        <b class="text-amber-300">${isRo ? 'Pas 3 — Atlasul Stratigrafic (ICS vs. Paratethys):' : 'Step 3 — Stratigraphy Atlas (ICS vs. Paratethys):'}</b>
                        ${isRo
                            ? 'Explorează culorile standard CGMW/ICS de vârstă, ordinea legendei (cel mai nou sus → cel mai vechi jos) și corelarea etajelor regionale (Sarmatian, Badenian).'
                            : 'Inspect standard CGMW/ICS age colors, vertical legend order (youngest top → oldest base), and global ICS vs. regional Paratethys correlations.'}
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" id="hud-s3-open" class="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px]">
                            <i class="fa-solid fa-book-atlas mr-1"></i>${isRo ? 'Deschide Atlasul' : 'Open Atlas'}
                        </button>
                        <button type="button" id="hud-s3-next" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]">
                            ${isRo ? 'Continuă la Pas 4 (Semne) →' : 'Continue to Step 4 (Symbols) →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (gStep === 4) {
            guidanceHtml = `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-fuchsia-500/35 rounded-xl px-3 py-2">
                    <div class="text-[11px] text-slate-200 leading-snug max-w-2xl">
                        <b class="text-fuchsia-300">${isRo ? 'Pas 4 — Semne Convenționale Geologice (SR 3414 / FGDC):' : 'Step 4 — Conventional Geological Symbols (SR 3414 / FGDC):'}</b>
                        ${isRo
                            ? 'Compară semnele structurale (falii normale/inverse/decroșare, axe de cute, poziții de strate) cu hașurile litologice care completează culorile de vârstă.'
                            : 'Compare structural symbols (normal/reverse/strike-slip faults, fold axes, dip ticks) with lithological patterns overlaid on age colors.'}
                    </div>
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                        <button type="button" id="hud-s4-open" class="px-2.5 py-1.5 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-[11px]">
                            <i class="fa-solid fa-shapes mr-1"></i>${isRo ? 'Deschide Semnele' : 'Open Symbols'}
                        </button>
                        <button type="button" id="hud-s4-next" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]">
                            ${isRo ? 'Înapoi în 3D • Pas 5 (Sarcini) →' : 'Back to 3D • Step 5 (Tasks) →'}
                        </button>
                    </div>
                </div>
            `;
        } else {
            const sideLbl = asm.task2.targetSide === 'east'
                ? (isRo ? 'EST (jumătatea dreaptă)' : 'EAST (right half)')
                : (isRo ? 'VEST (jumătatea stângă)' : 'WEST (left half)');
            guidanceHtml = `
                <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-emerald-500/40 rounded-xl px-3 py-2">
                    <div class="text-[11px] text-slate-200 leading-snug max-w-xl">
                        <b class="text-emerald-300">${isRo ? 'Pas 5 — 2 Sarcini Practice 3D:' : 'Step 5 — 2 Hands-On 3D Challenges:'}</b>
                        ${uiState.activeTaskView === 1
                            ? (isRo ? 'Sarcina 1 (activă): identifică tipul faliei și citește înclinarea θ de pe simbolurile ⊤ (pentru z = 100·tan θ).' : 'Task 1 (loaded): identify fault type & read surface dip θ from ⊤ symbols (for z = 100·tan θ).')
                            : (isRo ? `Sarcina 2 (activă): examinează cuta din ${sideLbl} din Vedere Sus & Secțiune X — este Anticlinal sau Sinclinal?` : `Task 2 (loaded): inspect the ${sideLbl} fold in Top View & X-Cut — is it an Anticline or Syncline?`)}
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 flex-shrink-0">
                        <button type="button" id="hud-t1-load" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold ${uiState.activeTaskView === 1 ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-200'}">
                            ${isRo ? 'Încarcă Sarcina 1 (Falie)' : 'Load Task 1 (Fault)'}
                        </button>
                        <button type="button" id="hud-t2-load" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold ${uiState.activeTaskView === 2 ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-900 border-slate-700 text-slate-200'}">
                            ${isRo ? 'Încarcă Sarcina 2 (Cută)' : 'Load Task 2 (Fold)'}
                        </button>
                        <button type="button" id="study-hud-open-challenge" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow transition-all">
                            ${isRo ? 'Completează Răspunsurile (S1 & S2) →' : 'Submit Answers (Task 1 & 2) →'}
                        </button>
                    </div>
                </div>
            `;
        }

        hud.innerHTML = `
            <div class="flex flex-col gap-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold uppercase text-[10px]">
                            ${isRo ? `Intervenție Ghidată ${APP_VERSION} (${doneCount}/5)` : `Guided Lab ${APP_VERSION} (${doneCount}/5)`}
                        </span>
                        <span class="text-[10.5px] font-mono text-amber-300 bg-slate-950 border border-amber-500/30 px-2 py-0.5 rounded">
                            <i class="fa-regular fa-compass mr-1"></i>${isRo ? 'Strat:' : 'Bed:'} <b>${liveDipHint}</b>
                        </span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-cyan-300">
                            <i class="fa-regular fa-clock mr-1"></i><span id="study-hud-time">${tm}</span>
                        </span>
                        <span class="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-amber-300">
                            2D↔3D: <b id="study-hud-switches">${sw}</b>
                        </span>
                        <button type="button" id="hud-btn-open-challenge-top" class="px-2.5 py-1 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-[10.5px]">
                            ${isRo ? 'Sarcini 3D →' : '3D Tasks →'}
                        </button>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${stepTab(1, 'step1_erosion', 'Eroziune 3D', '3D Erosion')}
                    ${stepTab(2, 'step2_sections', 'Secțiuni X/Z', 'X/Z Sections')}
                    ${stepTab(3, 'step3_stratigraphy', 'Atlas ICS', 'Strat Atlas')}
                    ${stepTab(4, 'step4_symbols', 'Semne Geol.', 'Map Symbols')}
                    ${stepTab(5, 'step5_tasks', 'Sarcini 3D (×2)', '3D Tasks (×2)')}
                </div>
                ${guidanceHtml}
            </div>
        `;

        // Bind HUD buttons
        hud.querySelectorAll('[data-guided-step]').forEach(b => {
            b.addEventListener('click', () => gotoGuidedStep(Number(b.getAttribute('data-guided-step'))));
        });
        const bErode = document.getElementById('hud-btn-apply-erosion');
        if (bErode) bErode.addEventListener('click', applyStep1Erosion);

        const bS2Top = document.getElementById('hud-s2-top');
        const bS2X = document.getElementById('hud-s2-x');
        const bS2Z = document.getElementById('hud-s2-z');
        if (bS2Top) bS2Top.addEventListener('click', () => runStep2Action('top'));
        if (bS2X) bS2X.addEventListener('click', () => runStep2Action('clipX'));
        if (bS2Z) bS2Z.addEventListener('click', () => runStep2Action('clipZ'));

        const bS3Open = document.getElementById('hud-s3-open');
        const bS3Next = document.getElementById('hud-s3-next');
        if (bS3Open) bS3Open.addEventListener('click', openStep3Atlas);
        if (bS3Next) bS3Next.addEventListener('click', () => gotoGuidedStep(4));

        const bS4Open = document.getElementById('hud-s4-open');
        const bS4Next = document.getElementById('hud-s4-next');
        if (bS4Open) bS4Open.addEventListener('click', openStep4Symbols);
        if (bS4Next) bS4Next.addEventListener('click', () => gotoGuidedStep(5));

        const bT1 = document.getElementById('hud-t1-load');
        const bT2 = document.getElementById('hud-t2-load');
        if (bT1) bT1.addEventListener('click', load3DTask1Scene);
        if (bT2) bT2.addEventListener('click', () => load3DTask2Scene('iso'));

        const openCh1 = document.getElementById('study-hud-open-challenge');
        const openCh2 = document.getElementById('hud-btn-open-challenge-top');
        const openChFn = () => {
            if (typeof global.closeStratigraphyModal === 'function') global.closeStratigraphyModal();
            openModal('challenge');
        };
        if (openCh1) openCh1.addEventListener('click', openChFn);
        if (openCh2) openCh2.addEventListener('click', openChFn);

        startHudTicker();
    }

    function openModal(stage) {
        ensureContainers();
        uiState.stage = stage || uiState.stage;
        const stm = global.StudyModeTelemetry;
        if (stm && uiState.stage !== 'onboarding') {
            stm.setStage(uiState.stage);
        }

        const modal = document.getElementById('study-mode-modal');
        const hud = document.getElementById('study-mode-hud');
        const fab = document.getElementById('study-mode-fab');

        if (uiState.stage === 'lab_hud') {
            modal.classList.add('hidden');
            hud.classList.remove('hidden');
            if (fab) fab.classList.add('hidden');
            if (!uiState.step1Initialized) {
                uiState.guidedStep = 1;
                configureStep1Initial();
            } else {
                renderHud();
            }
            return;
        }

        if (uiState.stage === 'pretest' || uiState.stage === 'posttest') {
            uiState.quizPhaseStartMs = Date.now();
            uiState.quizLastClickMs = Date.now();
        }

        hud.classList.add('hidden');
        modal.classList.remove('hidden');
        if (fab) fab.classList.add('hidden');
        renderModalContent();
    }

    function closeAllToSandbox() {
        const modal = document.getElementById('study-mode-modal');
        const hud = document.getElementById('study-mode-hud');
        const fab = document.getElementById('study-mode-fab');
        if (modal) modal.classList.add('hidden');
        if (hud) hud.classList.add('hidden');
        if (fab) fab.classList.remove('hidden');
        if (uiState.hudTimer) { clearInterval(uiState.hudTimer); uiState.hudTimer = null; }
    }

    function renderQuizQuestions(questions, phase) {
        const isRo = uiState.lang === 'ro';
        const drafts = uiState.draftAnswers[phase] || {};
        const letters = ['A', 'B', 'C', 'D'];

        return questions.map((q, idx) => {
            const cMeta = CONSTRUCT_META[q.construct] || { ro: q.construct, en: q.construct };
            const picked = drafts[q.id] ? drafts[q.id].canonicalIndex : null;
            return `
                <div id="quiz-card-${phase}-${q.id}" class="rounded-xl border ${picked !== null ? 'border-emerald-500/40 bg-slate-950/90' : 'border-slate-800 bg-slate-950/75'} p-3.5 space-y-2 transition-colors">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                            ${q.id} • ${isRo ? cMeta.ro : cMeta.en}
                        </span>
                        <span class="text-[10px] font-mono ${picked !== null ? 'text-emerald-400' : 'text-slate-500'}">
                            ${idx + 1}/18 ${picked !== null ? '✓' : ''}
                        </span>
                    </div>
                    <div class="text-xs sm:text-[13px] font-semibold text-white leading-snug">${isRo ? q.roStem : q.enStem}</div>
                    <div class="space-y-1.5">
                        ${q.options.map((opt, oIdx) => `
                            <label class="flex items-start gap-2 text-xs text-slate-300 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-slate-900">
                                <input type="radio" name="${phase}_${q.id}" value="${opt.canonicalIndex}" ${picked === opt.canonicalIndex ? 'checked' : ''} data-quiz-phase="${phase}" data-quiz-qid="${q.id}" class="mt-0.5 accent-emerald-500 flex-shrink-0">
                                <span><b class="text-slate-400 mr-1">${letters[oIdx]}.</b>${isRo ? opt.ro : opt.en}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    function updateQuizProgressBadge(phase) {
        const drafts = uiState.draftAnswers[phase] || {};
        const count = Object.keys(drafts).length;
        const badge = document.getElementById('study-quiz-progress');
        if (badge) {
            const isRo = uiState.lang === 'ro';
            badge.textContent = isRo ? `Răspunsuri: ${count} / 18` : `Answered: ${count} / 18`;
            badge.className = count === 18
                ? 'px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                : 'px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-slate-950 border border-slate-700 text-amber-300';
        }
    }

    function renderModalContent() {
        const modal = document.getElementById('study-mode-modal');
        if (!modal) return;
        const isRo = uiState.lang === 'ro';
        const stm = global.StudyModeTelemetry;
        const st = stm ? stm.getState() : {};
        const gateLocked = stm && stm.isResearchGateEnabled() && !stm.isSandboxUnlocked();

        let bodyHtml = '';

        if (uiState.stage === 'onboarding') {
            const isCourse = uiState.authTab === 'course';
            const guestId = (stm && stm.generateGuestId()) || 'EXT-2026-0001';
            const resumedBanner = (stm && stm.wasRestored() && st.anonymous_student_id && st.current_stage !== 'onboarding')
                ? `<div class="rounded-xl border border-amber-500/45 bg-amber-950/40 p-3 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
                    <span><i class="fa-solid fa-rotate-right mr-1.5"></i>${isRo
                        ? `Sesiune salvată găsită pentru <b>${st.anonymous_student_id}</b> (etapa: <b>${st.current_stage}</b>).`
                        : `Saved session found for <b>${st.anonymous_student_id}</b> (stage: <b>${st.current_stage}</b>).`}</span>
                    <div class="flex gap-1.5">
                        <button type="button" id="study-resume-btn" class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px]">${isRo ? 'Continuă' : 'Resume'}</button>
                        <button type="button" id="study-reset-sess-btn" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-semibold text-[11px]">${isRo ? 'Utilizator nou' : 'New User'}</button>
                    </div>
                   </div>`
                : '';

            bodyHtml = `
                <div class="space-y-3.5">
                    ${resumedBanner}

                    <div class="grid grid-cols-2 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                        <button type="button" id="tab-auth-course" class="py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${isCourse ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
                            <i class="fa-solid fa-user-lock text-[11px]"></i>
                            <span>${isRo ? 'Student Curs (Cont Alocat)' : 'Course Student (Assigned Login)'}</span>
                        </button>
                        <button type="button" id="tab-auth-external" class="py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${!isCourse ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}">
                            <i class="fa-solid fa-globe text-[11px]"></i>
                            <span>${isRo ? 'Acces Deschis / Extern' : 'Open Access / External'}</span>
                        </button>
                    </div>

                    ${isCourse ? `
                        <div class="rounded-xl border border-indigo-500/35 bg-slate-950/85 p-3.5 space-y-3">
                            <div class="text-xs text-slate-300 leading-relaxed">
                                ${isRo
                                    ? 'Introdu <b>Utilizatorul</b> (ex. <code>IG2-2601</code> sau <code>IG3-2601</code>) și <b>Parola</b> primite la curs. Numele tău real nu este stocat online.'
                                    : 'Enter the <b>Username</b> (e.g., <code>IG2-2601</code> or <code>IG3-2601</code>) and <b>Password</b> assigned for your course. Your real name is never stored online.'}
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label class="block text-[10.5px] font-bold uppercase tracking-wider text-indigo-300 mb-1">${isRo ? 'Utilizator (Cod Student)' : 'Username (Student Code)'}</label>
                                    <input id="study-login-user" type="text" placeholder="IG2-2601" autocomplete="username" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-mono uppercase text-white focus:outline-none focus:border-indigo-400">
                                </div>
                                <div>
                                    <label class="block text-[10.5px] font-bold uppercase tracking-wider text-indigo-300 mb-1">${isRo ? 'Parolă' : 'Password'}</label>
                                    <input id="study-login-pass" type="password" placeholder="•••-•••" autocomplete="current-password" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-mono uppercase text-white focus:outline-none focus:border-indigo-400">
                                </div>
                            </div>
                        </div>

                        <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3 space-y-2 text-[11px] text-slate-300">
                            <div class="font-bold text-slate-200 uppercase tracking-wider text-[10px]">
                                <i class="fa-solid fa-shield-halved text-emerald-400 mr-1"></i>${isRo ? 'Informare & Consimțământ GDPR (Evaluare & Cercetare)' : 'GDPR Notice & Informed Consent (Evaluation & Research)'}
                            </div>
                            <p class="text-slate-400 leading-relaxed">
                                ${isRo
                                    ? 'Datele colectate (cod pseudonim, răspunsuri la cele 18 itemuri Pre/Post, timp activ și interacțiuni 3D) sunt prelucrate exclusiv pentru evaluarea laboratorului și analiza statistică a impactului educațional (operator: Lect. dr. ing. Tony-Cristian Dumitriu, UAIC Iași, tony.dumitriu@3dgeologylab.com).'
                                    : 'Collected metrics (pseudonymous code, 18-item Pre/Post responses, active time, and 3D interactions) are processed solely for laboratory evaluation and educational statistical analysis (controller: PhD Eng. Lecturer Tony-Cristian Dumitriu, UAIC Iași, tony.dumitriu@3dgeologylab.com).'}
                            </p>
                            <label class="flex items-start gap-2 cursor-pointer text-slate-200">
                                <input id="study-consent-lab" type="checkbox" checked class="mt-0.5 accent-emerald-500">
                                <span>${isRo ? 'Sunt de acord cu prelucrarea pseudonimizată a datelor sesiunii mele pentru evaluarea laboratorului și publicarea rezultatelor agregate și anonimizate.' : 'I consent to the pseudonymized processing of my session metrics for laboratory evaluation and aggregated, anonymized academic publication.'}</span>
                            </label>
                        </div>

                        <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                        <div class="flex justify-end gap-2 pt-1">
                            ${!gateLocked ? `<button type="button" id="study-skip-sandbox" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">${isRo ? 'Mergi la Sandbox' : 'Go to Sandbox'}</button>` : ''}
                            <button type="button" id="study-course-submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shadow-lg">
                                ${isRo ? 'Autentificare & Începe Pre-Testul (18 itemi) →' : 'Log In & Start 18-Item Pre-Test →'}
                            </button>
                        </div>
                    ` : `
                        <div class="rounded-xl border border-emerald-500/35 bg-slate-950/85 p-3.5 space-y-3">
                            <p class="text-xs text-slate-200 leading-relaxed">
                                ${isRo
                                    ? '3DGL Academy este o platformă educațională open-access. Dacă aveți 10–15 minute, parcurgeți evaluarea izomorfă Pre/Post (18 itemi, 6 constructe) și intervenția ghidată 3D + Atlas + Semne pentru a contribui la studiul nostru educațional.'
                                    : '3DGL Academy is an open-access educational platform. If you have 10–15 minutes, please complete the 18-item Pre/Post assessment (6 constructs) and guided 3D + Atlas + Symbols lab to support our empirical study.'}
                            </p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                    <label class="block text-[10.5px] font-bold uppercase tracking-wider text-emerald-300 mb-1">${isRo ? 'Rolul dumneavoastră' : 'Your Role'}</label>
                                    <select id="study-ext-role" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400">
                                        <option value="geology_student_ext">${isRo ? 'Student la Geologie (altă universitate/an)' : 'Geology Student (other university/year)'}</option>
                                        <option value="geology_teacher">${isRo ? 'Cadru didactic / Profesor de Geologie' : 'Geology Teacher / Faculty'}</option>
                                        <option value="other_student">${isRo ? 'Student (alt domeniu)' : 'Student (other field)'}</option>
                                        <option value="other_teacher">${isRo ? 'Profesor (alt domeniu)' : 'Teacher / Educator (other field)'}</option>
                                        <option value="general_user">${isRo ? 'Alt utilizator / Pasionat de geologie' : 'General User / Geoscience Enthusiast'}</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-[10.5px] font-bold uppercase tracking-wider text-emerald-300 mb-1">${isRo ? 'Cod Anonim Sesiune' : 'Anonymous Session Code'}</label>
                                    <input id="study-ext-id" type="text" value="${guestId}" readonly class="w-full rounded-xl bg-slate-900/70 border border-slate-800 px-3 py-2 text-xs font-mono text-slate-300">
                                </div>
                            </div>
                            <label class="flex items-start gap-2 text-[11px] text-slate-300 cursor-pointer">
                                <input id="study-ext-consent" type="checkbox" checked class="mt-0.5 accent-emerald-500">
                                <span>${isRo ? 'Sunt de acord cu utilizarea anonimizată a datelor acestei sesiuni (fără nume, email sau IP) în cadrul studiului.' : 'I consent to the anonymized use of my session metrics (no name, email, or IP stored) for this study.'}</span>
                            </label>
                        </div>

                        <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <button type="button" id="study-ext-fasttrack" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200">
                                ${isRo ? 'Sari peste test → Direct la Laborator 3D & SUS' : 'Skip Test → Go Straight to 3D Lab & SUS'}
                            </button>
                            <button type="button" id="study-ext-fulltest" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                                ${isRo ? 'Parcurge Testul Pre/Post (18 itemi) & Lab 3D →' : 'Take 18-Item Pre/Post & Guided Lab →'}
                            </button>
                        </div>
                    `}
                </div>
            `;
        } else if (uiState.stage === 'pretest') {
            const asm = ensureAssessment();
            const answeredN = Object.keys(uiState.draftAnswers.pre || {}).length;
            bodyHtml = `
                <div class="space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 2/5 — Pre-Test Izomorf (18 întrebări • 6 constructe C1–C6)' : 'Stage 2/5 — Isometric Pre-Test (18 items • 6 constructs C1–C6)'}</div>
                        <span id="study-quiz-progress" class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${answeredN === 18 ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300' : 'bg-slate-950 border border-slate-700 text-amber-300'}">${isRo ? `Răspunsuri: ${answeredN} / 18` : `Answered: ${answeredN} / 18`}</span>
                    </div>
                    <div class="space-y-2.5 max-h-[58vh] overflow-y-auto pr-1">${renderQuizQuestions(asm.preTest, 'pre')}</div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-pre-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Trimite Pre-Testul & Începe Intervenția Ghidată (5 Pași) →' : 'Submit Pre-Test & Start 5-Step Guided Lab →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'challenge') {
            const asm = ensureAssessment();
            const t1 = asm.task1;
            const t2 = asm.task2;
            const isFastTrack = st.path_taken === 'fast_track';
            const sideTextRo = t2.targetSide === 'east' ? 'EST (jumătatea dreaptă a blocului)' : 'VEST (jumătatea stângă a blocului)';
            const sideTextEn = t2.targetSide === 'east' ? 'EAST (right half of the block)' : 'WEST (left half of the block)';

            bodyHtml = `
                <div class="space-y-4 max-h-[68vh] overflow-y-auto pr-1">
                    <div class="text-xs text-emerald-300 font-semibold">${isRo ? 'Etapa 3/5 — Pasul 5: 2 Sarcini Practice 3D (cu Eroziune Activă)' : 'Stage 3/5 — Step 5: 2 Hands-On 3D Challenges (Active Erosion)'}</div>

                    <!-- 3D TASK 1: Faulted & Eroded Dipping Strata -->
                    <div class="rounded-xl border border-indigo-500/40 bg-slate-950/85 p-3.5 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="text-xs font-extrabold text-indigo-300 uppercase tracking-wider">
                                <i class="fa-solid fa-bolt mr-1"></i>${isRo ? 'Sarcina 3D #1 — Strate Înclinate Faliate & Erodate' : '3D Task 1 — Faulted & Eroded Dipping Strata'}
                            </div>
                            <button type="button" id="study-inspect-task1" class="px-2.5 py-1 rounded-lg bg-indigo-600/25 hover:bg-indigo-600/45 border border-indigo-400/50 text-indigo-200 text-[10.5px] font-bold">
                                <i class="fa-solid fa-cube mr-1"></i>${isRo ? 'Inspectează Sarcina 1 în 3D' : 'Inspect Task 1 in 3D'}
                            </button>
                        </div>
                        <p class="text-xs text-slate-200 leading-relaxed">
                            ${isRo
                                ? `Observă deplasarea compartimentului acoperiș față de culcuș pe falia roșie și citește unghiul de înclinare (<b>θ</b>) afișat pe simbolurile <b>⊤</b> de pe suprafața erodată. Apoi calculează adâncimea unui foraj vertical la distanța orizontală <b>d = ${t1.distanceM} m</b> pe direcția de înclinare: <b>z = d · tan(θ)</b>.`
                                : `Inspect the hanging-wall vs. footwall offset across the red fault plane and read the visible dip angle (<b>θ</b>) on the eroded top surface <b>⊤</b> symbols. Then compute the vertical borehole depth at horizontal distance <b>d = ${t1.distanceM} m</b> down-dip: <b>z = d · tan(θ)</b>.`}
                        </p>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <div>
                                <label class="block text-[10.5px] font-bold text-slate-300 mb-1">${isRo ? '1a. Tipul faliei (3D)' : '1a. Fault Type (3D)'}</label>
                                <select id="study-regime-input" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-white">
                                    <option value="">${isRo ? '-- Selectează --' : '-- Select --'}</option>
                                    <option value="normal" ${uiState.draftTaskInputs.regime === 'normal' ? 'selected' : ''}>${isRo ? 'Falie normală (extensie)' : 'Normal fault (extension)'}</option>
                                    <option value="reverse" ${uiState.draftTaskInputs.regime === 'reverse' ? 'selected' : ''}>${isRo ? 'Falie inversă (compresiune)' : 'Reverse fault (compression)'}</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[10.5px] font-bold text-slate-300 mb-1">${isRo ? '1b. Înclinare citită θ (°)' : '1b. Observed Dip θ (°)'}</label>
                                <input id="study-dip-input" type="number" step="0.5" min="0" max="90" value="${uiState.draftTaskInputs.dip}" placeholder="ex. 12" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                            </div>
                            <div>
                                <label class="block text-[10.5px] font-bold text-slate-300 mb-1">${isRo ? '1c. Adâncime z = 100·tan θ (m)' : '1c. Depth z = 100·tan θ (m)'}</label>
                                <input id="study-depth-input" type="number" step="0.5" min="0" max="5000" value="${uiState.draftTaskInputs.depth}" placeholder="ex. 21" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                            </div>
                        </div>
                    </div>

                    <!-- 3D TASK 2: Eroded Fold (Anticline vs. Syncline) -->
                    <div class="rounded-xl border border-emerald-500/40 bg-slate-950/85 p-3.5 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                                <i class="fa-solid fa-wave-square mr-1"></i>${isRo ? 'Sarcina 3D #2 — Cută Erodată (Anticlinal vs. Sinclinal)' : '3D Task 2 — Eroded Fold (Anticline vs. Syncline)'}
                            </div>
                            <div class="flex gap-1.5">
                                <button type="button" id="study-inspect-task2-top" class="px-2 py-1 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/45 border border-emerald-400/50 text-emerald-200 text-[10.5px] font-bold">
                                    ${isRo ? 'Vedere Sus (Top)' : 'Inspect Top View'}
                                </button>
                                <button type="button" id="study-inspect-task2-sec" class="px-2 py-1 rounded-lg bg-cyan-600/25 hover:bg-cyan-600/45 border border-cyan-400/50 text-cyan-200 text-[10.5px] font-bold">
                                    ${isRo ? 'Secțiune X (Clip-X)' : 'Inspect X-Section'}
                                </button>
                            </div>
                        </div>
                        <p class="text-xs text-slate-200 leading-relaxed">
                            ${isRo
                                ? `Inspectează cuta erodată din zona de <b>${sideTextRo}</b> folosind Vedere Sus (simbolurile de înclinare ⊤ și vârsta nucleului) și Secțiunea X. Ce tip de cută este aceasta?`
                                : `Inspect the eroded fold on the <b>${sideTextEn}</b> using Top View (limb dip symbols ⊤ and core formation age) and Cross-Section X. What fold type is this?`}
                        </p>
                        <div class="grid grid-cols-2 gap-2">
                            <label class="flex items-center gap-2 p-2.5 rounded-xl border ${uiState.draftTaskInputs.fold === 'anticline' ? 'border-emerald-400 bg-emerald-950/40' : 'border-slate-800 bg-slate-900'} cursor-pointer text-xs font-semibold text-white">
                                <input type="radio" name="study_task2_fold" value="anticline" ${uiState.draftTaskInputs.fold === 'anticline' ? 'checked' : ''} class="accent-emerald-500">
                                <span>${isRo ? 'Anticlinal (flancuri divergente, nucleu mai vechi)' : 'Anticline (divergent dips, older core)'}</span>
                            </label>
                            <label class="flex items-center gap-2 p-2.5 rounded-xl border ${uiState.draftTaskInputs.fold === 'syncline' ? 'border-emerald-400 bg-emerald-950/40' : 'border-slate-800 bg-slate-900'} cursor-pointer text-xs font-semibold text-white">
                                <input type="radio" name="study_task2_fold" value="syncline" ${uiState.draftTaskInputs.fold === 'syncline' ? 'checked' : ''} class="accent-emerald-500">
                                <span>${isRo ? 'Sinclinal (flancuri convergente, nucleu mai nou)' : 'Syncline (convergent dips, younger core)'}</span>
                            </label>
                        </div>
                    </div>

                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button type="button" id="study-back-lab" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
                            ${isRo ? '← Înapoi la Bara Ghidată 3D' : '← Back to Guided 3D HUD'}
                        </button>
                        <button type="button" id="study-challenge-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isFastTrack
                                ? (isRo ? 'Verifică Sarcinile & Continuă la SUS →' : 'Submit Tasks & Go to SUS Survey →')
                                : (isRo ? 'Verifică Sarcinile & Continuă la Post-Test (18 itemi) →' : 'Submit Tasks & Go to 18-Item Post-Test →')}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'posttest') {
            const asm = ensureAssessment();
            const answeredN = Object.keys(uiState.draftAnswers.post || {}).length;
            bodyHtml = `
                <div class="space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 4/5 — Post-Test Izomorf (18 întrebări • 6 constructe C1–C6)' : 'Stage 4/5 — Isometric Post-Test (18 items • 6 constructs C1–C6)'}</div>
                        <span id="study-quiz-progress" class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${answeredN === 18 ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300' : 'bg-slate-950 border border-slate-700 text-amber-300'}">${isRo ? `Răspunsuri: ${answeredN} / 18` : `Answered: ${answeredN} / 18`}</span>
                    </div>
                    ${uiState.lastChallenge ? `
                        <div class="rounded-xl bg-slate-950/80 border border-emerald-500/35 px-3 py-2 text-[11px] text-emerald-200 font-mono flex flex-wrap gap-3">
                            <span>Task 1: Δθ = ${uiState.lastChallenge.delta_theta_deg}° | Δz = ${uiState.lastChallenge.delta_z_m} m | ${isRo ? 'Falie' : 'Fault'}: ${uiState.lastChallenge.regime_correct ? '✓' : '✗'}</span>
                            <span>Task 2 (${isRo ? 'Cută' : 'Fold'}): ${uiState.lastChallenge.fold_correct ? '✓' : '✗'}</span>
                        </div>` : ''}
                    <div class="space-y-2.5 max-h-[54vh] overflow-y-auto pr-1">${renderQuizQuestions(asm.postTest, 'post')}</div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-post-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Trimite Post-Testul & Continuă la Chestionarul SUS →' : 'Submit Post-Test & Continue to SUS Survey →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'sus') {
            bodyHtml = `
                <div class="space-y-3">
                    <div class="text-xs text-amber-300 font-semibold">${isRo ? 'Etapa 5/5 — System Usability Scale (Brooke, 1996) • 1 = Dezacord total … 5 = Acord total' : 'Stage 5/5 — System Usability Scale (Brooke, 1996) • 1 = Strongly Disagree … 5 = Strongly Agree'}</div>
                    <div class="space-y-2 max-h-[54vh] overflow-y-auto pr-1">
                        ${SUS_ITEMS.map((item, idx) => `
                            <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <span class="text-xs text-slate-200">${isRo ? item.ro : item.en}</span>
                                <div class="flex items-center gap-2 flex-shrink-0">
                                    ${[1, 2, 3, 4, 5].map(val => `
                                        <label class="flex flex-col items-center text-[10px] text-slate-400 cursor-pointer">
                                            <input type="radio" name="sus_${idx}" value="${val}" class="accent-amber-400">
                                            <span>${val}</span>
                                        </label>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-sus-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Trimite Telemetria & Deblochează Sandbox' : 'Submit Telemetry & Unlock Free Sandbox'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'done') {
            const p = stm ? stm.buildPayload() : {};
            const res = uiState.lastSubmitResult || {};
            const preS = p.pre_score;
            const postS = p.post_score;
            const scoreStr = (typeof preS === 'number' && typeof postS === 'number') ? `${preS}/18 → ${postS}/18` : (isRo ? 'Traseu Rapid' : 'Fast-Track');
            const statusBanner = res.ok
                ? `<div class="rounded-xl border border-emerald-500/45 bg-emerald-950/50 p-3 text-xs text-emerald-200"><b>✓ ${isRo ? 'Telemetria v4.3.0 a fost salvată pe server!' : 'v4.3.0 Telemetry saved to server!'}</b> <span class="font-mono text-[11px] block mt-1">ID: ${p.anonymous_student_id || '-'} | cohort: ${p.cohort || '-'} | app: ${p.app_version}</span></div>`
                : `<div class="rounded-xl border border-amber-500/45 bg-amber-950/50 p-3 text-xs text-amber-200"><b>⚠ ${isRo ? 'Serverul nu a confirmat salvarea (posibil offline). Poți descărca raportul complet JSON / CSV de mai jos.' : 'Server did not confirm save (possibly offline). Download your complete JSON / CSV report below.'}</b></div>`;

            const constructsHtml = (typeof preS === 'number' && typeof postS === 'number')
                ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                    ${['C1', 'C2', 'C3', 'C4', 'C5', 'C6'].map((cid, idx) => {
                        const kPre = `c${idx + 1}_pre`;
                        const kPost = `c${idx + 1}_post`;
                        const cMeta = CONSTRUCT_META[cid];
                        return `<div class="rounded-xl bg-slate-950 border border-slate-800 px-2.5 py-2 flex items-center justify-between gap-2">
                            <span class="text-slate-300 truncate" title="${isRo ? cMeta.ro : cMeta.en}">${cid}</span>
                            <span class="font-mono font-bold text-cyan-300">${p[kPre] ?? '-'}/3 → ${p[kPost] ?? '-'}/3</span>
                        </div>`;
                    }).join('')}
                   </div>`
                : '';

            bodyHtml = `
                <div class="space-y-3.5">
                    ${statusBanner}
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center text-xs">
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Pre → Post (18)</div><div class="text-base font-black text-cyan-300">${scoreStr}</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Task 1 (Δθ / Δz)</div><div class="text-sm font-black text-indigo-300">${p.task_dip_error_deg ?? '-'}° / ${p.task_depth_error_m ?? '-'} m</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Task 2 (${isRo ? 'Cută' : 'Fold'})</div><div class="text-base font-black ${p.task2_fold_correct ? 'text-emerald-300' : 'text-amber-300'}">${p.task2_fold_correct === true ? '✓ Corect' : (p.task2_fold_correct === false ? '✗' : '-')}</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">SUS Score</div><div class="text-base font-black text-amber-300">${p.sus_score ?? '-'} / 100</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">${isRo ? 'Timp Activ' : 'Active Time'}</div><div class="text-base font-black text-emerald-300">${p.active_time_on_task_s ?? 0} s</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">2D ↔ 3D</div><div class="text-base font-black text-white">${p.view_switch_2d_3d_count ?? 0}</div></div>
                    </div>
                    ${constructsHtml}
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <div class="flex flex-wrap gap-2">
                            <button type="button" id="study-dl-json" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-cyan-300"><i class="fa-solid fa-download mr-1"></i>JSON</button>
                            <button type="button" id="study-dl-csv" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-emerald-300"><i class="fa-solid fa-file-csv mr-1"></i>CSV</button>
                        </div>
                        <button type="button" id="study-enter-sandbox" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Intră în Modul Sandbox Liber →' : 'Enter Free Sandbox Mode →'}
                        </button>
                    </div>
                </div>
            `;
        }

        modal.innerHTML = `
            <div class="w-full max-w-3xl rounded-3xl border border-slate-700/90 bg-slate-900 p-4 sm:p-6 shadow-2xl space-y-4 my-auto">
                <div class="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <img src="./3dgl-academy-logo.jpg" onerror="this.style.display='none'" alt="3DGL Academy" class="w-9 h-9 rounded-xl object-cover border border-emerald-500/40">
                        <div>
                            <div class="text-sm font-extrabold text-white">3DGLAcademy — ${isRo ? 'Mod Studiu & Evaluare 3D' : 'Study & 3D Evaluation Mode'}</div>
                            <div class="text-[10.5px] text-emerald-300 font-medium">${APP_VERSION} • ${isRo ? '18 itemi (6 constructe) • Fără nume reale stocate online' : '18 items (6 constructs) • Zero real names stored online'}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <div class="flex bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px] font-bold">
                            <button type="button" id="study-lang-ro" class="px-2 py-0.5 rounded ${isRo ? 'bg-indigo-600 text-white' : 'text-slate-400'}">RO</button>
                            <button type="button" id="study-lang-en" class="px-2 py-0.5 rounded ${!isRo ? 'bg-indigo-600 text-white' : 'text-slate-400'}">EN</button>
                        </div>
                        ${!gateLocked ? '<button type="button" id="study-close-x" class="p-1.5 text-slate-400 hover:text-white"><i class="fa-solid fa-xmark"></i></button>' : ''}
                    </div>
                </div>
                ${bodyHtml}
            </div>
        `;

        bindModalEvents();
    }

    function showErr(msg) {
        const el = document.getElementById('study-err');
        if (!el) return;
        el.textContent = msg;
        el.classList.remove('hidden');
    }

    function saveDraftTaskInputs() {
        const reg = document.getElementById('study-regime-input');
        const dip = document.getElementById('study-dip-input');
        const dep = document.getElementById('study-depth-input');
        const fld = document.querySelector('input[name="study_task2_fold"]:checked');
        if (reg) uiState.draftTaskInputs.regime = reg.value;
        if (dip) uiState.draftTaskInputs.dip = dip.value;
        if (dep) uiState.draftTaskInputs.depth = dep.value;
        if (fld) uiState.draftTaskInputs.fold = fld.value;
    }

    function scoreQuizPhase(questions, phase) {
        const drafts = uiState.draftAnswers[phase] || {};
        let totalScore = 0;
        const constructScores = { C1: 0, C2: 0, C3: 0, C4: 0, C5: 0, C6: 0 };
        const answers = {};
        const itemResponses = [];

        for (const q of questions) {
            const selEl = document.querySelector(`input[name="${phase}_${q.id}"]:checked`);
            const chosen = selEl
                ? Number(selEl.value)
                : (drafts[q.id] ? Number(drafts[q.id].canonicalIndex) : NaN);

            if (!Number.isInteger(chosen)) {
                return { ok: false, missingId: q.id };
            }
            const isCorrect = (chosen === q.correctCanonical);
            if (isCorrect) {
                totalScore += 1;
                constructScores[q.construct] += 1;
            }
            answers[q.id] = chosen;
            itemResponses.push({
                id: q.id,
                construct: q.construct,
                phase: phase,
                selected: chosen,
                correct: q.correctCanonical,
                is_correct: isCorrect,
                rt_ms: drafts[q.id] && Number.isFinite(drafts[q.id].rt_ms) ? drafts[q.id].rt_ms : 0
            });
        }
        return {
            ok: true,
            score: totalScore,
            constructScores: constructScores,
            answers: answers,
            itemResponses: itemResponses
        };
    }

    function bindModalEvents() {
        const isRo = uiState.lang === 'ro';
        const stm = global.StudyModeTelemetry;
        const roster = global.AcademyRoster;

        const bRo = document.getElementById('study-lang-ro');
        const bEn = document.getElementById('study-lang-en');
        if (bRo) bRo.onclick = () => { saveDraftTaskInputs(); uiState.lang = 'ro'; renderModalContent(); };
        if (bEn) bEn.onclick = () => { saveDraftTaskInputs(); uiState.lang = 'en'; renderModalContent(); };

        // Track quiz option selections + per-item RT live
        document.querySelectorAll('input[data-quiz-phase]').forEach(inp => {
            inp.addEventListener('change', () => {
                const ph = inp.getAttribute('data-quiz-phase');
                const qid = inp.getAttribute('data-quiz-qid');
                const now = Date.now();
                const rt = Math.max(50, now - (uiState.quizLastClickMs || uiState.quizPhaseStartMs || now));
                uiState.quizLastClickMs = now;
                if (!uiState.draftAnswers[ph]) uiState.draftAnswers[ph] = {};
                uiState.draftAnswers[ph][qid] = { canonicalIndex: Number(inp.value), rt_ms: rt };

                const card = document.getElementById(`quiz-card-${ph}-${qid}`);
                if (card) {
                    card.classList.remove('border-slate-800');
                    card.classList.add('border-emerald-500/40');
                }
                updateQuizProgressBadge(ph);
            });
        });

        const closeX = document.getElementById('study-close-x');
        if (closeX) closeX.onclick = closeAllToSandbox;

        const skipBtn = document.getElementById('study-skip-sandbox');
        if (skipBtn) skipBtn.onclick = closeAllToSandbox;

        const tabCourse = document.getElementById('tab-auth-course');
        const tabExt = document.getElementById('tab-auth-external');
        if (tabCourse) tabCourse.onclick = () => { uiState.authTab = 'course'; renderModalContent(); };
        if (tabExt) tabExt.onclick = () => { uiState.authTab = 'external'; renderModalContent(); };

        const resumeBtn = document.getElementById('study-resume-btn');
        if (resumeBtn && stm) {
            resumeBtn.onclick = () => {
                bind3DInteractions();
                openModal(stm.getState().current_stage || 'pretest');
            };
        }

        const resetSessBtn = document.getElementById('study-reset-sess-btn');
        if (resetSessBtn && stm) {
            resetSessBtn.onclick = () => {
                stm.resetSession();
                uiState.assessment = null;
                uiState.step1Initialized = false;
                uiState.step1Eroded = false;
                uiState.step2Checks = { top: false, clipX: false, clipZ: false };
                uiState.draftAnswers = { pre: {}, post: {} };
                uiState.draftTaskInputs = { regime: '', dip: '', depth: '', fold: '' };
                renderModalContent();
            };
        }

        const courseSubmit = document.getElementById('study-course-submit');
        if (courseSubmit && stm) {
            courseSubmit.onclick = async () => {
                const uVal = (document.getElementById('study-login-user')?.value || '').trim().toUpperCase();
                const pVal = (document.getElementById('study-login-pass')?.value || '').trim().toUpperCase();
                const cLab = document.getElementById('study-consent-lab')?.checked;

                if (!uVal || !pVal) {
                    showErr(isRo ? 'Introdu utilizatorul și parola alocate pentru curs.' : 'Please enter your assigned course username and password.');
                    return;
                }
                if (!cLab) {
                    showErr(isRo ? 'Te rog să confirmi acordul GDPR pentru evaluarea laboratorului.' : 'Please confirm GDPR consent for laboratory evaluation.');
                    return;
                }
                if (!roster || typeof roster.verifyStudentCredentials !== 'function') {
                    showErr(isRo ? 'Eroare: fișierul roster.js nu este încărcat.' : 'Error: roster.js is not loaded.');
                    return;
                }

                courseSubmit.disabled = true;
                const auth = await roster.verifyStudentCredentials(uVal, pVal);
                courseSubmit.disabled = false;

                if (!auth.ok) {
                    showErr(isRo
                        ? 'Utilizator sau parolă incorectă. Verifică codul primit (ex. IG2-2601 și parola din tabel).'
                        : 'Invalid username or password. Please check your assigned credentials.');
                    return;
                }

                stm.startSession({
                    anonymousId: auth.username,
                    cohort: auth.cohort,
                    userRole: 'uaic_student',
                    pathTaken: 'full_test',
                    seedSalt: auth.credential_hash.slice(0, 16),
                    consentLab: true,
                    consentPublish: true,
                    lang: uiState.lang
                });
                bind3DInteractions();
                openModal('pretest');
            };
        }

        const startExternal = (pathTaken) => {
            if (!stm) return;
            const roleVal = document.getElementById('study-ext-role')?.value || 'general_user';
            const extId = document.getElementById('study-ext-id')?.value || stm.generateGuestId();
            const cExt = document.getElementById('study-ext-consent')?.checked;
            if (!cExt) {
                showErr(isRo ? 'Te rog să bifezi acordul pentru utilizarea anonimizată a datelor.' : 'Please check the box consenting to anonymized session metrics.');
                return;
            }
            stm.startSession({
                anonymousId: extId,
                cohort: 'open_guest',
                userRole: roleVal,
                pathTaken: pathTaken,
                seedSalt: extId,
                consentLab: true,
                consentPublish: true,
                lang: uiState.lang
            });
            bind3DInteractions();
            if (pathTaken === 'fast_track') {
                uiState.labStartMs = Date.now();
                openModal('lab_hud');
            } else {
                openModal('pretest');
            }
        };

        const extFull = document.getElementById('study-ext-fulltest');
        const extFast = document.getElementById('study-ext-fasttrack');
        if (extFull) extFull.onclick = () => startExternal('full_test');
        if (extFast) extFast.onclick = () => startExternal('fast_track');

        const preBtn = document.getElementById('study-pre-submit');
        if (preBtn && stm) {
            preBtn.onclick = () => {
                const asm = ensureAssessment();
                const res = scoreQuizPhase(asm.preTest, 'pre');
                if (!res.ok) {
                    showErr(isRo
                        ? `Te rog să răspunzi la toate cele 18 întrebări (lipsește ${res.missingId}).`
                        : `Please answer all 18 Pre-Test questions (missing ${res.missingId}).`);
                    const missCard = document.getElementById(`quiz-card-pre-${res.missingId}`);
                    if (missCard) missCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    return;
                }
                stm.recordPreTest(res.score, 18, res.answers, res.constructScores, res.itemResponses);
                uiState.labStartMs = Date.now();
                openModal('lab_hud');
            };
        }

        const bInsp1 = document.getElementById('study-inspect-task1');
        const bInsp2Top = document.getElementById('study-inspect-task2-top');
        const bInsp2Sec = document.getElementById('study-inspect-task2-sec');
        if (bInsp1) bInsp1.onclick = () => { saveDraftTaskInputs(); uiState.guidedStep = 5; openModal('lab_hud'); load3DTask1Scene(); };
        if (bInsp2Top) bInsp2Top.onclick = () => { saveDraftTaskInputs(); uiState.guidedStep = 5; openModal('lab_hud'); load3DTask2Scene('top'); };
        if (bInsp2Sec) bInsp2Sec.onclick = () => { saveDraftTaskInputs(); uiState.guidedStep = 5; openModal('lab_hud'); load3DTask2Scene('clipX'); };

        const backLab = document.getElementById('study-back-lab');
        if (backLab) backLab.onclick = () => { saveDraftTaskInputs(); openModal('lab_hud'); };

        const chBtn = document.getElementById('study-challenge-submit');
        if (chBtn && stm) {
            chBtn.onclick = () => {
                saveDraftTaskInputs();
                const asm = ensureAssessment();
                const t1 = asm.task1;
                const t2 = asm.task2;
                const regimeVal = uiState.draftTaskInputs.regime || '';
                const dipStr = uiState.draftTaskInputs.dip || '';
                const depthStr = uiState.draftTaskInputs.depth || '';
                const foldVal = uiState.draftTaskInputs.fold || '';
                const dipVal = Number(dipStr);
                const depthVal = Number(depthStr);

                if (!regimeVal || dipStr === '' || depthStr === '' || !Number.isFinite(dipVal) || !Number.isFinite(depthVal) || !foldVal) {
                    showErr(isRo
                        ? 'Completează ambele sarcini 3D: tipul faliei, θ (°), adâncimea z (m) și tipul cutei (Anticlinal/Sinclinal).'
                        : 'Please complete both 3D tasks: fault type, dip θ (°), borehole depth z (m), and fold type (Anticline/Syncline).');
                    return;
                }

                uiState.challengeAttempts += 1;
                const dTheta = Math.abs(dipVal - t1.trueDipDeg);
                const dZ = Math.abs(depthVal - t1.trueDepthM);
                const regOk = (regimeVal === t1.regime);
                const foldOk = (foldVal === t2.trueFold);
                const tourMs = uiState.labStartMs ? (Date.now() - uiState.labStartMs) : 0;
                stm.completeGuidedTour(tourMs);

                uiState.lastChallenge = stm.recordChallengeResult({
                    challengeId: `${t1.id}__${t2.id}`,
                    regimeSelected: regimeVal,
                    regimeTrue: t1.regime,
                    regimeCorrect: regOk,
                    dipEnteredDeg: dipVal,
                    dipTrueDeg: t1.trueDipDeg,
                    deltaThetaDeg: dTheta,
                    depthEnteredM: depthVal,
                    depthTrueM: t1.trueDepthM,
                    deltaZM: dZ,
                    foldSelected: foldVal,
                    foldTrue: t2.trueFold,
                    foldCorrect: foldOk,
                    foldSide: t2.targetSide,
                    passed: regOk && foldOk && dTheta <= 5 && dZ <= 15,
                    attempts: uiState.challengeAttempts
                });

                const isFastTrack = stm.getState().path_taken === 'fast_track';
                openModal(isFastTrack ? 'sus' : 'posttest');
            };
        }

        const postBtn = document.getElementById('study-post-submit');
        if (postBtn && stm) {
            postBtn.onclick = () => {
                const asm = ensureAssessment();
                const res = scoreQuizPhase(asm.postTest, 'post');
                if (!res.ok) {
                    showErr(isRo
                        ? `Te rog să răspunzi la toate cele 18 întrebări din Post-Test (lipsește ${res.missingId}).`
                        : `Please answer all 18 Post-Test questions (missing ${res.missingId}).`);
                    const missCard = document.getElementById(`quiz-card-post-${res.missingId}`);
                    if (missCard) missCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    return;
                }
                stm.recordPostTest(res.score, 18, res.answers, res.constructScores, res.itemResponses);
                openModal('sus');
            };
        }

        const susBtn = document.getElementById('study-sus-submit');
        if (susBtn && stm) {
            susBtn.onclick = async () => {
                const responses = [];
                for (let i = 0; i < SUS_ITEMS.length; i++) {
                    const sel = document.querySelector(`input[name="sus_${i}"]:checked`);
                    if (!sel) {
                        showErr(isRo ? 'Te rog să selectezi un răspuns (1–5) pentru toate cele 10 afirmații SUS.' : 'Please rate all 10 SUS statements (1–5).');
                        return;
                    }
                    responses.push(Number(sel.value));
                }
                susBtn.disabled = true;
                susBtn.textContent = isRo ? 'Se trimite telemetria...' : 'Submitting telemetry...';
                stm.completeSusAndUnlock(responses);
                uiState.lastSubmitResult = await stm.submitTelemetry();
                openModal('done');
            };
        }

        const dlJson = document.getElementById('study-dl-json');
        if (dlJson && stm) dlJson.onclick = () => stm.downloadTelemetryJSON();

        const dlCsv = document.getElementById('study-dl-csv');
        if (dlCsv && stm) dlCsv.onclick = () => stm.downloadTelemetryCSV();

        const enterSandbox = document.getElementById('study-enter-sandbox');
        if (enterSandbox) enterSandbox.onclick = closeAllToSandbox;
    }

    function init() {
        uiState.lang = detectInitialLang();
        ensureContainers();
        const stm = global.StudyModeTelemetry;
        if (!stm) return;

        if (stm.isStudyModeRoute() || (stm.isResearchGateEnabled() && !stm.isSandboxUnlocked())) {
            openModal('onboarding');
        }
    }

    global.StudyModeUI = {
        VERSION: APP_VERSION,
        QUESTION_BANK: QUESTION_BANK,
        CONSTRUCT_META: CONSTRUCT_META,
        SUS_ITEMS: SUS_ITEMS,
        open: openModal,
        close: closeAllToSandbox,
        gotoGuidedStep: gotoGuidedStep,
        load3DTask1Scene: load3DTask1Scene,
        load3DTask2Scene: load3DTask2Scene
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(typeof window !== 'undefined' ? window : globalThis);
