/**
 * 3DGLAcademy v4.2.0 Study Mode, Dual-Cohort Gate & Pseudonymous Telemetry Client
 *
 * Supports:
 *  - Cohort A1: UAIC Inginerie Geologică Anul 2 (`uaic_ig2`, 43 accounts IG2-2601..IG2-2643)
 *  - Cohort A2: UAIC Inginerie Geologică Anul 3 (`uaic_ig3`, 36 accounts IG3-2601..IG3-2636)
 *  - Cohort B : Open / External Participants (`open_guest`, role-tagged, optional full test or fast-track)
 *
 * Features:
 *  - Deterministic per-user seed (FNV-1a 32-bit) so refreshing/clearing cookies serves the exact same isomorphic test
 *  - LocalStorage auto-checkpointing & crash recovery (`3dglacademy_study_session_v2`)
 *  - Standard Brooke (1996) SUS calculator + normalized learning gain g = (post - pre) / (max - pre)
 *  - Zero plaintext passwords or real names in frontend or D1 telemetry payload
 */
(function (global) {
    'use strict';

    const STORAGE_KEY_GATE = '3dglacademy_study_completed_v2';
    const STORAGE_KEY_SESSION = '3dglacademy_study_session_v2';

    function getConfig() {
        const cfg = global.GEOLOGYLAB_CONFIG || {};
        const gateFlag = typeof global.RESEARCH_GATE_ENABLED === 'boolean'
            ? global.RESEARCH_GATE_ENABLED
            : (typeof cfg.RESEARCH_GATE_ENABLED === 'boolean' ? cfg.RESEARCH_GATE_ENABLED : true);

        return {
            RESEARCH_GATE_ENABLED: gateFlag,
            TELEMETRY_ENDPOINT: cfg.TELEMETRY_ENDPOINT || 'https://www.3dgeologylab.com/api/telemetry',
            TELEMETRY_LOCAL_FALLBACK: cfg.TELEMETRY_LOCAL_FALLBACK !== false,
            APP_VERSION: '4.2.0'
        };
    }

    function parseUrlRoute() {
        const params = new URLSearchParams(global.location ? global.location.search : '');
        const modeParam = (params.get('mode') || '').trim().toLowerCase();
        const langParam = (params.get('lang') || '').trim().toLowerCase();
        const hash = (global.location ? global.location.hash : '').toLowerCase();

        const isStudyMode = modeParam === 'study' || hash === '#study';
        return {
            mode: isStudyMode ? 'study' : 'sandbox',
            isStudyMode: isStudyMode,
            lang: langParam === 'en' ? 'en' : (langParam === 'ro' ? 'ro' : null)
        };
    }

    /**
     * Deterministic 32-bit FNV-1a hash & Mulberry32 PRNG for reproducible isomorphic exam variants.
     */
    function fnv1aHash(str) {
        let h = 0x811c9dc5;
        const s = String(str || '');
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 0x01000193);
        }
        return h >>> 0;
    }

    function createSeededRng(seedStr) {
        let a = fnv1aHash(seedStr) || 0x9e3779b9;
        return function () {
            a |= 0;
            a = a + 0x6D2B79F5 | 0;
            let t = Math.imul(a ^ a >>> 15, 1 | a);
            t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
            return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    }

    function generateGuestId() {
        const year = new Date().getFullYear();
        const bytes = new Uint8Array(3);
        if (global.crypto && global.crypto.getRandomValues) {
            global.crypto.getRandomValues(bytes);
        } else {
            for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
        }
        const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        return `EXT-${year}-${hex}`;
    }

    function sanitizeAnonymousId(input) {
        const trimmed = String(input || '').trim().toUpperCase();
        if (!trimmed || trimmed.includes('@') || /\s/.test(trimmed)) return null;
        if (!/^[A-Z0-9._-]{3,48}$/.test(trimmed)) return null;
        return trimmed;
    }

    function computeSusScore(responses) {
        if (!Array.isArray(responses) || responses.length !== 10) return null;
        let sum = 0;
        for (let i = 0; i < 10; i++) {
            const val = Number(responses[i]);
            if (!Number.isInteger(val) || val < 1 || val > 5) return null;
            sum += (i % 2 === 0) ? (val - 1) : (5 - val);
        }
        return Number((sum * 2.5).toFixed(1));
    }

    function createSessionManager() {
        const route = parseUrlRoute();
        let activeMs = 0;
        let lastActiveStart = null;
        let visibilityBound = false;

        const defaultState = () => ({
            schema_version: '2.0',
            app_name: '3DGLAcademy',
            app_version: getConfig().APP_VERSION,
            session_id: (global.crypto && global.crypto.randomUUID)
                ? global.crypto.randomUUID()
                : 'sess-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
            anonymous_student_id: null,
            cohort: 'open_guest',        // 'uaic_ig2' | 'uaic_ig3' | 'open_guest'
            user_role: 'general_user',   // 'uaic_student' | 'geology_student_ext' | 'geology_teacher' | 'other_student' | 'other_teacher' | 'general_user'
            path_taken: 'full_test',     // 'full_test' | 'fast_track'
            variant_seed: null,
            gdpr_consent: {
                lab_and_research: false,
                open_science_publish: false
            },
            resume_count: 0,
            current_stage: 'onboarding',
            mode: route.mode,
            lang: route.lang || 'ro',
            research_gate_enabled: getConfig().RESEARCH_GATE_ENABLED,
            view_switch_2d_3d_count: 0,
            tutorial_steps: {
                orbit_3d: false,
                map_view: false,
                section_slice: false,
                strike_dip: false
            },
            pre_test: {
                score: null,
                max_score: 5,
                answers: {}
            },
            post_test: {
                score: null,
                max_score: 5,
                answers: {}
            },
            challenges: [],
            sus_responses: [],
            sus_score: null,
            stages: {
                onboarding_completed: false,
                pretest_completed: false,
                tour_completed: false,
                tour_duration_ms: 0,
                challenge_completed: false,
                posttest_completed: false,
                sus_completed: false,
                sandbox_unlocked: !getConfig().RESEARCH_GATE_ENABLED
            },
            clickstream_events: [],
            started_at: Date.now()
        });

        let state = defaultState();

        function persistCheckpoint() {
            try {
                if (!global.localStorage) return;
                const snap = Object.assign({}, state, {
                    saved_active_ms: getActiveTimeMs()
                });
                global.localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(snap));
            } catch (e) {}
        }

        function restoreCheckpoint() {
            try {
                if (!global.localStorage) return false;
                if (global.localStorage.getItem(STORAGE_KEY_GATE) === '1') {
                    state.stages.sandbox_unlocked = true;
                }
                const raw = global.localStorage.getItem(STORAGE_KEY_SESSION);
                if (!raw) return false;
                const parsed = JSON.parse(raw);
                if (!parsed || !parsed.anonymous_student_id || !parsed.stages || !parsed.stages.onboarding_completed) {
                    return false;
                }
                state = Object.assign(defaultState(), parsed);
                activeMs = Math.max(0, Number(parsed.saved_active_ms) || 0);
                state.resume_count = (Number(parsed.resume_count) || 0) + 1;
                if (route.lang) state.lang = route.lang;
                logEvent('session_resumed', `stage_${state.current_stage}_r${state.resume_count}`);
                persistCheckpoint();
                return true;
            } catch (e) {
                return false;
            }
        }

        function resetSession() {
            try {
                if (global.localStorage) {
                    global.localStorage.removeItem(STORAGE_KEY_SESSION);
                    global.localStorage.removeItem(STORAGE_KEY_GATE);
                }
            } catch (e) {}
            activeMs = 0;
            lastActiveStart = null;
            state = defaultState();
            return state;
        }

        function pauseTimer() {
            if (lastActiveStart !== null) {
                activeMs += Math.max(0, Date.now() - lastActiveStart);
                lastActiveStart = null;
                persistCheckpoint();
            }
        }

        function resumeTimer() {
            if (lastActiveStart === null && (!global.document || !global.document.hidden)) {
                lastActiveStart = Date.now();
            }
        }

        function bindVisibilityListeners() {
            if (visibilityBound || !global.document) return;
            visibilityBound = true;
            global.document.addEventListener('visibilitychange', () => {
                if (global.document.hidden) pauseTimer();
                else resumeTimer();
            });
            global.addEventListener('blur', pauseTimer);
            global.addEventListener('focus', resumeTimer);
            global.addEventListener('pagehide', pauseTimer);
        }

        function getActiveTimeMs() {
            const liveDelta = lastActiveStart !== null ? Math.max(0, Date.now() - lastActiveStart) : 0;
            return Math.round(activeMs + liveDelta);
        }

        function logEvent(type, detail) {
            if (state.clickstream_events.length >= 300) return;
            state.clickstream_events.push({
                t: Date.now() - state.started_at,
                type: String(type || 'event').replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 40),
                detail: String(detail || '').replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 64)
            });
        }

        function startSession(opts) {
            const o = opts || {};
            const cleanId = sanitizeAnonymousId(o.anonymousId) || generateGuestId();
            const isReturningSameUser = (state.anonymous_student_id === cleanId && state.stages.onboarding_completed);

            if (!isReturningSameUser) {
                state.anonymous_student_id = cleanId;
                state.cohort = o.cohort || 'open_guest';
                state.user_role = o.userRole || (state.cohort === 'open_guest' ? 'general_user' : 'uaic_student');
                state.path_taken = o.pathTaken || 'full_test';
                state.variant_seed = fnv1aHash(`${cleanId}:${o.seedSalt || '3dgl-2026'}`);
                state.gdpr_consent = {
                    lab_and_research: Boolean(o.consentLab),
                    open_science_publish: Boolean(o.consentPublish)
                };
                state.stages.onboarding_completed = true;
                state.current_stage = (state.path_taken === 'fast_track') ? 'lab_hud' : 'pretest';
            }
            if (o.lang === 'ro' || o.lang === 'en') state.lang = o.lang;

            bindVisibilityListeners();
            resumeTimer();
            logEvent('onboarding_complete', `${state.cohort}_${state.user_role}_${state.path_taken}`);
            persistCheckpoint();
            return state;
        }

        function setStage(stageName) {
            state.current_stage = stageName;
            persistCheckpoint();
        }

        function recordPreTest(score, maxScore, answers) {
            state.pre_test = {
                score: Number(score),
                max_score: Number(maxScore) || 5,
                answers: Object.assign({}, answers || {})
            };
            state.stages.pretest_completed = true;
            state.current_stage = 'lab_hud';
            logEvent('pretest_complete', `${score}_of_${maxScore}`);
            persistCheckpoint();
        }

        function markTutorialStep(stepKey) {
            if (!state.tutorial_steps || !(stepKey in state.tutorial_steps)) return false;
            if (!state.tutorial_steps[stepKey]) {
                state.tutorial_steps[stepKey] = true;
                logEvent('tutorial_step', stepKey);
                persistCheckpoint();
                return true;
            }
            return false;
        }

        function completeGuidedTour(durationMs) {
            state.stages.tour_completed = true;
            state.stages.tour_duration_ms = Math.max(0, Math.round(Number(durationMs) || 0));
            logEvent('guided_tour_complete', String(Math.round(state.stages.tour_duration_ms / 1000)) + 's');
            persistCheckpoint();
        }

        function recordViewSwitch(fromView, toView) {
            state.view_switch_2d_3d_count += 1;
            logEvent('view_switch', `${fromView || '2d'}_to_${toView || '3d'}`);
            persistCheckpoint();
            return state.view_switch_2d_3d_count;
        }

        function recordChallengeResult(result) {
            const entry = {
                challenge_id: String(result && result.challengeId || 'obs-3d-' + (state.challenges.length + 1)),
                regime_selected: result && result.regimeSelected ? String(result.regimeSelected) : null,
                regime_correct: Boolean(result && result.regimeCorrect),
                delta_theta_deg: Number.isFinite(Number(result && result.deltaThetaDeg))
                    ? Number(Math.abs(Number(result.deltaThetaDeg)).toFixed(2))
                    : null,
                delta_z_m: Number.isFinite(Number(result && result.deltaZM))
                    ? Number(Math.abs(Number(result.deltaZM)).toFixed(2))
                    : null,
                passed: Boolean(result && result.passed),
                attempts: Math.max(1, Math.round(Number(result && result.attempts) || 1))
            };
            state.challenges.push(entry);
            state.stages.challenge_completed = true;
            state.current_stage = (state.path_taken === 'fast_track') ? 'sus' : 'posttest';
            logEvent('challenge_submit', `${entry.challenge_id}_dT${entry.delta_theta_deg}_dZ${entry.delta_z_m}`);
            persistCheckpoint();
            return entry;
        }

        function recordPostTest(score, maxScore, answers) {
            state.post_test = {
                score: Number(score),
                max_score: Number(maxScore) || 5,
                answers: Object.assign({}, answers || {})
            };
            state.stages.posttest_completed = true;
            state.current_stage = 'sus';
            logEvent('posttest_complete', `${score}_of_${maxScore}`);
            persistCheckpoint();
        }

        function completeSusAndUnlock(responses) {
            const score = computeSusScore(responses);
            if (score !== null) {
                state.sus_responses = responses.map(Number);
                state.sus_score = score;
                state.stages.sus_completed = true;
            }
            state.stages.sandbox_unlocked = true;
            state.current_stage = 'done';
            try { global.localStorage && global.localStorage.setItem(STORAGE_KEY_GATE, '1'); } catch (e) {}
            logEvent('sus_complete_unlock', score !== null ? String(score) : 'skipped');
            persistCheckpoint();
            return score;
        }

        function isSandboxUnlocked() {
            if (!getConfig().RESEARCH_GATE_ENABLED) return true;
            return Boolean(state.stages.sandbox_unlocked);
        }

        function getMeanMetric(key) {
            const vals = state.challenges.map(c => c[key]).filter(v => typeof v === 'number' && Number.isFinite(v));
            if (!vals.length) return null;
            return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
        }

        function computeLearningGain() {
            const pre = state.pre_test && state.pre_test.score;
            const post = state.post_test && state.post_test.score;
            const maxS = (state.pre_test && state.pre_test.max_score) || 5;
            if (typeof pre !== 'number' || typeof post !== 'number') {
                return { delta_score: null, normalized_gain: null };
            }
            const delta = Number((post - pre).toFixed(2));
            const denom = maxS - pre;
            const normGain = denom > 0 ? Number(((post - pre) / denom).toFixed(3)) : null;
            return { delta_score: delta, normalized_gain: normGain };
        }

        function buildPayload() {
            const activeTimeMs = getActiveTimeMs();
            const gain = computeLearningGain();
            return {
                schema_version: state.schema_version,
                app_name: state.app_name,
                app_version: state.app_version,
                anonymous_student_id: state.anonymous_student_id || generateGuestId(),
                session_id: state.session_id,
                cohort: state.cohort,
                user_role: state.user_role,
                path_taken: state.path_taken,
                variant_seed: state.variant_seed,
                gdpr_consent: Object.assign({}, state.gdpr_consent),
                resume_count: state.resume_count,
                mode: state.mode,
                lang: state.lang,
                research_gate_enabled: getConfig().RESEARCH_GATE_ENABLED,
                active_time_on_task_ms: activeTimeMs,
                active_time_on_task_s: Number((activeTimeMs / 1000).toFixed(2)),
                view_switch_2d_3d_count: state.view_switch_2d_3d_count,
                assessment: {
                    pre_score: state.pre_test.score,
                    post_score: state.post_test.score,
                    max_score: state.pre_test.max_score,
                    delta_score: gain.delta_score,
                    normalized_gain: gain.normalized_gain,
                    pre_answers: Object.assign({}, state.pre_test.answers),
                    post_answers: Object.assign({}, state.post_test.answers),
                    tutorial_steps: Object.assign({}, state.tutorial_steps)
                },
                geometric_error: {
                    delta_theta_deg: getMeanMetric('delta_theta_deg'),
                    delta_z_m: getMeanMetric('delta_z_m'),
                    challenges: state.challenges.slice()
                },
                sus_score: state.sus_score,
                sus_responses: state.sus_responses.slice(),
                stages: Object.assign({}, state.stages),
                clickstream_events: state.clickstream_events.slice(),
                client_timestamp: new Date().toISOString()
            };
        }

        async function submitTelemetry(customEndpoint) {
            const cfg = getConfig();
            const endpoint = customEndpoint || cfg.TELEMETRY_ENDPOINT;
            const payload = buildPayload();

            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    keepalive: true
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok) {
                    return { ok: false, fallback_recommended: true, status: res.status, data, payload };
                }
                return {
                    ok: true,
                    fallback_recommended: Boolean(data.fallback_recommended),
                    status: res.status,
                    data,
                    payload
                };
            } catch (err) {
                return {
                    ok: false,
                    fallback_recommended: true,
                    error: 'network_error',
                    payload
                };
            }
        }

        function triggerDownload(filename, content, mimeType) {
            if (!global.document) return;
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = global.document.createElement('a');
            a.href = url;
            a.download = filename;
            global.document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function downloadTelemetryJSON() {
            const payload = buildPayload();
            const fname = `3dgl-academy-telemetry-${payload.anonymous_student_id}.json`;
            triggerDownload(fname, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
            return payload;
        }

        function csvEscape(v) {
            const s = v === null || v === undefined ? '' : String(v);
            return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        }

        function downloadTelemetryCSV() {
            const p = buildPayload();
            const headers = [
                'session_id',
                'anonymous_student_id',
                'cohort',
                'user_role',
                'path_taken',
                'variant_seed',
                'gdpr_lab_research',
                'gdpr_open_publish',
                'resume_count',
                'mode',
                'lang',
                'app_version',
                'active_time_on_task_s',
                'view_switch_2d_3d_count',
                'pre_score',
                'post_score',
                'delta_score',
                'normalized_gain',
                'delta_theta_deg',
                'delta_z_m',
                'sus_score',
                'tour_completed',
                'challenge_completed',
                'sus_completed',
                'client_timestamp'
            ];
            const values = [
                p.session_id,
                p.anonymous_student_id,
                p.cohort,
                p.user_role,
                p.path_taken,
                p.variant_seed,
                p.gdpr_consent.lab_and_research,
                p.gdpr_consent.open_science_publish,
                p.resume_count,
                p.mode,
                p.lang,
                p.app_version,
                p.active_time_on_task_s,
                p.view_switch_2d_3d_count,
                p.assessment.pre_score,
                p.assessment.post_score,
                p.assessment.delta_score,
                p.assessment.normalized_gain,
                p.geometric_error.delta_theta_deg,
                p.geometric_error.delta_z_m,
                p.sus_score,
                p.stages.tour_completed,
                p.stages.challenge_completed,
                p.stages.sus_completed,
                p.client_timestamp
            ];
            const csv = headers.join(',') + '\n' + values.map(csvEscape).join(',') + '\n';
            const fname = `3dgl-academy-telemetry-${p.anonymous_student_id}.csv`;
            triggerDownload(fname, csv, 'text/csv;charset=utf-8');
            return csv;
        }

        const wasRestored = restoreCheckpoint();
        if (wasRestored) {
            bindVisibilityListeners();
            resumeTimer();
        }

        return {
            route: route,
            wasRestored: () => wasRestored,
            getState: () => state,
            isStudyModeRoute: () => route.isStudyMode,
            isResearchGateEnabled: () => getConfig().RESEARCH_GATE_ENABLED,
            isSandboxUnlocked: isSandboxUnlocked,
            fnv1aHash: fnv1aHash,
            createSeededRng: createSeededRng,
            generateGuestId: generateGuestId,
            sanitizeAnonymousId: sanitizeAnonymousId,
            computeSusScore: computeSusScore,
            startSession: startSession,
            setStage: setStage,
            recordPreTest: recordPreTest,
            markTutorialStep: markTutorialStep,
            completeGuidedTour: completeGuidedTour,
            recordViewSwitch: recordViewSwitch,
            recordChallengeResult: recordChallengeResult,
            recordPostTest: recordPostTest,
            completeSusAndUnlock: completeSusAndUnlock,
            resetSession: resetSession,
            logEvent: logEvent,
            getActiveTimeMs: getActiveTimeMs,
            buildPayload: buildPayload,
            submitTelemetry: submitTelemetry,
            downloadTelemetryJSON: downloadTelemetryJSON,
            downloadTelemetryCSV: downloadTelemetryCSV
        };
    }

    global.StudyModeTelemetry = createSessionManager();
})(typeof window !== 'undefined' ? window : globalThis);
