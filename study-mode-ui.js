/**
 * study-mode-ui.js — 3DGL Academy Bilingual (RO/EN) Study Mode Workflow UI
 *
 * Stages:
 *   1. Anonymous Student ID Onboarding (no PII)
 *   2. Pre-Test (5 structural geology spatial reasoning items)
 *   3. Guided 3D Lab Tour (floating non-blocking HUD, live active timer & 2D<->3D counter)
 *      + Challenge Mode (2D -> 3D section check computing delta_theta_deg & delta_z_m)
 *   4. Post-Test (5 isomorphic transfer items)
 *   5. 10-Item System Usability Scale (Brooke, 1996) -> POST /api/telemetry + JSON/CSV fallback
 *
 * Loads after ./config.js and ./study-mode-telemetry.js.
 */
(function (global) {
    'use strict';

    if (global.StudyModeUI) return;

    const PRE_TEST = [
        {
            id: 'pre1',
            ro: '1. Un strat înclinat traversează o vale în formă de V, iar urma sa pe hartă formează un „V” orientat spre AMONTE. Care este direcția de înclinare a stratului?',
            en: '1. A dipping stratum crosses a V-shaped valley and its outcrop trace forms a "V" pointing UPSTREAM. Which way does the stratum dip?',
            options: [
                { v: 'upstream', ro: 'Spre amonte (în sens opus curgerii văii)', en: 'Upstream (opposite the stream flow direction)' },
                { v: 'horizontal', ro: 'Stratul este perfect orizontal', en: 'The stratum is perfectly horizontal' },
                { v: 'vertical', ro: 'Stratul este vertical (90°)', en: 'The stratum is vertical (90°)' }
            ],
            correct: 'upstream'
        },
        {
            id: 'pre2',
            ro: '2. Într-un regim tectonic extensional, compartimentul acoperiș (hanging wall) coboară față de culcuș (footwall). Ce tip de falie rezultă?',
            en: '2. In an extensional tectonic regime, the hanging wall moves DOWN relative to the footwall. What type of fault is formed?',
            options: [
                { v: 'normal', ro: 'Falie normală', en: 'Normal fault' },
                { v: 'reverse', ro: 'Falie inversă / de încălecare', en: 'Reverse / thrust fault' },
                { v: 'strikeslip', ro: 'Falie de decroșare pură', en: 'Pure strike-slip fault' }
            ],
            correct: 'normal'
        },
        {
            id: 'pre3',
            ro: '3. O secțiune geologică trasată OBLIC (nu perpendicular) față de direcția (strike) unui strat prezintă un unghi de înclinare:',
            en: '3. A geological cross-section drawn OBLIQUELY (not perpendicular) to the strike of a dipping bed displays a dip angle that is:',
            options: [
                { v: 'smaller', ro: 'Mai mic decât înclinarea reală (înclinare aparentă)', en: 'Smaller than the true dip (apparent dip)' },
                { v: 'larger', ro: 'Mai mare decât înclinarea reală', en: 'Larger than the true dip' },
                { v: 'always90', ro: 'Întotdeauna 90°', en: 'Always 90°' }
            ],
            correct: 'smaller'
        },
        {
            id: 'pre4',
            ro: '4. După eroziunea orizontală (peneplanizarea) unui ANTICLINAL drept, unde apar pe harta geologică cele mai VECHI strate?',
            en: '4. After horizontal erosion (peneplanation) of an upright ANTICLINE, where are the OLDEST strata exposed on the geological map?',
            options: [
                { v: 'core', ro: 'În axul / nucleul cutei', en: 'Along the core / hinge zone of the fold' },
                { v: 'flanks', ro: 'Exclusiv pe flancurile exterioare', en: 'Exclusively on the outer flanks' },
                { v: 'random', ro: 'Aleatoriu, fără legătură cu geometria cutei', en: 'Randomly, unrelated to fold geometry' }
            ],
            correct: 'core'
        },
        {
            id: 'pre5',
            ro: '5. Un strat are înclinarea reală θ = 30° pe un teren plan. La distanța orizontală d = 200 m pe direcția de înclinare, la ce adâncime z = d·tan(θ) îl interceptează un foraj vertical?',
            en: '5. A bed has true dip θ = 30° on flat terrain. At horizontal distance d = 200 m down-dip, at what depth z = d·tan(θ) will a vertical borehole intersect it?',
            options: [
                { v: '115', ro: '≈ 115 m', en: '≈ 115 m' },
                { v: '200', ro: '200 m', en: '200 m' },
                { v: '346', ro: '≈ 346 m', en: '≈ 346 m' }
            ],
            correct: '115'
        }
    ];

    const POST_TEST = [
        {
            id: 'post1',
            ro: '1. Într-un regim tectonic compresional, compartimentul acoperiș (hanging wall) URCĂ peste culcuș (footwall). Ce tip de falie se formează?',
            en: '1. In a compressional regime, the hanging wall moves UP over the footwall. What type of fault is formed?',
            options: [
                { v: 'reverse', ro: 'Falie inversă / de încălecare', en: 'Reverse / thrust fault' },
                { v: 'normal', ro: 'Falie normală', en: 'Normal fault' },
                { v: 'strikeslip', ro: 'Falie de decroșare', en: 'Strike-slip fault' }
            ],
            correct: 'reverse'
        },
        {
            id: 'post2',
            ro: '2. După peneplanizarea unui SINCLINAL drept, unde apar pe harta geologică cele mai NOI strate?',
            en: '2. After peneplanation of an upright SYNCLINE, where are the YOUNGEST strata exposed on the geological map?',
            options: [
                { v: 'core', ro: 'În axul / nucleul cutei', en: 'Along the core / hinge zone of the fold' },
                { v: 'flanks', ro: 'Pe flancurile exterioare', en: 'On the outer flanks' },
                { v: 'nowhere', ro: 'Nu apar niciodată la suprafață', en: 'They never crop out at the surface' }
            ],
            correct: 'core'
        },
        {
            id: 'post3',
            ro: '3. Cum trebuie orientată linia unei secțiuni geologice A–A\' pentru a reda unghiul de ÎNCLINARE REALĂ al stratelor?',
            en: '3. How must a cross-section line A–A\' be oriented to show the TRUE DIP angle of the strata?',
            options: [
                { v: 'perp', ro: 'Perpendicular (90°) pe direcția (strike) stratelor', en: 'Perpendicular (90°) to the strike of the beds' },
                { v: 'parallel', ro: 'Paralel cu direcția (strike) stratelor', en: 'Parallel to the strike of the beds' },
                { v: 'any', ro: 'Orice orientare dă același unghi', en: 'Any orientation yields the same angle' }
            ],
            correct: 'perp'
        },
        {
            id: 'post4',
            ro: '4. Cum aflorează pe o hartă topografică un strat perfect ORIZONTAL (θ = 0°)?',
            en: '4. How does a perfectly HORIZONTAL stratum (θ = 0°) crop out on a topographic map?',
            options: [
                { v: 'contours', ro: 'Paralel cu curbele de nivel', en: 'Parallel to topographic contour lines' },
                { v: 'straight', ro: 'În linie dreaptă ignorând relieful', en: 'As a straight line ignoring topography' },
                { v: 'circles', ro: 'Doar sub formă de cercuri închise în văi', en: 'Only as closed circles inside valleys' }
            ],
            correct: 'contours'
        },
        {
            id: 'post5',
            ro: '5. Un strat are înclinarea reală θ = 45° pe teren plan. La d = 150 m pe direcția de înclinare, la ce adâncime z = d·tan(45°) îl intersectează un foraj vertical?',
            en: '5. A bed has true dip θ = 45° on flat terrain. At d = 150 m down-dip, at what depth z = d·tan(45°) will a vertical borehole intersect it?',
            options: [
                { v: '150', ro: '150 m', en: '150 m' },
                { v: '75', ro: '75 m', en: '75 m' },
                { v: '300', ro: '300 m', en: '300 m' }
            ],
            correct: '150'
        }
    ];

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

    // Challenge target: flat terrain, true dip 35 deg, horizontal offset d = 200 m -> z = 200 * tan(35°) = 140.04 m
    const CHALLENGE_TARGET = {
        id: 'section-check-1',
        trueDipDeg: 35,
        distanceM: 200,
        trueDepthM: 140
    };

    const uiState = {
        lang: 'ro',
        stage: 'onboarding', // onboarding | pretest | lab_hud | challenge | posttest | sus | done
        preScore: null,
        postScore: null,
        labStartMs: null,
        challengeAttempts: 0,
        lastChallenge: null,
        lastSubmitResult: null,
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

    function bind2D3DSwitchTracking() {
        if (uiState.viewHooksBound || !global.StudyModeTelemetry) return;
        uiState.viewHooksBound = true;
        let currentView = '3d';
        document.addEventListener('click', (ev) => {
            const btn = ev.target && ev.target.closest ? ev.target.closest('button, a') : null;
            if (!btn) return;
            const id = (btn.id || '').toLowerCase();
            const oc = (btn.getAttribute('onclick') || '').toLowerCase();
            if (id === 'cam-btn-top' || oc.includes("setsim3dcamera('top')") || oc.includes('openexport') || id.includes('2d')) {
                if (currentView !== '2d') {
                    global.StudyModeTelemetry.recordViewSwitch(currentView, '2d');
                    currentView = '2d';
                    updateHudCounters();
                }
            } else if (id === 'cam-btn-iso' || id === 'cam-btn-front' || id === 'cam-btn-side' || oc.includes('setsim3dcamera(') || id.includes('3d')) {
                if (currentView !== '3d') {
                    global.StudyModeTelemetry.recordViewSwitch(currentView, '3d');
                    currentView = '3d';
                    updateHudCounters();
                }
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
            hud.className = 'hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[115] w-[96%] max-w-4xl rounded-2xl border border-emerald-500/45 bg-slate-900/95 backdrop-blur-md shadow-2xl px-4 py-2.5 text-xs text-slate-100';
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
        const sw = global.StudyModeTelemetry ? global.StudyModeTelemetry.buildPayload().view_switch_2d_3d_count : 0;
        const tm = global.StudyModeTelemetry ? fmtTime(global.StudyModeTelemetry.getActiveTimeMs()) : '00:00';
        hud.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2.5">
                <div class="flex flex-wrap items-center gap-3">
                    <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold uppercase text-[10px]">
                        ${isRo ? 'Etapa 3/5 • Laborator 3D' : 'Stage 3/5 • 3D Lab'}
                    </span>
                    <span class="text-slate-300 font-medium">
                        ${isRo ? 'Rotește blocul 3D, comută Hartă 2D ↔ 3D (țintă tur: 3 min), apoi deschide testul 2D→3D.' : 'Orbit 3D block, switch 2D Map ↔ 3D views (3 min tour target), then open the 2D→3D check.'}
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
                        ${isRo ? 'Verificare Secțiune 2D→3D →' : '2D→3D Section Check →'}
                    </button>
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
        const modal = document.getElementById('study-mode-modal');
        const hud = document.getElementById('study-mode-hud');
        const fab = document.getElementById('study-mode-fab');

        if (uiState.stage === 'lab_hud') {
            modal.classList.add('hidden');
            hud.classList.remove('hidden');
            if (fab) fab.classList.add('hidden');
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
        const gateLocked = stm && stm.isResearchGateEnabled() && !stm.isSandboxUnlocked();

        let bodyHtml = '';

        if (uiState.stage === 'onboarding') {
            const suggestedId = (stm && stm.buildPayload().anonymous_student_id) || 'UAIC-2026-0001';
            bodyHtml = `
                <div class="space-y-4">
                    <div class="text-xs text-slate-300 leading-relaxed">
                        ${isRo
                            ? 'Bine ai venit în <b>Modul Studiu 3DGL Academy</b>. Sesiunea durează ~5–10 minute: <b>Pre-Test → Tur & Laborator 3D → Verificare 2D→3D → Post-Test → Chestionar SUS</b>.'
                            : 'Welcome to <b>3DGL Academy Study Mode</b>. The session takes ~5–10 minutes: <b>Pre-Test → 3D Guided Lab → 2D→3D Section Check → Post-Test → SUS Survey</b>.'}
                    </div>
                    <div class="rounded-xl border border-cyan-500/30 bg-slate-950/80 p-3.5 space-y-2">
                        <label class="block text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                            ${isRo ? 'Cod Anonim de Student (fără nume / email)' : 'Anonymous Student ID (no name / email)'}
                        </label>
                        <div class="flex gap-2">
                            <input id="study-anon-id" type="text" value="${suggestedId}" maxlength="48" class="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400">
                            <button type="button" id="study-gen-id" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-cyan-300">
                                <i class="fa-solid fa-shuffle mr-1"></i>${isRo ? 'Generează' : 'New ID'}
                            </button>
                        </div>
                        <p class="text-[11px] text-slate-400">
                            ${isRo
                                ? 'Nu se colectează nume, adrese de email, IP sau cookie-uri publicitare. Doar metrici educaționale anonimizate sunt salvate pentru cercetare.'
                                : 'No names, email addresses, IP logs, or tracking cookies are collected. Only anonymized learning metrics are stored for academic research.'}
                        </p>
                    </div>
                    <label class="flex items-start gap-2.5 text-xs text-slate-200 cursor-pointer">
                        <input id="study-consent" type="checkbox" checked class="mt-0.5 accent-emerald-500">
                        <span>${isRo ? 'Sunt de acord cu utilizarea anonimizată a datelor sesiunii mele în scop de cercetare educațională.' : 'I consent to the anonymized use of my session metrics for educational geoscience research.'}</span>
                    </label>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end gap-2 pt-2">
                        ${!gateLocked ? `<button type="button" id="study-skip-sandbox" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">${isRo ? 'Mergi la Sandbox' : 'Go to Sandbox'}</button>` : ''}
                        <button type="button" id="study-start-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Începe Pre-Testul →' : 'Start Pre-Test →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'pretest') {
            bodyHtml = `
                <div class="space-y-3">
                    <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 2/5 — Pre-Test (5 întrebări scurte de geologie structurală)' : 'Stage 2/5 — Pre-Test (5 quick structural geology questions)'}</div>
                    <div class="space-y-2.5 max-h-[56vh] overflow-y-auto pr-1">${renderQuizQuestions(PRE_TEST, 'pre')}</div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex justify-end pt-2">
                        <button type="button" id="study-pre-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Continuă la Laboratorul 3D →' : 'Continue to 3D Lab →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'challenge') {
            bodyHtml = `
                <div class="space-y-4">
                    <div class="text-xs text-emerald-300 font-semibold">${isRo ? 'Etapa 3/5 — Challenge Mode: Verificare Secțiune 2D → 3D' : 'Stage 3/5 — Challenge Mode: 2D → 3D Section Check'}</div>
                    <div class="rounded-xl border border-indigo-500/35 bg-slate-950/80 p-4 text-xs text-slate-200 leading-relaxed space-y-2">
                        <p>${isRo
                            ? `<b>Scenariu:</b> Un strat planar aflorează pe un teren orizontal și are o înclinare reală de <b>${CHALLENGE_TARGET.trueDipDeg}°</b>. Un foraj vertical este amplasat la distanța orizontală <b>d = ${CHALLENGE_TARGET.distanceM} m</b> pe direcția de înclinare (perpendicular pe strike).`
                            : `<b>Scenario:</b> A planar stratum crops out on flat terrain with a true dip of <b>${CHALLENGE_TARGET.trueDipDeg}°</b>. A vertical borehole is drilled at horizontal distance <b>d = ${CHALLENGE_TARGET.distanceM} m</b> down-dip (perpendicular to strike).`}</p>
                        <p class="text-slate-400">${isRo
                            ? 'Introdu unghiul de înclinare estimat (θ) și adâncimea estimată de intersecție în foraj (z = d · tan θ) pentru a calcula eroarea geometrică Δθ și Δz.'
                            : 'Enter your estimated true dip angle (θ) and vertical borehole intersection depth (z = d · tan θ) to compute geometric error Δθ and Δz.'}</p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 mb-1">${isRo ? 'Înclinare estimată θ (°)' : 'Estimated Dip Angle θ (°)'}</label>
                            <input id="study-dip-input" type="number" step="0.5" min="0" max="90" placeholder="ex. 35" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                        </div>
                        <div>
                            <label class="block text-[11px] font-bold text-slate-300 mb-1">${isRo ? 'Adâncime estimată foraj z (m)' : 'Estimated Borehole Depth z (m)'}</label>
                            <input id="study-depth-input" type="number" step="1" min="0" max="5000" placeholder="ex. 140" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs font-mono text-white">
                        </div>
                    </div>
                    <div id="study-challenge-feedback" class="hidden rounded-xl border p-3 text-xs"></div>
                    <div id="study-err" class="hidden text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-lg px-3 py-2"></div>
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <button type="button" id="study-back-lab" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
                            ${isRo ? '← Înapoi la Simulator 3D' : '← Back to 3D Simulator'}
                        </button>
                        <button type="button" id="study-challenge-submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-lg">
                            ${isRo ? 'Verifică & Continuă la Post-Test →' : 'Submit Check & Go to Post-Test →'}
                        </button>
                    </div>
                </div>
            `;
        } else if (uiState.stage === 'posttest') {
            bodyHtml = `
                <div class="space-y-3">
                    <div class="text-xs text-cyan-300 font-semibold">${isRo ? 'Etapa 4/5 — Post-Test (5 întrebări de transfer)' : 'Stage 4/5 — Post-Test (5 transfer questions)'}</div>
                    ${uiState.lastChallenge ? `<div class="rounded-xl bg-slate-950/80 border border-emerald-500/35 px-3 py-2 text-[11px] text-emerald-200 font-mono">Δθ = ${uiState.lastChallenge.delta_theta_deg}° &nbsp;|&nbsp; Δz = ${uiState.lastChallenge.delta_z_m} m</div>` : ''}
                    <div class="space-y-2.5 max-h-[52vh] overflow-y-auto pr-1">${renderQuizQuestions(POST_TEST, 'post')}</div>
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
            const statusBanner = res.ok
                ? `<div class="rounded-xl border border-emerald-500/45 bg-emerald-950/50 p-3 text-xs text-emerald-200"><b>✓ ${isRo ? 'Telemetria anonimizată a fost salvată pe server!' : 'Anonymized telemetry saved to server!'}</b> <span class="font-mono text-[11px] block mt-1">session_id: ${p.session_id || '-'} | persisted: ${(res.data && res.data.persisted && res.data.persisted.join(', ')) || 'queued'}</span></div>`
                : `<div class="rounded-xl border border-amber-500/45 bg-amber-950/50 p-3 text-xs text-amber-200"><b>⚠ ${isRo ? 'Serverul nu a confirmat salvarea (posibil offline). Folosește descărcarea locală JSON / CSV de mai jos.' : 'Server did not confirm save (possibly offline). Use the local JSON / CSV fallback download below.'}</b></div>`;
            bodyHtml = `
                <div class="space-y-4">
                    ${statusBanner}
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center text-xs">
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Pre / Post</div><div class="text-base font-black text-cyan-300">${uiState.preScore ?? '-'}/5 → ${uiState.postScore ?? '-'}/5</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">Δθ / Δz</div><div class="text-base font-black text-indigo-300">${p.geometric_error ? p.geometric_error.delta_theta_deg : '-'}° / ${p.geometric_error ? p.geometric_error.delta_z_m : '-'} m</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">SUS Score</div><div class="text-base font-black text-amber-300">${p.sus_score ?? '-'} / 100</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">${isRo ? 'Timp Activ' : 'Active Time'}</div><div class="text-base font-black text-emerald-300">${p.active_time_on_task_s ?? 0} s</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">2D ↔ 3D</div><div class="text-base font-black text-white">${p.view_switch_2d_3d_count ?? 0}</div></div>
                        <div class="rounded-xl bg-slate-950 border border-slate-800 p-3"><div class="text-slate-400 text-[10px]">ID Anonim</div><div class="text-xs font-mono font-bold text-slate-200 truncate mt-1">${p.anonymous_student_id || '-'}</div></div>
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
                            <div class="text-sm font-extrabold text-white">3DGL Academy — ${isRo ? 'Mod Studiu Universitar' : 'University Study Mode'}</div>
                            <div class="text-[10.5px] text-emerald-300 font-medium">${isRo ? 'Cercetare educațională anonimizată • Fără date personale' : 'Anonymized educational research • Zero PII'}</div>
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

        const bRo = document.getElementById('study-lang-ro');
        const bEn = document.getElementById('study-lang-en');
        if (bRo) bRo.onclick = () => { uiState.lang = 'ro'; renderModalContent(); };
        if (bEn) bEn.onclick = () => { uiState.lang = 'en'; renderModalContent(); };

        const closeX = document.getElementById('study-close-x');
        if (closeX) closeX.onclick = closeAllToSandbox;

        const skipBtn = document.getElementById('study-skip-sandbox');
        if (skipBtn) skipBtn.onclick = closeAllToSandbox;

        const genBtn = document.getElementById('study-gen-id');
        if (genBtn && stm) {
            genBtn.onclick = () => {
                const inp = document.getElementById('study-anon-id');
                if (inp) inp.value = stm.generateAnonymousId('UAIC');
            };
        }

        const startBtn = document.getElementById('study-start-btn');
        if (startBtn && stm) {
            startBtn.onclick = () => {
                const inp = document.getElementById('study-anon-id');
                const consent = document.getElementById('study-consent');
                const clean = stm.sanitizeAnonymousId(inp ? inp.value : '');
                if (!clean) {
                    showErr(isRo ? 'Introdu un cod anonim valid (3–48 caractere alfanumerice/cratimă, fără email sau spații).' : 'Enter a valid anonymous ID (3–48 alphanumeric/dash chars, no email or spaces).');
                    return;
                }
                if (consent && !consent.checked) {
                    showErr(isRo ? 'Te rugăm să confirmi acordul pentru utilizarea anonimizată.' : 'Please confirm anonymized research consent to continue.');
                    return;
                }
                stm.startOnboarding(clean, { lang: uiState.lang });
                bind2D3DSwitchTracking();
                openModal('pretest');
            };
        }

        const preBtn = document.getElementById('study-pre-submit');
        if (preBtn && stm) {
            preBtn.onclick = () => {
                let score = 0;
                for (const q of PRE_TEST) {
                    const sel = document.querySelector(`input[name="pre_${q.id}"]:checked`);
                    if (!sel) {
                        showErr(isRo ? 'Te rugăm să răspunzi la toate cele 5 întrebări din Pre-Test.' : 'Please answer all 5 Pre-Test questions.');
                        return;
                    }
                    if (sel.value === q.correct) score++;
                }
                uiState.preScore = score;
                stm.logEvent('pretest_complete', `${score}_of_${PRE_TEST.length}`);
                uiState.labStartMs = Date.now();
                openModal('lab_hud');
            };
        }

        const backLab = document.getElementById('study-back-lab');
        if (backLab) backLab.onclick = () => openModal('lab_hud');

        const chBtn = document.getElementById('study-challenge-submit');
        if (chBtn && stm) {
            chBtn.onclick = () => {
                const dipVal = Number(document.getElementById('study-dip-input')?.value);
                const depthVal = Number(document.getElementById('study-depth-input')?.value);
                if (!Number.isFinite(dipVal) || !Number.isFinite(depthVal) || document.getElementById('study-dip-input')?.value === '' || document.getElementById('study-depth-input')?.value === '') {
                    showErr(isRo ? 'Introdu ambele valori numerice (θ și z).' : 'Please enter both numeric estimates (θ and z).');
                    return;
                }
                uiState.challengeAttempts += 1;
                const dTheta = Math.abs(dipVal - CHALLENGE_TARGET.trueDipDeg);
                const dZ = Math.abs(depthVal - CHALLENGE_TARGET.trueDepthM);
                const tourMs = uiState.labStartMs ? (Date.now() - uiState.labStartMs) : 0;
                stm.completeGuidedTour(tourMs);
                uiState.lastChallenge = stm.recordChallengeResult({
                    challengeId: CHALLENGE_TARGET.id,
                    deltaThetaDeg: dTheta,
                    deltaZM: dZ,
                    passed: dTheta <= 5 && dZ <= 15,
                    attempts: uiState.challengeAttempts
                });
                openModal('posttest');
            };
        }

        const postBtn = document.getElementById('study-post-submit');
        if (postBtn && stm) {
            postBtn.onclick = () => {
                let score = 0;
                for (const q of POST_TEST) {
                    const sel = document.querySelector(`input[name="post_${q.id}"]:checked`);
                    if (!sel) {
                        showErr(isRo ? 'Te rugăm să răspunzi la toate cele 5 întrebări din Post-Test.' : 'Please answer all 5 Post-Test questions.');
                        return;
                    }
                    if (sel.value === q.correct) score++;
                }
                uiState.postScore = score;
                stm.logEvent('posttest_complete', `${score}_of_${POST_TEST.length}`);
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
                        showErr(isRo ? 'Te rugăm să selectezi un răspuns (1–5) pentru toate cele 10 afirmații SUS.' : 'Please rate all 10 SUS statements (1–5).');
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
        PRE_TEST: PRE_TEST,
        POST_TEST: POST_TEST,
        SUS_ITEMS: SUS_ITEMS,
        CHALLENGE_TARGET: CHALLENGE_TARGET
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(typeof window !== 'undefined' ? window : globalThis);
