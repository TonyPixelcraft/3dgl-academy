/**
 * study-mode-ui.js — 3DGL Academy v4.2.0 Bilingual (RO/EN) Dual-Cohort Study Mode UI
 *
 * Features:
 *   1. Dual-Cohort Onboarding & GDPR Consent:
 *      - Cohort A (`uaic_ig2` / `uaic_ig3`): Assigned Username + Password verified via SHA-256 against `roster.js`
 *      - Cohort B (`open_guest`): Auto-generated Guest ID + Role selection + voluntary full test vs. fast-track
 *   2. Deterministic Isomorphic Pre-Test & Post-Test (5 psychometrically paired item families, seeded per user)
 *   3. Guided 4-Step Interactive 3D Lab Tutorial (auto-opens 3D Lab, verifies Orbit, Map View, Cross-Section, Strike/Dip)
 *   4. Active 3D Spatial Observation Task (loads randomized 3D block, verifies Fault Regime + Strike/Dip & z = d·tan(θ))
 *   5. 10-Item System Usability Scale (Brooke, 1996) -> POST /api/telemetry + JSON/CSV fallback
 */
(function (global) {
    'use strict';

    if (global.StudyModeUI) return;

    const SUS_ITEMS = [
        { ro: '1. Cred că aș dori să folosesc această aplicație frecvent.', en: '1. I think that I would like to use this system frequently.' },
        { ro: '2. Am găsit aplicația inutil de complexă.', en: '2. I found the system unnecessarily complex.' },
        { ro: '3. Am considerat aplicația ușor de utilizat.', en: '3. I thought the system was easy to use.' },
        { ro: '4. Cred că aș avea nevoie de sprijin tehnic pentru a putea utiliza aplicația.', en: '4. I think that I would need the support of a technical person to be able to use this system.' },
        { ro: '5. Am constatat că diversele funcții ale aplicației sunt bine integrate.', en: '5. I found the various functions in this system were well integrated.' },
        { ro: '6. Am considerat că există prea multe inconsecvențe în aplicație.', en: '6. I thought there was too much inconsistency in this system.' },
        { ro: '7. Îmi imaginez că majoritatea oamenilor ar învăța să folosească aplicația foarte rapid.', en: '7. I would imagine that most people would learn to use this system very quickly.' },
        { ro: '8. Am găsit aplicația foarte greoaie / incomodă de utilizat.', en: '8. I found the system very cumbersome to use.' },
        { ro: '9. M-am simțit foarte încrezător(oare) folosind aplicația.', en: '9. I felt very confident using the system.' },
        { ro: '10. A trebuit să învăț multe lucruri înainte să pot lucra efectiv cu aplicația.', en: '10. I needed to learn a lot of things before I could get going with this system.' }
    ];

    /**
     * Generates a deterministic, psychometrically paired set of 5 Pre-Test & 5 Post-Test questions
     * plus a matching 3D Spatial Observation Scenario from `variant_seed`.
     */
    function buildSeededAssessment(seed) {
        const stm = global.StudyModeTelemetry;
        const rng = stm && stm.createSeededRng ? stm.createSeededRng(String(seed || '3dgl-default')) : Math.random;

        function pick(arr) {
            return arr[Math.floor(rng() * arr.length)];
        }

        function shuffleOptions(opts, correctVal) {
            const copy = opts.map(o => Object.assign({}, o));
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(rng() * (i + 1));
                const tmp = copy[i];
                copy[i] = copy[j];
                copy[j] = tmp;
            }
            return { options: copy, correct: correctVal };
        }

        // --- Family 1: Rule of V's & Outcrop Geometry ---
        const f1PreVariant = pick([
            {
                ro: '1. Un strat înclinat traversează o vale în formă de V, iar urma sa pe hartă formează un „V” orientat spre AMONTE. Care este sensul de înclinare al stratului?',
                en: '1. A dipping stratum crosses a V-shaped valley and its outcrop trace forms a "V" pointing UPSTREAM. Which way does the stratum dip?',
                ...shuffleOptions([
                    { v: 'upstream', ro: 'Spre amonte (în sens opus curgerii văii)', en: 'Upstream (opposite the stream flow direction)' },
                    { v: 'downstream', ro: 'Spre aval (în sensul curgerii văii)', en: 'Downstream (in the same direction as stream flow)' },
                    { v: 'horizontal', ro: 'Stratul este perfect orizontal (0°)', en: 'The stratum is perfectly horizontal (0°)' }
                ], 'upstream')
            },
            {
                ro: '1. Un strat înclinat traversează o vale în formă de V, iar urma sa pe hartă formează un „V” orientat spre AVAL (cu unghi de înclinare mai mare decât panta văii). Cum înclină stratul?',
                en: '1. A dipping bed crosses a V-shaped valley and its map trace forms a "V" pointing DOWNSTREAM (dipping steeper than the valley gradient). How does the bed dip?',
                ...shuffleOptions([
                    { v: 'downstream', ro: 'Spre aval (în același sens cu curgerea văii)', en: 'Downstream (in the direction of stream flow)' },
                    { v: 'upstream', ro: 'Spre amonte (în sens opus curgerii văii)', en: 'Upstream (opposite to stream flow)' },
                    { v: 'vertical', ro: 'Stratul este strict vertical (90°)', en: 'The bed is strictly vertical (90°)' }
                ], 'downstream')
            }
        ]);

        const f1PostVariant = pick([
            {
                ro: '1. Cum aflorează pe o hartă topografică un strat geologic perfect ORIZONTAL (θ = 0°)?',
                en: '1. How does a perfectly HORIZONTAL geological stratum (θ = 0°) crop out on a topographic map?',
                ...shuffleOptions([
                    { v: 'contours', ro: 'Paralel cu curbele de nivel', en: 'Parallel to topographic contour lines' },
                    { v: 'straight', ro: 'În linie dreaptă ignorând complet relieful', en: 'As a straight line completely ignoring relief' },
                    { v: 'upstream_v', ro: 'Formează întotdeauna un V ascuțit spre amonte', en: 'Always forms a sharp V pointing upstream' }
                ], 'contours')
            },
            {
                ro: '1. Cum apare pe o hartă topografică urma unui strat sau a unui dyke strict VERTICAL (θ = 90°)?',
                en: '1. How does the outcrop trace of a strictly VERTICAL bed or dike (θ = 90°) appear on a topographic map?',
                ...shuffleOptions([
                    { v: 'straight', ro: 'În linie dreaptă (rectilinie), nedeviată de văi sau creste', en: 'As a straight line undeflected by valleys or ridges' },
                    { v: 'contours', ro: 'Paralel cu curbele de nivel', en: 'Parallel to topographic contour lines' },
                    { v: 'closed_valley', ro: 'Doar ca inele închise pe fundul văilor', en: 'Only as closed rings at valley bottoms' }
                ], 'straight')
            }
        ]);

        // --- Family 2: Fault Kinematics ---
        const f2PreVariant = pick([
            {
                ro: '2. Într-un regim tectonic extensional, compartimentul acoperiș (hanging wall) COBOARĂ față de culcuș (footwall). Ce tip de falie rezultă?',
                en: '2. In an extensional tectonic regime, the hanging wall moves DOWN relative to the footwall. What type of fault is formed?',
                ...shuffleOptions([
                    { v: 'normal', ro: 'Falie normală', en: 'Normal fault' },
                    { v: 'reverse', ro: 'Falie inversă / de încălecare', en: 'Reverse / thrust fault' },
                    { v: 'strikeslip', ro: 'Falie de decroșare pură', en: 'Pure strike-slip fault' }
                ], 'normal')
            },
            {
                ro: '2. Într-un regim compresional, compartimentul acoperiș (hanging wall) URCĂ peste culcuș (footwall) de-a lungul unui plan înclinat. Ce tip de falie rezultă?',
                en: '2. In a compressional regime, the hanging wall moves UP over the footwall along an inclined plane. What type of fault results?',
                ...shuffleOptions([
                    { v: 'reverse', ro: 'Falie inversă / de șariaj', en: 'Reverse / thrust fault' },
                    { v: 'normal', ro: 'Falie normală', en: 'Normal fault' },
                    { v: 'dextral', ro: 'Decroșare dextră', en: 'Dextral strike-slip fault' }
                ], 'reverse')
            }
        ]);

        const f2PostVariant = pick([
            {
                ro: '2. Pe o hartă geologică, un strat vertical este decalat orizontal de o falie: privind peste planul faliei, blocul opus pare deplasat spre DREAPTA. Cum se numește această falie?',
                en: '2. On a geological map, a vertical bed is offset horizontally by a fault: looking across the fault trace, the opposite block is shifted to the RIGHT. What is this fault called?',
                ...shuffleOptions([
                    { v: 'dextral', ro: 'Falie de decroșare dextră (right-lateral)', en: 'Dextral (right-lateral) strike-slip fault' },
                    { v: 'sinistral', ro: 'Falie de decroșare senestră (left-lateral)', en: 'Sinistral (left-lateral) strike-slip fault' },
                    { v: 'normal', ro: 'Falie normală listrică', en: 'Listric normal fault' }
                ], 'dextral')
            },
            {
                ro: '2. Pe o hartă geologică, un dyke vertical este decalat orizontal de o falie: privind peste planul faliei, blocul opus este deplasat spre STÂNGA. Cum se numește această falie?',
                en: '2. On a geological map, a vertical dike is offset horizontally by a fault: looking across the fault trace, the opposite block is shifted to the LEFT. What is this fault called?',
                ...shuffleOptions([
                    { v: 'sinistral', ro: 'Falie de decroșare senestră (left-lateral)', en: 'Sinistral (left-lateral) strike-slip fault' },
                    { v: 'dextral', ro: 'Falie de decroșare dextră (right-lateral)', en: 'Dextral (right-lateral) strike-slip fault' },
                    { v: 'reverse', ro: 'Falie inversă', en: 'Reverse fault' }
                ], 'sinistral')
            }
        ]);

        // --- Family 3: True Dip vs Apparent Dip in Cross-Sections ---
        const f3PreVariant = {
            ro: '3. O secțiune geologică trasată OBLIC (nu perpendicular) față de direcția (strike) unui strat prezintă un unghi de înclinare:',
            en: '3. A geological cross-section drawn OBLIQUELY (not perpendicular) to the strike of a dipping bed displays a dip angle that is:',
            ...shuffleOptions([
                { v: 'smaller', ro: 'Mai mic decât înclinarea reală (înclinare aparentă)', en: 'Smaller than the true dip (apparent dip)' },
                { v: 'larger', ro: 'Mai mare decât înclinarea reală', en: 'Larger than the true dip' },
                { v: 'always90', ro: 'Întotdeauna 90°', en: 'Always 90°' }
            ], 'smaller')
        };

        const f3PostVariant = {
            ro: '3. Cum trebuie orientată linia unei secțiuni geologice A–A\' pentru a reda unghiul de ÎNCLINARE REALĂ al stratelor?',
            en: '3. How must a cross-section line A–A\' be oriented to show the TRUE DIP angle of the strata?',
            ...shuffleOptions([
                { v: 'perp', ro: 'Perpendicular (90°) pe direcția (strike) stratelor', en: 'Perpendicular (90°) to the strike of the beds' },
                { v: 'parallel', ro: 'Paralel cu direcția (strike) stratelor (unghi aparent 0°)', en: 'Parallel to the strike of the beds (0° apparent dip)' },
                { v: 'any', ro: 'Orice orientare dă același unghi real', en: 'Any orientation yields the exact same true dip' }
            ], 'perp')
        };

        // --- Family 4: Fold Erosion & Age Progression ---
        const f4PreVariant = {
            ro: '4. După eroziunea orizontală (peneplanizarea) unui ANTICLINAL drept, unde apar pe harta geologică cele mai VECHI strate?',
            en: '4. After horizontal erosion (peneplanation) of an upright ANTICLINE, where are the OLDEST strata exposed on the geological map?',
            ...shuffleOptions([
                { v: 'core', ro: 'În axul / nucleul cutei', en: 'Along the core / hinge zone of the fold' },
                { v: 'flanks', ro: 'Exclusiv pe flancurile exterioare', en: 'Exclusively on the outer flanks' },
                { v: 'random', ro: 'Aleatoriu, fără legătură cu geometria cutei', en: 'Randomly, unrelated to fold geometry' }
            ], 'core')
        };

        const f4PostVariant = {
            ro: '4. După peneplanizarea unui SINCLINAL drept, unde apar pe harta geologică cele mai NOI strate?',
            en: '4. After peneplanation of an upright SYNCLINE, where are the YOUNGEST strata exposed on the geological map?',
            ...shuffleOptions([
                { v: 'core', ro: 'În axul / nucleul cutei', en: 'Along the core / hinge zone of the fold' },
                { v: 'flanks', ro: 'Pe flancurile exterioare', en: 'On the outer flanks' },
                { v: 'nowhere', ro: 'Nu apar niciodată la suprafață', en: 'They never crop out at the surface' }
            ], 'core')
        };

        // --- Family 5: Parameterized Borehole Depth z = d * tan(theta) ---
        const trigPairs = [
            { deg: 30, d: 200, z: 115, wrong1: 200, wrong2: 346 },
            { deg: 30, d: 300, z: 173, wrong1: 300, wrong2: 520 },
            { deg: 35, d: 200, z: 140, wrong1: 286, wrong2: 115 },
            { deg: 40, d: 250, z: 210, wrong1: 298, wrong2: 161 },
            { deg: 45, d: 150, z: 150, wrong1: 75,  wrong2: 300 },
            { deg: 45, d: 220, z: 220, wrong1: 110, wrong2: 440 }
        ];
        const preTrig = pick(trigPairs);
        let postTrig = pick(trigPairs);
        if (postTrig.deg === preTrig.deg && postTrig.d === preTrig.d) {
            postTrig = trigPairs[(trigPairs.indexOf(preTrig) + 2) % trigPairs.length];
        }

        const f5PreVariant = {
            ro: `5. Un strat are înclinarea reală θ = ${preTrig.deg}° pe un teren plan. La distanța orizontală d = ${preTrig.d} m pe direcția de înclinare, la ce adâncime z = d·tan(θ) îl interceptează un foraj vertical?`,
            en: `5. A bed has true dip θ = ${preTrig.deg}° on flat terrain. At horizontal distance d = ${preTrig.d} m down-dip, at what depth z = d·tan(θ) will a vertical borehole intersect it?`,
            ...shuffleOptions([
                { v: String(preTrig.z), ro: `≈ ${preTrig.z} m`, en: `≈ ${preTrig.z} m` },
                { v: String(preTrig.wrong1), ro: `≈ ${preTrig.wrong1} m`, en: `≈ ${preTrig.wrong1} m` },
                { v: String(preTrig.wrong2), ro: `≈ ${preTrig.wrong2} m`, en: `≈ ${preTrig.wrong2} m` }
            ], String(preTrig.z))
        };

        const f5PostVariant = {
            ro: `5. Un strat are înclinarea reală θ = ${postTrig.deg}° pe un teren plan. La distanța orizontală d = ${postTrig.d} m pe direcția de înclinare, la ce adâncime z = d·tan(${postTrig.deg}°) îl interceptează un foraj vertical?`,
            en: `5. A bed has true dip θ = ${postTrig.deg}° on flat terrain. At horizontal distance d = ${postTrig.d} m down-dip, at what depth z = d·tan(${postTrig.deg}°) will a vertical borehole intersect it?`,
            ...shuffleOptions([
                { v: String(postTrig.z), ro: `≈ ${postTrig.z} m`, en: `≈ ${postTrig.z} m` },
                { v: String(postTrig.wrong1), ro: `≈ ${postTrig.wrong1} m`, en: `≈ ${postTrig.wrong1} m` },
                { v: String(postTrig.wrong2), ro: `≈ ${postTrig.wrong2} m`, en: `≈ ${postTrig.wrong2} m` }
            ], String(postTrig.z))
        };

        // --- Seeded Live 3D Spatial Observation Task ---
        const regimes = ['normal', 'reverse'];
        const chosenRegime = pick(regimes);
        const trueDipDeg = pick([25, 30, 35, 40, 45]);
        const distanceM = pick([150, 200, 250]);
        const trueDepthM = Math.round(distanceM * Math.tan((trueDipDeg * Math.PI) / 180));
        const strikeDeg = pick([20, 35, 145, 160]);

        return {
            preTest: [
                Object.assign({ id: 'pre1' }, f1PreVariant),
                Object.assign({ id: 'pre2' }, f2PreVariant),
                Object.assign({ id: 'pre3' }, f3PreVariant),
                Object.assign({ id: 'pre4' }, f4PreVariant),
                Object.assign({ id: 'pre5' }, f5PreVariant)
            ],
            postTest: [
                Object.assign({ id: 'post1' }, f1PostVariant),
                Object.assign({ id: 'post2' }, f2PostVariant),
                Object.assign({ id: 'post3' }, f3PostVariant),
                Object.assign({ id: 'post4' }, f4PostVariant),
                Object.assign({ id: 'post5' }, f5PostVariant)
            ],
            challenge: {
                id: `obs-3d-${chosenRegime}-${trueDipDeg}deg-${distanceM}m`,
                regime: chosenRegime,
                trueDipDeg: trueDipDeg,
                strikeDeg: strikeDeg,
                distanceM: distanceM,
                trueDepthM: trueDepthM
            }
        };
    }

    const uiState = {
        lang: 'ro',
        authTab: 'course', // 'course' | 'external'
        stage: 'onboarding', // onboarding | pretest | lab_hud | challenge | posttest | sus | done
        assessment: null,
        labStartMs: null,
        challengeAttempts: 0,
        lastChallenge: null,
        lastSubmitResult: null,
        scenarioApplied: false,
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
        const seed = stm ? stm.getState().variant_seed : '3dgl-default';
        if (!uiState.assessment || uiState.assessment._seed !== seed) {
            const built = buildSeededAssessment(seed);
            built._seed = seed;
            uiState.assessment = built;
        }
        return uiState.assessment;
    }

    /**
     * Programmatically opens the 3D Tectonic Lab and configures a clean, readable
     * geological block matching the student's deterministic `challenge` parameters.
     */
    function apply3DObservationScenario() {
        if (uiState.scenarioApplied) return;
        const asm = ensureAssessment();
        const ch = asm.challenge;

        if (typeof global.openSimulationModal === 'function') {
            global.openSimulationModal();
        }

        let retries = 0;
        const applyTimer = setInterval(() => {
            retries += 1;
            if (global.sim3DState && typeof global.rebuildGeological3DModel === 'function') {
                clearInterval(applyTimer);
                uiState.scenarioApplied = true;
                try {
                    const st = global.sim3DState;
                    st.process = ch.regime;
                    st.dip = 62;
                    st.slip = 55;
                    st.strike = 0;
                    st.faultPosX = 0;
                    st.faultPosZ = 0;
                    st.strataTiltDeg = Math.round(ch.trueDipDeg / 0.42);
                    st.strataStrikeDeg = ch.strikeDeg;
                    st.foldShortening = 0;
                    st.showStreamContacts = true;
                    st.showStrikeDipSymbol = true;
                    st.showStrikeDipText = true;
                    if (typeof global.generateRandomRelief3D === 'function') {
                        global.generateRandomRelief3D();
                    } else {
                        global.rebuildGeological3DModel();
                    }
                    if (typeof global.sync3DControls === 'function') global.sync3DControls();
                    if (typeof global.setSim3DCamera === 'function') global.setSim3DCamera('iso');
                } catch (e) {}
            } else if (retries > 25) {
                clearInterval(applyTimer);
            }
        }, 150);
    }

    function bind3DInteractions() {
        if (uiState.viewHooksBound || !global.StudyModeTelemetry) return;
        uiState.viewHooksBound = true;
        const stm = global.StudyModeTelemetry;
        let currentView = '3d';
        let pointerDown3D = false;

        document.addEventListener('pointerdown', (ev) => {
            if (ev.target && ev.target.closest && ev.target.closest('#threejs-container')) {
                pointerDown3D = true;
            }
        }, true);

        document.addEventListener('pointermove', (ev) => {
            if (pointerDown3D && ev.target && ev.target.closest && ev.target.closest('#threejs-container')) {
                if (stm.markTutorialStep('orbit_3d')) {
                    renderHud();
                }
            }
        }, true);

        document.addEventListener('pointerup', () => { pointerDown3D = false; }, true);

        document.addEventListener('input', (ev) => {
            const id = (ev.target && ev.target.id) || '';
            if (id === 'slider-clip-x' || id === 'slider-clip-z' || id === 'slider-clip-rot-dist') {
                if (stm.markTutorialStep('section_slice')) renderHud();
            }
        }, true);

        document.addEventListener('click', (ev) => {
            const btn = ev.target && ev.target.closest ? ev.target.closest('button, a, input') : null;
            if (!btn) return;
            const id = (btn.id || '').toLowerCase();
            const oc = (btn.getAttribute('onclick') || '').toLowerCase();

            if (id === 'cam-btn-top' || oc.includes("setsim3dcamera('top')")) {
                if (stm.markTutorialStep('map_view')) renderHud();
                if (currentView !== '2d') {
                    stm.recordViewSwitch(currentView, '2d');
                    currentView = '2d';
                    updateHudCounters();
                }
            } else if (id === 'cam-btn-front' || oc.includes("setsim3dcamera('front')")) {
                if (stm.markTutorialStep('section_slice')) renderHud();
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
            } else if (id === 'btn-compass-format-3d' || oc.includes('compass') || id === 'chk-stream-contacts-3d') {
                if (stm.markTutorialStep('strike_dip')) renderHud();
            }
        }, true);
    }

    function ensureContainers() {
        if (!document.getElementById('study-mode-modal')) {
            const modal = document.createElement('div');
            modal.id = 'study-mode-modal';
            modal.className = 'hidden fixed inset-0 z-[120] bg-slate-950/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto';
            document.body.appendChild(modal);
        }
        if (!document.getElementById('study-mode-hud')) {
            const hud = document.createElement('div');
            hud.id = 'study-mode-hud';
            hud.className = 'hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[115] w-[96%] max-w-5xl rounded-2xl border border-emerald-500/45 bg-slate-900/95 backdrop-blur-md shadow-2xl px-4 py-2.5 text-xs text-slate-100';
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
        const doneCount = Object.values(steps).filter(Boolean).length;
        const sw = stm ? stm.buildPayload().view_switch_2d_3d_count : 0;
        const tm = stm ? fmtTime(stm.getActiveTimeMs()) : '00:00';

        // Read live Strike/Dip hint from 3D block if available
        const markers = global._lastSim3DContactMarkers || [];
        const liveDipHint = markers.length > 0 && markers[0].label
            ? markers[0].label
            : (isRo ? 'Vezi simbolul de pe hartă' : 'Inspect map strike/dip symbol');

        const stepPill = (done, labelRo, labelEn, actionJs) => `
            <button type="button" onclick="${actionJs}" class="px-2 py-1 rounded-lg border text-[10.5px] font-semibold flex items-center gap-1 transition-all ${done
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                : 'bg-slate-950 border-slate-700 hover:border-cyan-400 text-slate-300'}">
                <i class="fa-solid ${done ? 'fa-circle-check text-emerald-400' : 'fa-circle text-slate-600'} text-[10px]"></i>
                <span>${isRo ? labelRo : labelEn}</span>
            </button>
        `;

        hud.innerHTML = `
            <div class="flex flex-col gap-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold uppercase text-[10px]">
                            ${isRo ? `Laborator 3D • Tur Interactiv (${doneCount}/4)` : `3D Lab • Guided Tour (${doneCount}/4)`}
                        </span>
                        <span class="text-[11px] font-mono text-amber-300 bg-slate-950 border border-amber-500/30 px-2 py-0.5 rounded">
                            <i class="fa-regular fa-compass mr-1"></i>${isRo ? 'Busolă strat:' : 'Bed attitude:'} <b>${liveDipHint}</b>
                        </span>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-cyan-300" title="Active time on task">
                            <i class="fa-regular fa-clock mr-1"></i><span id="study-hud-time">${tm}</span>
                        </span>
                        <span class="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-amber-300" title="2D <-> 3D view switches">
                            2D↔3D: <b id="study-hud-switches">${sw}</b>
                        </span>
                        <button type="button" id="study-hud-open-challenge" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow transition-all">
                            ${isRo ? 'Verificare Observații 3D →' : '3D Observation Check →'}
                        </button>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${stepPill(steps.orbit_3d, '1. Rotește blocul 3D', '1. Orbit 3D block', "if(window.openSimulationModal) openSimulationModal();")}
                    ${stepPill(steps.map_view, '2. Hartă (Sus) & Regula V-urilor', '2. Map (Top) & Rule of Vs', "if(window.setSim3DCamera) setSim3DCamera('top');")}
                    ${stepPill(steps.section_slice, '3. Secțiune (Față) & Falie', '3. Cross-Section & Fault', "if(window.setSim3DCamera) setSim3DCamera('front');")}
                    ${stepPill(steps.strike_dip, '4. Citește Direcție / Înclinare', '4. Read Strike / Dip', "if(window.cycleCompassFormat3D) cycleCompassFormat3D();")}
                </div>
            </div>
        `;
        const btn = document.getElementById('study-hud-open-challenge');
        if (btn) btn.addEventListener('click', () => openModal('challenge'));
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
            apply3DObservationScenario();
            renderHud();
            return;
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

    function renderQuizQuestions(questions, prefix) {
        const isRo = uiState.lang === 'ro';
        return questions.map((q) => `
            <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 space-y-2">
                <div class="text-xs sm:text-[13px] font-semibold text-white leading-snug">${isRo ? q.ro : q.en}</div>
                <div class="space-y-1.5">
                    ${q.options.map((opt) => `
                        <label class="flex items-start gap-2 text-xs text-slate-300 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-slate-900">
                            <input type="radio" name="${prefix}_${q.id}" value="${opt.v}" class="mt-0.5 accent-emerald-500">
                            <span>${isRo ? opt.ro : opt.en}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');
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

                    <!-- Dual-Cohort Switcher -->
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

                        <!-- GDPR Informed Consent -->
                        <div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3 space-y-2 text-[11px] text-slate-300">
                            <div class="font-bold text-slate-200 uppercase tracking-wider text-[10px]">
                                <i class="fa-solid fa-shield-halved text-emerald-400 mr-1"></i>${isRo ? 'Informare & Consimțământ GDPR (Evaluare & Cercetare)' : 'GDPR Notice & Informed Consent (Evaluation & Research)'}
                            </div>
                            <p class="text-slate-400 leading-relaxed">
                                ${isRo
                                    ? 'Datele colectate (cod pseudonim, răspunsuri la teste, timp activ și interacțiuni 3D) sunt prelucrate exclusiv pentru evaluarea activității de laborator și analiza statistică a impactului educațional (operator: Lect. dr. ing. Tony-Cristian Dumitriu, UAIC Iași, contact: tony.dumitriu@3dgeologylab.com).'
                                    : 'Collected metrics (pseudonymous code, test responses, active time, and 3D interactions) are processed solely for laboratory evaluation and educational statistical analysis (controller: PhD Eng. Lecturer Tony-Cristian Dumitriu, UAIC Iași, contact: tony.dumitriu@3dgeologylab.com).'}
                            </p>
                            <label class="flex items-start gap-2 cursor-pointer text-slate-200">
                                <input id="study-consent-lab" type="checkbox" checked class="mt-0.5 accent-emerald-500">
                                <span>${isRo ? 'Sunt de acord cu prelucrarea pseudonimizată a datelor sesiunii mele pentru evaluarea laboratorului și cercetare educațională.' : 'I consent to the pseudonymized processing of my session metrics for laboratory evaluation and educational research.'}</span>
                            </label>
                            <label class="flex items-start gap-2 cursor-pointer text-slate-300">
                                <input id="study-consent-publish" type="checkbox" checked class="mt-0.5 accent-cyan-500">
                                <span>${isRo ? '(Opțional) Sunt de acord ca rezultatele mele complet anonimizate să fie incluse în publicații științifice.' : '(Optional) I consent to my fully anonymized metrics being included in scientific publications.'}</span>
                            </label>
                        </div>

                        <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                        <div class="flex justify-end gap-2 pt-1">
                            ${!gateLocked ? `<button type="button" id="study-skip-sandbox" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">${isRo ? 'Mergi la Sandbox' : 'Go to Sandbox'}</button>` : ''}
                            <button type="button" id="study-course-submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shadow-lg">
                                ${isRo ? 'Autentificare & Începe Pre-Testul →' : 'Log In & Start Pre-Test →'}
                            </button>
                        </div>
                    ` : `
                        <div class="rounded-xl border border-emerald-500/35 bg-slate-950/85 p-3.5 space-y-3">
                            <p class="text-xs text-slate-200 leading-relaxed">
                                ${isRo
                                    ? '3DGL Academy este o platformă educațională open-access. Dacă aveți 5 minute disponibile, vă rog să parcurgeți scurtul test pre și post și exercițiul interactiv 3D pentru a mă ajuta să îi cuantific impactul didactic în cadrul studiului meu.'
                                    : '3DGL Academy is an open-access educational platform. If you have 5 minutes to spare, please complete the short pre and post test and the 3D lab task to help me quantify its pedagogical impact for my study.'}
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
                                ${isRo ? 'Parcurge Testul Pre/Post & Laboratorul 3D (~5 min) →' : 'Take Pre/Post Test & 3D Lab (~5 min) →'}
                            </button>
                        </div>
                    `}
                </div>
            `;
        } else if (uiState.stage === 'pretest') {
            const asm = ensureAssessment();
            bodyHtml = `
                <div class="space-y-3">
                    <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 2/5 — Pre-Test (5 întrebări de geologie structurală)' : 'Stage 2/5 — Pre-Test (5 structural geology questions)'}</div>
                    <div class="space-y-2.5 max-h-[56vh] overflow-y-auto pr-1">${renderQuizQuestions(asm.preTest, 'pre')}</div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-pre-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Continuă la Laboratorul 3D →' : 'Continue to 3D Lab →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'challenge') {
            const asm = ensureAssessment();
            const ch = asm.challenge;
            const isFastTrack = st.path_taken === 'fast_track';
            bodyHtml = `
                <div class="space-y-4">
                    <div class="text-xs text-emerald-300 font-semibold">${isRo ? 'Etapa 3/5 — Verificare Observații Spațiale 3D' : 'Stage 3/5 — 3D Spatial Observation Check'}</div>
                    <div class="rounded-xl border border-indigo-500/35 bg-slate-950/80 p-4 text-xs text-slate-200 leading-relaxed space-y-2">
                        <p>${isRo
                            ? `<b>Analizează blocul 3D din laborator:</b> Observă deplasarea compartimentului acoperiș față de culcuș de-a lungul faliei roșii și citește unghiul de înclinare (<b>θ</b>) afișat pe simbolurile de direcție/înclinare de pe hartă.`
                            : `<b>Inspect the 3D block in the lab:</b> Observe the hanging-wall vs. footwall offset across the red fault plane and read the bed dip angle (<b>θ</b>) shown on the map strike/dip symbols.`}</p>
                        <p class="text-cyan-300">${isRo
                            ? `<b>Calcul foraj:</b> Presupunând un teren plan și un foraj vertical amplasat la distanța orizontală <b>d = ${ch.distanceM} m</b> pe direcția de înclinare a stratului, calculează adâncimea de intersecție <b>z = d · tan(θ)</b>.`
                            : `<b>Borehole calculation:</b> Assuming flat terrain and a vertical borehole located at horizontal distance <b>d = ${ch.distanceM} m</b> down-dip, compute the intersection depth <b>z = d · tan(θ)</b>.`}</p>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 mb-1">${isRo ? 'Tipul faliei observate în 3D' : 'Observed 3D Fault Type'}</label>
                            <select id="study-regime-input" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white">
                                <option value="">${isRo ? '-- Selectează --' : '-- Select --'}</option>
                                <option value="normal">${isRo ? 'Falie normală (extensie)' : 'Normal fault (extension)'}</option>
                                <option value="reverse">${isRo ? 'Falie inversă (compresiune)' : 'Reverse fault (compression)'}</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 mb-1">${isRo ? 'Înclinare citită θ (°)' : 'Observed Dip Angle θ (°)'}</label>
                            <input id="study-dip-input" type="number" step="1" min="0" max="90" placeholder="ex. ${ch.trueDipDeg}" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 mb-1">${isRo ? 'Adâncime foraj z (m)' : 'Borehole Depth z (m)'}</label>
                            <input id="study-depth-input" type="number" step="1" min="0" max="5000" placeholder="ex. ${ch.trueDepthM}" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                        </div>
                    </div>

                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <button type="button" id="study-back-lab" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
                            ${isRo ? '← Înapoi la Simulator 3D' : '← Back to 3D Simulator'}
                        </button>
                        <button type="button" id="study-challenge-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isFastTrack
                                ? (isRo ? 'Verifică & Continuă la Chestionarul SUS →' : 'Submit & Go to SUS Survey →')
                                : (isRo ? 'Verifică & Continuă la Post-Test →' : 'Submit Check & Go to Post-Test →')}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'posttest') {
            const asm = ensureAssessment();
            bodyHtml = `
                <div class="space-y-3">
                    <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 4/5 — Post-Test (5 întrebări de transfer)' : 'Stage 4/5 — Post-Test (5 transfer questions)'}</div>
                    ${uiState.lastChallenge ? `<div class="rounded-xl bg-slate-950/80 border border-emerald-500/35 px-3 py-2 text-[11px] text-emerald-200 font-mono">Δθ = ${uiState.lastChallenge.delta_theta_deg}° &nbsp;|&nbsp; Δz = ${uiState.lastChallenge.delta_z_m} m</div>` : ''}
                    <div class="space-y-2.5 max-h-[52vh] overflow-y-auto pr-1">${renderQuizQuestions(asm.postTest, 'post')}</div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-post-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Continuă la Chestionarul SUS →' : 'Continue to SUS Survey →'}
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
            const preS = p.assessment ? p.assessment.pre_score : null;
            const postS = p.assessment ? p.assessment.post_score : null;
            const scoreStr = (typeof preS === 'number' && typeof postS === 'number') ? `${preS}/5 → ${postS}/5` : (isRo ? 'Traseu Rapid' : 'Fast-Track');
            const statusBanner = res.ok
                ? `<div class="rounded-xl border border-emerald-500/45 bg-emerald-950/50 p-3 text-xs text-emerald-200"><b>✓ ${isRo ? 'Telemetria a fost salvată pe server!' : 'Telemetry saved to server!'}</b> <span class="font-mono text-[11px] block mt-1">ID: ${p.anonymous_student_id || '-'} | cohort: ${p.cohort || '-'} | persisted: ${(res.data && res.data.persisted && res.data.persisted.join(', ')) || 'queued'}</span></div>`
                : `<div class="rounded-xl border border-amber-500/45 bg-amber-950/50 p-3 text-xs text-amber-200"><b>⚠ ${isRo ? 'Serverul nu a confirmat salvarea (posibil offline). Poți descărca raportul local JSON / CSV de mai jos.' : 'Server did not confirm save (possibly offline). Use the local JSON / CSV fallback download below.'}</b></div>`;
            bodyHtml = `
                <div class="space-y-4">
                    ${statusBanner}
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center text-xs">
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Pre → Post</div><div class="text-base font-black text-cyan-300">${scoreStr}</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Δθ / Δz</div><div class="text-base font-black text-indigo-300">${p.geometric_error ? p.geometric_error.delta_theta_deg : '-'}° / ${p.geometric_error ? p.geometric_error.delta_z_m : '-'} m</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">SUS Score</div><div class="text-base font-black text-amber-300">${p.sus_score ?? '-'} / 100</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">${isRo ? 'Timp Activ' : 'Active Time'}</div><div class="text-base font-black text-emerald-300">${p.active_time_on_task_s ?? 0} s</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">2D ↔ 3D</div><div class="text-base font-black text-white">${p.view_switch_2d_3d_count ?? 0}</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Cod / Cohortă</div><div class="text-xs font-mono font-bold text-slate-200 truncate mt-1">${p.anonymous_student_id || '-'}</div></div>
                    </div>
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
            <div class="w-full max-w-2xl rounded-3xl border border-slate-700/90 bg-slate-900 p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
                <div class="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div class="flex items-center gap-2.5">
                        <img src="./3dgl-academy-logo.jpg" onerror="this.style.display='none'" alt="3DGL Academy" class="w-9 h-9 rounded-xl object-cover border border-emerald-500/40">
                        <div>
                            <div class="text-sm font-extrabold text-white">3DGL Academy — ${isRo ? 'Mod Studiu & Evaluare 3D' : 'Study & 3D Evaluation Mode'}</div>
                            <div class="text-[10.5px] text-emerald-300 font-medium">v4.2.0 • ${isRo ? 'Fără nume reale în baza de date online' : 'Zero real names stored online'}</div>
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

    function bindModalEvents() {
        const isRo = uiState.lang === 'ro';
        const stm = global.StudyModeTelemetry;
        const roster = global.AcademyRoster;

        const bRo = document.getElementById('study-lang-ro');
        const bEn = document.getElementById('study-lang-en');
        if (bRo) bRo.onclick = () => { uiState.lang = 'ro'; renderModalContent(); };
        if (bEn) bEn.onclick = () => { uiState.lang = 'en'; renderModalContent(); };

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
                uiState.scenarioApplied = false;
                renderModalContent();
            };
        }

        const courseSubmit = document.getElementById('study-course-submit');
        if (courseSubmit && stm) {
            courseSubmit.onclick = async () => {
                const uVal = (document.getElementById('study-login-user')?.value || '').trim().toUpperCase();
                const pVal = (document.getElementById('study-login-pass')?.value || '').trim().toUpperCase();
                const cLab = document.getElementById('study-consent-lab')?.checked;
                const cPub = document.getElementById('study-consent-publish')?.checked;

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
                    consentPublish: Boolean(cPub),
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
                let score = 0;
                const answers = {};
                for (const q of asm.preTest) {
                    const sel = document.querySelector(`input[name="pre_${q.id}"]:checked`);
                    if (!sel) {
                        showErr(isRo ? 'Te rog să răspunzi la toate cele 5 întrebări din Pre-Test.' : 'Please answer all 5 Pre-Test questions.');
                        return;
                    }
                    answers[q.id] = sel.value;
                    if (sel.value === q.correct) score++;
                }
                stm.recordPreTest(score, asm.preTest.length, answers);
                uiState.labStartMs = Date.now();
                openModal('lab_hud');
            };
        }

        const backLab = document.getElementById('study-back-lab');
        if (backLab) backLab.onclick = () => openModal('lab_hud');

        const chBtn = document.getElementById('study-challenge-submit');
        if (chBtn && stm) {
            chBtn.onclick = () => {
                const asm = ensureAssessment();
                const ch = asm.challenge;
                const regimeVal = document.getElementById('study-regime-input')?.value || '';
                const dipStr = document.getElementById('study-dip-input')?.value || '';
                const depthStr = document.getElementById('study-depth-input')?.value || '';
                const dipVal = Number(dipStr);
                const depthVal = Number(depthStr);

                if (!regimeVal || dipStr === '' || depthStr === '' || !Number.isFinite(dipVal) || !Number.isFinite(depthVal)) {
                    showErr(isRo ? 'Selectează tipul faliei și introdu ambele valori numerice (θ și z).' : 'Select the fault type and enter both numeric values (θ and z).');
                    return;
                }

                uiState.challengeAttempts += 1;
                const dTheta = Math.abs(dipVal - ch.trueDipDeg);
                const dZ = Math.abs(depthVal - ch.trueDepthM);
                const regOk = (regimeVal === ch.regime);
                const tourMs = uiState.labStartMs ? (Date.now() - uiState.labStartMs) : 0;
                stm.completeGuidedTour(tourMs);

                uiState.lastChallenge = stm.recordChallengeResult({
                    challengeId: ch.id,
                    regimeSelected: regimeVal,
                    regimeCorrect: regOk,
                    deltaThetaDeg: dTheta,
                    deltaZM: dZ,
                    passed: regOk && dTheta <= 5 && dZ <= 15,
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
                let score = 0;
                const answers = {};
                for (const q of asm.postTest) {
                    const sel = document.querySelector(`input[name="post_${q.id}"]:checked`);
                    if (!sel) {
                        showErr(isRo ? 'Te rog să răspunzi la toate cele 5 întrebări din Post-Test.' : 'Please answer all 5 Post-Test questions.');
                        return;
                    }
                    answers[q.id] = sel.value;
                    if (sel.value === q.correct) score++;
                }
                stm.recordPostTest(score, asm.postTest.length, answers);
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
        open: openModal,
        close: closeAllToSandbox,
        SUS_ITEMS: SUS_ITEMS
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(typeof window !== 'undefined' ? window : globalThis);
