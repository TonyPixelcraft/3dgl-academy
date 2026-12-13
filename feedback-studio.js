/* ============================================================================
 * feedback-studio.js — 3DGLAcademy Interactive Bug Snap, Suggestions &
 *                      Geological Knowledge Contributor Studio (Option 3 Hybrid)
 * ============================================================================
 * Works 100% offline & on static hosting (GitHub Pages / Cloudflare Pages).
 *
 * TO ENABLE DIRECT 1-CLICK IN-APP EMAIL DELIVERY (FREE):
 *   1. Visit https://web3forms.com (enter tony.dumitriu@3dgeologylab.com)
 *      -> Paste your free Access Key into FEEDBACK_CONFIG.web3formsAccessKey below
 *   OR
 *   2. Visit https://formspree.io -> Paste your endpoint URL into formspreeEndpoint.
 *
 * Even before pasting a key, users can immediately submit via:
 *   - Pre-filled GitHub Issue, Pre-filled Email (mailto:),
 *   - Copy Full Markdown Report, Download Diagnostic JSON, and Download Canvas PNG!
 * ============================================================================ */
(function(global) {
    if (global.FeedbackStudioAPI) return;

    const FEEDBACK_CONFIG = {
        apiEndpoint: "https://www.3dgeologylab.com/api/feedback",
        web3formsAccessKey: "",
        formspreeEndpoint: "",
        recipientEmail: "tony.dumitriu@3dgeologylab.com",
        githubRepoIssuesUrl: "https://github.com/dtonycristian/3DGLAcademy/issues/new",
        appName: "3DGLAcademy",
        appVersion: "v4.2.0"
    };

    const TABS = [
        {
            id: "bug",
            icon: "fa-bug",
            accent: "rose",
            labelRo: "Raportează Bug",
            labelEn: "Report Bug",
            promptRo: "Ce comportament ciudat sau artefact ai observat? (Parametrii modelului sunt atașați automat!)",
            promptEn: "What weird geometry or bug did you spot? (Your exact model parameters are auto-attached!)",
            placeholderRo: "Descriere scurtă (opțional): ex. «La falie inversă + 2 cute + eroziune, marginea din spate iese din cub»...",
            placeholderEn: "Short note (optional): e.g. 'With reverse fault + folds + erosion, the back corner clips outside the cube'...",
            chips: [
                { id: "clip_cube", ro: "Blocul iese din cub", en: "Mesh clips outside cube" },
                { id: "fault_gap", ro: "Fisură / artefact pe falie", en: "Fault gap or mesh artifact" },
                { id: "erosion_glitch", ro: "Problemă eroziune / râuri", en: "Erosion / river glitch" },
                { id: "export_issue", ro: "Problemă Export 2D / hartă", en: "2D Export / map / column issue" },
                { id: "atlas_bug", ro: "Problemă Atlas / semne", en: "Atlas / strat / symbol bug" },
                { id: "ui_typo", ro: "Greșeală traducere / UI", en: "Translation / UI typo" }
            ]
        },
        {
            id: "feature",
            icon: "fa-lightbulb",
            accent: "amber",
            labelRo: "Sugerează Funcție",
            labelEn: "Suggest Feature",
            promptRo: "Ce structură, preset sau modul didactic ai vrea să construim în 3DGLAcademy?",
            promptEn: "What geological structure, preset, or teaching module would make 3DGLAcademy even better?",
            placeholderRo: "Descrie ideea ta (ex. «Preset dom de sare / diapir», «Modul foraj sondă», «Export Shapefile/GeoJSON»)...",
            placeholderEn: "Describe your idea (e.g. 'Salt diapir preset', 'Drilling rig module', 'Export GeoJSON / SVG')...",
            chips: [
                { id: "new_preset", ro: "Preset / structură 3D nouă", en: "New 3D preset / structure" },
                { id: "new_age", ro: "Vârstă stratigrafică / regională", en: "New stratigraphic / regional age" },
                { id: "new_symbol", ro: "Semn convențional / litologie", en: "New map / lithology symbol" },
                { id: "new_module", ro: "Modul nou (Foraj / Teren)", en: "New module (Drilling / Fieldwork)" },
                { id: "teaching_lab", ro: "Exercițiu didactic / laborator", en: "Teaching / lab exercise" },
                { id: "export_fmt", ro: "Format export (SVG / GIS / CAD)", en: "Export format (SVG / GIS / CAD)" }
            ]
        },
        {
            id: "knowledge",
            icon: "fa-earth-europe",
            accent: "emerald",
            labelRo: "Contribuie Cunoștințe",
            labelEn: "Contribute Knowledge",
            promptRo: "Împărtășește corecții științifice, vârste regionale/Paratethys, referințe GSSP sau semne geologice!",
            promptEn: "Share scientific refinements, regional/Paratethys stages, GSSP citations, biosphere notes, or map symbols!",
            placeholderRo: "Scrie contribuția ta + sursa/referința (ex. articol, hartă IGR, GSSP). Dacă dorești, bifează creditarea numelui mai jos!",
            placeholderEn: "Share your contribution + source/reference (e.g. paper, survey map, GSSP). Check credit below to be acknowledged!",
            chips: [
                { id: "paratethys", ro: "Corecție regională / Paratethys", en: "Regional / Paratethys refinement" },
                { id: "gssp_ref", ro: "Referință GSSP / GTS 2020", en: "GSSP / GTS 2020 citation" },
                { id: "biosphere", ro: "Notă biosferă / paleomediu", en: "Biosphere / paleoenvironment note" },
                { id: "symbol_std", ro: "Semn SR 3414 / IGR / FGDC", en: "SR 3414 / IGR / FGDC symbol" },
                { id: "glossary_def", ro: "Termen nou / definiție glosar", en: "New glossary term / definition" },
                { id: "field_case", ro: "Caz real de teren / preset", en: "Real field outcrop / preset" }
            ]
        }
    ];

    const state = {
        activeTab: "bug",
        selectedChips: new Set(),
        rating: 0,
        attachDiagnostics: true,
        snapshotDataUrl: null,
        diagnostics: null,
        showJsonPreview: false,
        isSubmitting: false
    };

    function isRoLang() {
        return (typeof global.currentLang === "undefined" || global.currentLang === "ro");
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function detectActiveModule() {
        const sim = document.getElementById("simulation-modal");
        if (sim && !sim.classList.contains("hidden")) {
            const exp = document.getElementById("sim3d-carto-export-modal");
            if (exp && !exp.classList.contains("hidden")) return "3D Tectonic Lab (2D Export Studio)";
            return "3D Tectonic Lab";
        }
        const sbx = document.getElementById("sandbox-modal");
        if (sbx && !sbx.classList.contains("hidden")) return "Forward 2D Kinematic Lab";
        const strat = document.getElementById("stratigraphy-modal");
        if (strat && !strat.classList.contains("hidden")) return "Geological Atlas & Encyclopedia";
        return "Main Portal";
    }

    function captureActiveSnapshot(moduleName) {
        try {
            if (moduleName.startsWith("3D Tectonic Lab")) {
                if (typeof global.captureSim3DSnapshotDataUrl === "function") {
                    const url = global.captureSim3DSnapshotDataUrl();
                    if (url && url.length > 200) return url;
                }
                const c = document.querySelector("#threejs-container canvas");
                if (c) return c.toDataURL("image/png");
            } else if (moduleName === "Forward 2D Kinematic Lab") {
                const c = document.getElementById("fwd-canvas");
                if (c) return c.toDataURL("image/png");
            }
        } catch (e) {}
        return null;
    }

    function captureLiveDiagnostics() {
        const activeModule = detectActiveModule();
        const diag = {
            app: `${FEEDBACK_CONFIG.appName} ${FEEDBACK_CONFIG.appVersion}`,
            timestamp: new Date().toISOString(),
            language: isRoLang() ? "ro" : "en",
            module: activeModule,
            viewport: `${global.innerWidth}x${global.innerHeight}`,
            userAgent: (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent.slice(0, 140) : ""
        };

        if (activeModule.startsWith("3D Tectonic Lab") && global.sim3DState) {
            const s = global.sim3DState;
            diag.sim3D = {
                process: s.process,
                faultSlip: s.slip,
                faultDip: s.dip,
                faultDipDir: s.faultDipDir,
                faultStrike: s.strike,
                faultPosX: s.faultPosX,
                faultPosZ: s.faultPosZ,
                faultCurvatureListric: s.faultCurvature,
                faultTopPct: s.faultTopPct,
                faultBotPct: s.faultBotPct,
                strataTiltDeg: s.strataTiltDeg,
                strataStrikeDeg: s.strataStrikeDeg,
                foldShortening: s.foldShortening,
                foldWavelength: s.foldWavelength,
                foldVergence: s.foldVergence,
                peneplainPct: s.peneplainPct,
                interfluveDepth: s.interfluveDepth,
                activeRiversCount: Array.isArray(s.activeRivers) ? s.activeRivers.length : 0,
                extraFaultsCount: Array.isArray(global.sim3DExtraFaults) ? global.sim3DExtraFaults.length : 0,
                extraFaults: (global.sim3DExtraFaults || []).map(ef => ({
                    process: ef.process || ef.type, dip: ef.dip, strike: ef.strike, slip: ef.slip, offsetX: ef.offsetX, curvature: ef.curvature || ef.listric
                })),
                volcanicsCount: Array.isArray(global.sim3DVolcanics) ? global.sim3DVolcanics.length : 0,
                strataCount: Array.isArray(global.sim3DStrata) ? global.sim3DStrata.length : 0,
                strata: (global.sim3DStrata || []).map(st => ({
                    age: st.age || st.nameEn, litho: st.litho, thickness: st.thickness
                })),
                strikeSlipTrimBox: !!s.strikeSlipTrimBox,
                lastAutoGen: global._sim3DLastSummary ? global._sim3DLastSummary.en : null
            };
        } else if (activeModule === "Forward 2D Kinematic Lab" && global.fwdState) {
            const f = global.fwdState;
            diag.forward2D = {
                preset: f.preset,
                algo: f.algo,
                sense: f.sense,
                slip: f.slip,
                psRatio: f.psRatio,
                triAngleDeg: f.triAngleDeg,
                shearAngleDeg: f.shearAngleDeg,
                historySteps: Array.isArray(f.history) ? f.history.length : 0,
                strataCount: Array.isArray(f.strataSpec) ? f.strataSpec.length : 0
            };
        } else if (activeModule === "Geological Atlas & Encyclopedia") {
            diag.atlas = {
                viewMode: global.stratViewMode || "chart",
                selectedType: global.stratSelectedType || "ics",
                selectedUnit: global.stratSelectedUnit || "",
                eraFilter: global.stratEraFilter || "ALL"
            };
        }

        return {
            diagnostics: diag,
            snapshotDataUrl: captureActiveSnapshot(activeModule)
        };
    }

    function getSavedContributor() {
        try {
            return {
                name: localStorage.getItem("3dgl_contrib_name") || "",
                affiliation: localStorage.getItem("3dgl_contrib_affil") || "",
                credit: localStorage.getItem("3dgl_contrib_credit") === "1"
            };
        } catch (e) {
            return { name: "", affiliation: "", credit: false };
        }
    }

    function saveContributor(name, affil, credit) {
        try {
            localStorage.setItem("3dgl_contrib_name", name || "");
            localStorage.setItem("3dgl_contrib_affil", affil || "");
            localStorage.setItem("3dgl_contrib_credit", credit ? "1" : "0");
        } catch (e) {}
    }

    function ensureModalDom() {
        let modal = document.getElementById("feedback-studio-modal");
        if (modal) return modal;

        modal = document.createElement("div");
        modal.id = "feedback-studio-modal";
        modal.className = "hidden fixed inset-0 bg-slate-950/85 backdrop-blur-md z-[120] flex items-center justify-center p-2 sm:p-4";
        modal.addEventListener("click", (ev) => {
            if (ev.target === modal) closeModal();
        });
        modal.innerHTML = `<div id="feedback-studio-card" class="bg-slate-900 border border-fuchsia-500/40 w-full max-w-2xl max-h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"></div>`;
        document.body.appendChild(modal);

        document.addEventListener("keydown", (ev) => {
            if (ev.key === "Escape") {
                const m = document.getElementById("feedback-studio-modal");
                if (m && !m.classList.contains("hidden")) closeModal();
            }
        });
        return modal;
    }

    function getTabDef(tabId) {
        return TABS.find(t => t.id === tabId) || TABS[0];
    }

    function buildStructuredReport() {
        const isRo = isRoLang();
        const tab = getTabDef(state.activeTab);
        const noteEl = document.getElementById("fb-note-input");
        const nameEl = document.getElementById("fb-contrib-name");
        const affilEl = document.getElementById("fb-contrib-affil");
        const creditEl = document.getElementById("fb-contrib-credit");

        const note = (noteEl ? noteEl.value : "").trim();
        const name = (nameEl ? nameEl.value : "").trim();
        const affil = (affilEl ? affilEl.value : "").trim();
        const credit = !!(creditEl && creditEl.checked);
        saveContributor(name, affil, credit);

        const chipLabels = tab.chips
            .filter(c => state.selectedChips.has(c.id))
            .map(c => c.en);

        const tagPrefix = tab.id === "bug" ? "[Bug]" : (tab.id === "feature" ? "[Suggestion]" : "[Geology Contribution]");
        const shortTopic = chipLabels.length > 0
            ? chipLabels.slice(0, 2).join(" + ")
            : (note ? note.slice(0, 55) : (state.diagnostics ? state.diagnostics.module : "3DGLAcademy"));
        const subject = `${tagPrefix} ${shortTopic} — ${FEEDBACK_CONFIG.appName}`;

        const lines = [];
        lines.push(`### ${tagPrefix} ${tab.labelEn} (${FEEDBACK_CONFIG.appName} ${FEEDBACK_CONFIG.appVersion})`);
        lines.push("");
        if (chipLabels.length > 0) lines.push(`- **Tags:** ${chipLabels.join(", ")}`);
        if (state.diagnostics) lines.push(`- **Module:** ${state.diagnostics.module} (${state.diagnostics.language.toUpperCase()})`);
        if (state.rating > 0) lines.push(`- **Experience / Realism Rating:** ${"★".repeat(state.rating)}${"☆".repeat(5 - state.rating)} (${state.rating}/5)`);
        if (name || affil) {
            lines.push(`- **Contributor:** ${name || "Anonymous"}${affil ? " — " + affil : ""}${credit ? " *(Credit requested in Contributors)*" : ""}`);
        }
        lines.push("");
        lines.push(`#### Description`);
        lines.push(note || (isRo ? "(Fără notă suplimentară — vezi etichetele și parametrii atașați)" : "(No extra note — see selected tags & attached model state)"));

        if (state.attachDiagnostics && state.diagnostics) {
            lines.push("");
            lines.push("#### Reproducible Model State (Auto-Captured JSON)");
            lines.push("```json");
            lines.push(JSON.stringify(state.diagnostics, null, 2));
            lines.push("```");
            if (state.snapshotDataUrl) {
                lines.push("");
                lines.push("*(Tip: A live canvas snapshot PNG is also available via 'Download PNG' to attach to this issue/email.)*");
            }
        }

        return {
            subject,
            markdown: lines.join("\n"),
            jsonPayload: {
                category: tab.id,
                tags: chipLabels,
                rating: state.rating || null,
                description: note,
                contributor: { name: name || null, affiliation: affil || null, requestCredit: credit },
                diagnostics: state.attachDiagnostics ? state.diagnostics : null
            }
        };
    }

    function showStatusBanner(kind, text) {
        const box = document.getElementById("fb-status-banner");
        if (!box) return;
        const styles = {
            success: "bg-emerald-950/80 border-emerald-500/50 text-emerald-200",
            info: "bg-sky-950/80 border-sky-500/50 text-sky-200",
            warn: "bg-amber-950/80 border-amber-500/50 text-amber-200",
            error: "bg-rose-950/80 border-rose-500/50 text-rose-200"
        };
        box.className = `rounded-xl border px-3 py-2 text-[11px] leading-snug ${styles[kind] || styles.info}`;
        box.innerHTML = text;
        box.classList.remove("hidden");
    }

    function copyTextToClipboard(txt) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(txt).then(() => true).catch(() => false);
        }
        try {
            const ta = document.createElement("textarea");
            ta.value = txt;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            return Promise.resolve(true);
        } catch (e) {
            return Promise.resolve(false);
        }
    }

    function triggerSingleDownload(href, filename) {
        const a = document.createElement("a");
        a.href = href;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    async function handleDirectSubmit() {
        const isRo = isRoLang();
        const report = buildStructuredReport();
        const hasApiEndpoint = !!(FEEDBACK_CONFIG.apiEndpoint && FEEDBACK_CONFIG.apiEndpoint.trim());
        const hasWeb3 = !!(FEEDBACK_CONFIG.web3formsAccessKey && FEEDBACK_CONFIG.web3formsAccessKey.trim());
        const hasFormspree = !!(FEEDBACK_CONFIG.formspreeEndpoint && FEEDBACK_CONFIG.formspreeEndpoint.trim());

        if (!hasApiEndpoint && !hasWeb3 && !hasFormspree) {
            // Hybrid graceful fallback when no free key is configured yet:
            // auto-copy full report to clipboard + open pre-filled email client!
            await copyTextToClipboard(report.markdown);
            const mailBody = report.markdown.slice(0, 1800) + (report.markdown.length > 1800 ? "\n\n[Full JSON copied to clipboard — paste with Ctrl+V]" : "");
            const mailUrl = `mailto:${encodeURIComponent(FEEDBACK_CONFIG.recipientEmail)}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(mailBody)}`;
            showStatusBanner("success", isRo
                ? `<strong>✓ Raportul complet a fost copiat în clipboard!</strong> Se deschide aplicația de Email către <code>${FEEDBACK_CONFIG.recipientEmail}</code> — poți da și <strong>GitHub Issue</strong> sau <strong>Descarcă PNG / JSON</strong> mai jos.`
                : `<strong>✓ Full diagnostic report copied to clipboard!</strong> Opening your Email app to <code>${FEEDBACK_CONFIG.recipientEmail}</code> — or use <strong>GitHub Issue</strong> / <strong>Download PNG &amp; JSON</strong> below.`);
            try { global.open(mailUrl, "_self"); } catch (e) {}
            return;
        }

        if (state.isSubmitting) return;
        state.isSubmitting = true;
        const btn = document.getElementById("fb-btn-direct");
        if (btn) btn.disabled = true;
        showStatusBanner("info", isRo ? "Se trimite raportul către echipa 3DGLAcademy..." : "Sending your contribution to 3DGLAcademy...");

        try {
            let ok = false;
            if (hasApiEndpoint) {
                const jp = report.jsonPayload;
                const payload = {
                    tab: jp.category,
                    chips: jp.tags,
                    message: jp.description,
                    rating: jp.rating,
                    contributor_name: jp.contributor.name,
                    contributor_role: jp.contributor.affiliation,
                    credit_consent: jp.contributor.requestCredit ? 1 : 0,
                    active_module: state.diagnostics ? state.diagnostics.module : null,
                    lang: state.diagnostics ? state.diagnostics.language : (isRo ? "ro" : "en"),
                    state_json: jp.diagnostics,
                    screenshot_data_url: state.attachDiagnostics ? (state.snapshotDataUrl || null) : null
                };
                const res = await fetch(FEEDBACK_CONFIG.apiEndpoint.trim(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify(payload)
                });
                const data = await res.json().catch(() => ({}));
                ok = !!(res.ok && data && data.ok);
            } else if (hasWeb3) {
                const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        access_key: FEEDBACK_CONFIG.web3formsAccessKey.trim(),
                        subject: report.subject,
                        from_name: report.jsonPayload.contributor.name || "3DGLAcademy User",
                        message: report.markdown
                    })
                });
                const data = await res.json();
                ok = !!(res.ok && data && data.success);
            } else if (hasFormspree) {
                const res = await fetch(FEEDBACK_CONFIG.formspreeEndpoint.trim(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json", "Accept": "application/json" },
                    body: JSON.stringify({
                        _subject: report.subject,
                        name: report.jsonPayload.contributor.name || "3DGLAcademy User",
                        affiliation: report.jsonPayload.contributor.affiliation || "",
                        message: report.markdown
                    })
                });
                ok = !!res.ok;
            }
            if (ok) {
                showStatusBanner("success", isRo
                    ? "<strong>🎉 Mulțumim!</strong> Raportul și parametrii modelului au fost trimiși direct către autorul 3DGLAcademy!"
                    : "<strong>🎉 Thank you!</strong> Your feedback and model diagnostics were sent directly to 3DGLAcademy!");
            } else {
                await copyTextToClipboard(report.markdown);
                showStatusBanner("warn", isRo
                    ? "Trimiterea directă nu a răspuns (posibil offline). Raportul a fost <strong>copiat în clipboard</strong> — folosește butonul <strong>Email</strong> sau <strong>Descarcă JSON</strong>."
                    : "Direct send could not connect (possibly offline). Your report was <strong>copied to clipboard</strong> — use <strong>Email</strong> or <strong>Download JSON</strong> below.");
            }
        } catch (err) {
            await copyTextToClipboard(report.markdown);
            showStatusBanner("warn", isRo
                ? "Eroare de rețea la trimiterea directă. Raportul a fost <strong>copiat în clipboard</strong> — poți folosi <strong>Email</strong> sau <strong>Descarcă JSON</strong>."
                : "Network error during direct send. Your report was <strong>copied to clipboard</strong> — you can use <strong>Email</strong> or <strong>Download JSON</strong>.");
        } finally {
            state.isSubmitting = false;
            if (btn) btn.disabled = false;
        }
    }

    async function handleOpenGitHubIssue() {
        const isRo = isRoLang();
        const report = buildStructuredReport();
        await copyTextToClipboard(report.markdown);
        const label = state.activeTab === "bug" ? "bug" : (state.activeTab === "feature" ? "enhancement" : "geology-data");
        const bodyForUrl = report.markdown.length > 3500
            ? report.markdown.slice(0, 3400) + "\n\n*(Full JSON copied to clipboard — paste here if truncated)*"
            : report.markdown;
        const url = `${FEEDBACK_CONFIG.githubRepoIssuesUrl}?title=${encodeURIComponent(report.subject)}&labels=${encodeURIComponent(label)}&body=${encodeURIComponent(bodyForUrl)}`;
        global.open(url, "_blank", "noopener,noreferrer");
        showStatusBanner("info", isRo
            ? "✓ S-a deschis formularul <strong>GitHub Issue</strong> pre-completat (și raportul a fost copiat în clipboard; poți atașa și PNG-ul descărcat!)."
            : "✓ Opened pre-filled <strong>GitHub Issue</strong> in a new tab (full report also copied to clipboard — drag-drop the downloaded PNG if desired!).");
    }

    async function handleOpenEmail() {
        const isRo = isRoLang();
        const report = buildStructuredReport();
        await copyTextToClipboard(report.markdown);
        const mailBody = report.markdown.slice(0, 1800) + (report.markdown.length > 1800 ? "\n\n[Full report copied to clipboard — press Ctrl+V]" : "");
        const url = `mailto:${encodeURIComponent(FEEDBACK_CONFIG.recipientEmail)}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(mailBody)}`;
        showStatusBanner("info", isRo
            ? `✓ Se deschide Email către <code>${FEEDBACK_CONFIG.recipientEmail}</code> (raportul complet a fost copiat în clipboard).`
            : `✓ Opening Email to <code>${FEEDBACK_CONFIG.recipientEmail}</code> (full report also copied to clipboard).`);
        try { global.open(url, "_self"); } catch (e) {}
    }

    async function handleCopyReport() {
        const isRo = isRoLang();
        const report = buildStructuredReport();
        const ok = await copyTextToClipboard(report.markdown);
        showStatusBanner(ok ? "success" : "warn", ok
            ? (isRo ? "✓ Raportul complet (Markdown + JSON) a fost copiat în clipboard!" : "✓ Full report (Markdown + JSON) copied to clipboard!")
            : (isRo ? "Nu am putut accesa clipboard-ul automat." : "Could not access clipboard automatically."));
    }

    function handleDownloadJson() {
        const isRo = isRoLang();
        const report = buildStructuredReport();
        const blob = new Blob([JSON.stringify(report.jsonPayload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        triggerSingleDownload(url, `3DGLAcademy_${state.activeTab}_${stamp}.json`);
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        showStatusBanner("success", isRo
            ? "✓ Fișierul diagnostic <strong>.JSON</strong> a fost descărcat!"
            : "✓ Diagnostic <strong>.JSON</strong> file downloaded!");
    }

    function handleDownloadPng() {
        const isRo = isRoLang();
        if (!state.snapshotDataUrl) {
            showStatusBanner("warn", isRo
                ? "Nu există o captură canvas activă (deschide Simulatorul 3D sau Forward 2D pentru captură automată)."
                : "No active 3D/2D canvas snapshot captured (open the 3D Lab or Forward 2D for auto-snapshot).");
            return;
        }
        const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        triggerSingleDownload(state.snapshotDataUrl, `3DGLAcademy_snapshot_${stamp}.png`);
        showStatusBanner("success", isRo
            ? "✓ Captura de ecran <strong>.PNG</strong> a modelului curent a fost descărcată!"
            : "✓ Live model snapshot <strong>.PNG</strong> downloaded!");
    }

    function renderModal() {
        const card = document.getElementById("feedback-studio-card");
        if (!card) return;
        const isRo = isRoLang();
        const tab = getTabDef(state.activeTab);
        const prevNote = (document.getElementById("fb-note-input") || {}).value;
        const saved = getSavedContributor();
        const prevName = (document.getElementById("fb-contrib-name") || {}).value;
        const prevAffil = (document.getElementById("fb-contrib-affil") || {}).value;
        const prevCreditEl = document.getElementById("fb-contrib-credit");

        const noteVal = prevNote !== undefined ? prevNote : "";
        const nameVal = prevName !== undefined ? prevName : saved.name;
        const affilVal = prevAffil !== undefined ? prevAffil : saved.affiliation;
        const creditVal = prevCreditEl ? prevCreditEl.checked : saved.credit;

        const hasDirectEndpoint = !!(
            (FEEDBACK_CONFIG.apiEndpoint && FEEDBACK_CONFIG.apiEndpoint.trim()) ||
            FEEDBACK_CONFIG.web3formsAccessKey.trim() ||
            FEEDBACK_CONFIG.formspreeEndpoint.trim()
        );

        const tabsHtml = TABS.map(t => {
            const active = t.id === state.activeTab;
            const activeColors = {
                rose: "bg-rose-600 text-white border-rose-400 shadow",
                amber: "bg-amber-500 text-slate-950 border-amber-300 shadow",
                emerald: "bg-emerald-600 text-white border-emerald-400 shadow"
            };
            return `<button type="button" data-fb-tab="${t.id}" class="flex-1 px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-all flex items-center justify-center space-x-1.5 ${active ? activeColors[t.accent] : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"}">
                <i class="fa-solid ${t.icon} text-[11px]"></i>
                <span>${isRo ? t.labelRo : t.labelEn}</span>
            </button>`;
        }).join("");

        const chipsHtml = tab.chips.map(ch => {
            const on = state.selectedChips.has(ch.id);
            return `<button type="button" data-fb-chip="${ch.id}" class="px-2.5 py-1.5 rounded-lg text-[10.5px] font-semibold border transition-all flex items-center space-x-1.5 ${on
                ? "bg-fuchsia-600/30 text-fuchsia-100 border-fuchsia-400 shadow-sm"
                : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"}">
                <i class="fa-solid ${on ? "fa-check-circle text-fuchsia-300" : "fa-plus text-slate-500"} text-[9.5px]"></i>
                <span>${isRo ? ch.ro : ch.en}</span>
            </button>`;
        }).join("");

        const starsHtml = [1, 2, 3, 4, 5].map(n => {
            const active = n <= state.rating;
            return `<button type="button" data-fb-star="${n}" class="w-7 h-7 rounded-lg border transition-all flex items-center justify-center ${active
                ? "bg-amber-500/25 border-amber-400 text-amber-300 scale-105"
                : "bg-slate-950 border-slate-800 text-slate-500 hover:text-amber-300 hover:border-amber-500/40"}" title="${n}/5">
                <i class="${active ? "fa-solid" : "fa-regular"} fa-star text-xs"></i>
            </button>`;
        }).join("");

        const modLabel = state.diagnostics ? state.diagnostics.module : "3DGLAcademy";
        const jsonPreviewStr = state.diagnostics ? JSON.stringify(state.diagnostics, null, 2) : "{}";

        card.innerHTML = `
            <!-- Header -->
            <div class="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 flex-shrink-0">
                <div class="flex items-center space-x-2.5 min-w-0">
                    <div class="bg-fuchsia-600/25 text-fuchsia-300 border border-fuchsia-500/45 p-2 rounded-xl flex-shrink-0">
                        <i class="fa-solid fa-bullhorn text-sm"></i>
                    </div>
                    <div class="min-w-0">
                        <h3 id="fb-modal-title" class="font-extrabold text-white text-sm sm:text-base truncate">
                            ${isRo ? "Feedback, Raport Bug &amp; Contribuții Geologice" : "Feedback, Bug Snap &amp; Geological Contributions"}
                        </h3>
                        <p class="text-[10.5px] text-slate-400 truncate">
                            ${isRo ? "Ajută la perfecționarea 3DGLAcademy — parametrii modelului curent se captează automat!" : "Help improve 3DGLAcademy — your live model state & snapshot are auto-captured!"}
                        </p>
                    </div>
                </div>
                <div class="flex items-center space-x-2 flex-shrink-0">
                    <div class="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[10px] font-bold">
                        <button type="button" onclick="setLanguage('ro')" id="fb-lang-btn-ro" class="js-lang-btn-ro px-2 py-1 rounded ${isRo ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"} transition-all">RO</button>
                        <button type="button" onclick="setLanguage('en')" id="fb-lang-btn-en" class="js-lang-btn-en px-2 py-1 rounded ${!isRo ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"} transition-all">EN</button>
                    </div>
                    <button type="button" id="fb-btn-close" class="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors" title="${isRo ? "Închide" : "Close"}">
                        <i class="fa-solid fa-xmark text-base"></i>
                    </button>
                </div>
            </div>

            <!-- Body -->
            <div class="p-4 overflow-y-auto space-y-3.5 text-xs flex-1">
                <!-- 3 Interactive Mode Tabs -->
                <div class="flex gap-1.5">${tabsHtml}</div>

                <!-- Quick 1-Click Chips -->
                <div class="space-y-1.5">
                    <div class="text-[10.5px] text-slate-300 font-semibold">${isRo ? tab.promptRo : tab.promptEn}</div>
                    <div class="flex flex-wrap gap-1.5">${chipsHtml}</div>
                </div>

                <!-- Short Note -->
                <div>
                    <textarea id="fb-note-input" rows="3" class="w-full bg-slate-950 border border-slate-700 focus:border-fuchsia-400 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none resize-y" placeholder="${escapeHtml(isRo ? tab.placeholderRo : tab.placeholderEn)}">${escapeHtml(noteVal)}</textarea>
                </div>

                <!-- Live Auto-Captured Snapshot + Reproducible JSON State -->
                <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                        <label class="flex items-center space-x-2 cursor-pointer select-none">
                            <input type="checkbox" id="fb-attach-diag" ${state.attachDiagnostics ? "checked" : ""} class="w-3.5 h-3.5 accent-fuchsia-500 rounded cursor-pointer">
                            <span class="text-[11px] font-bold text-slate-200">
                                ${isRo ? "Atașează automat captura &amp; parametrii modelului" : "Auto-attach live model snapshot &amp; JSON parameters"}
                            </span>
                            <span class="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/35">${escapeHtml(modLabel)}</span>
                        </label>
                        <div class="flex items-center space-x-1.5">
                            <button type="button" id="fb-btn-toggle-json" class="text-[10px] text-cyan-300 hover:text-cyan-200 font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-700">
                                <i class="fa-solid fa-code mr-1 text-[9px]"></i>${state.showJsonPreview ? (isRo ? "Ascunde JSON" : "Hide JSON") : (isRo ? "Vezi JSON" : "Inspect JSON")}
                            </button>
                            <button type="button" id="fb-btn-retake" class="text-[10px] text-amber-300 hover:text-amber-200 font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-700" title="${isRo ? "Re-captează modelul curent" : "Recapture current canvas & state"}">
                                <i class="fa-solid fa-camera-rotate mr-1 text-[9px]"></i>${isRo ? "Re-captează" : "Recapture"}
                            </button>
                        </div>
                    </div>

                    ${state.snapshotDataUrl ? `
                    <div class="flex items-center gap-3 pt-1">
                        <img src="${state.snapshotDataUrl}" alt="Live model snapshot" class="w-32 h-20 object-cover rounded-lg border border-fuchsia-500/40 bg-slate-900 flex-shrink-0 shadow-md">
                        <div class="text-[10.5px] text-slate-400 leading-snug space-y-1">
                            <div class="text-emerald-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>${isRo ? "Captură live gata de trimis!" : "Live canvas snapshot captured!"}</div>
                            <div>${isRo ? "Nu trebuie să explici setările — toți parametrii faliilor, cutelor și eroziunii sunt incluși automat în JSON pentru reproducere instantanee." : "No need to explain slider values — all fault, fold, erosion & strata settings are bundled in JSON for instant reproduction."}</div>
                        </div>
                    </div>` : `
                    <div class="text-[10.5px] text-slate-400">
                        <i class="fa-solid fa-microchip text-indigo-400 mr-1"></i>
                        ${isRo ? "Starea activă a modulului (limbă, selecție, versiune) este atașată automat." : "Active module context (language, selected unit, app version) is auto-attached."}
                    </div>`}

                    <pre id="fb-json-preview" class="${state.showJsonPreview ? "" : "hidden"} max-h-40 overflow-auto bg-slate-900 border border-slate-800 rounded-lg p-2 text-[10px] font-mono text-emerald-300/90 leading-relaxed">${escapeHtml(jsonPreviewStr)}</pre>
                </div>

                <!-- Optional Realism Pulse + Community Contributor Credit -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-2.5 space-y-1.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
                            <i class="fa-solid fa-star-half-stroke mr-1"></i>${isRo ? "Evaluare rapidă (opțional)" : "Quick Experience Pulse (optional)"}
                        </div>
                        <div class="flex items-center space-x-1.5">${starsHtml}</div>
                        <div class="text-[9.5px] text-slate-500">${isRo ? "Ne ajută la evaluarea didactică și științifică a aplicației." : "Helps quantify teaching & realism feedback for publication."}</div>
                    </div>

                    <div class="bg-slate-950/70 border border-slate-800 rounded-xl p-2.5 space-y-1.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-300/90">
                            <i class="fa-solid fa-award mr-1"></i>${isRo ? "Recunoaștere Contribuitor (opțional)" : "Contributor Credit (optional)"}
                        </div>
                        <div class="grid grid-cols-2 gap-1.5">
                            <input type="text" id="fb-contrib-name" value="${escapeHtml(nameVal)}" placeholder="${isRo ? "Nume / Titlu" : "Name / Title"}" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[10.5px] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400">
                            <input type="text" id="fb-contrib-affil" value="${escapeHtml(affilVal)}" placeholder="${isRo ? "Universitate / Rol" : "University / Role"}" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[10.5px] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400">
                        </div>
                        <label class="flex items-center space-x-1.5 cursor-pointer select-none text-[10px] text-slate-300">
                            <input type="checkbox" id="fb-contrib-credit" ${creditVal ? "checked" : ""} class="w-3 h-3 accent-emerald-500 rounded cursor-pointer">
                            <span>${isRo ? "Creditează-mi numele la Contribuitori 3DGLAcademy" : "Credit my name in 3DGLAcademy Contributors"}</span>
                        </label>
                    </div>
                </div>

                <!-- Status feedback banner -->
                <div id="fb-status-banner" class="hidden"></div>
            </div>

            <!-- Hybrid Delivery Footer -->
            <div class="px-4 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 flex-shrink-0">
                <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" id="fb-btn-github" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-semibold flex items-center space-x-1.5 transition-all" title="${isRo ? "Deschide un GitHub Issue pre-completat" : "Open a pre-filled GitHub Issue"}">
                        <i class="fa-brands fa-github text-xs"></i>
                        <span>GitHub Issue</span>
                    </button>
                    <button type="button" id="fb-btn-email" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-200 border border-slate-700 text-[11px] font-semibold flex items-center space-x-1.5 transition-all" title="${isRo ? "Deschide email pre-completat către autor" : "Open pre-filled email to the author"}">
                        <i class="fa-solid fa-envelope text-[11px]"></i>
                        <span>Email</span>
                    </button>
                    <button type="button" id="fb-btn-copy" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-semibold flex items-center space-x-1.5 transition-all" title="${isRo ? "Copiază raportul complet în clipboard" : "Copy full report to clipboard"}">
                        <i class="fa-regular fa-copy text-[11px]"></i>
                        <span>${isRo ? "Copiază" : "Copy"}</span>
                    </button>
                    <button type="button" id="fb-btn-dl-json" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-[11px] font-semibold flex items-center space-x-1 transition-all" title="${isRo ? "Descarcă fișierul diagnostic JSON" : "Download diagnostic JSON"}">
                        <i class="fa-solid fa-file-code text-[11px]"></i>
                        <span>.JSON</span>
                    </button>
                    ${state.snapshotDataUrl ? `
                    <button type="button" id="fb-btn-dl-png" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-[11px] font-semibold flex items-center space-x-1 transition-all" title="${isRo ? "Descarcă captura de ecran PNG a modelului" : "Download live canvas snapshot PNG"}">
                        <i class="fa-solid fa-image text-[11px]"></i>
                        <span>.PNG</span>
                    </button>` : ""}
                </div>

                <button type="button" id="fb-btn-direct" class="px-4 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-lg flex items-center space-x-1.5 transition-all">
                    <i class="fa-solid fa-paper-plane text-[11px]"></i>
                    <span>${hasDirectEndpoint ? (isRo ? "Trimite Direct" : "Send Directly") : (isRo ? "Trimite Raport" : "Send Report")}</span>
                </button>
            </div>
        `;

        // Bind events cleanly
        const closeBtn = document.getElementById("fb-btn-close");
        if (closeBtn) closeBtn.onclick = closeModal;

        card.querySelectorAll("[data-fb-tab]").forEach(btn => {
            btn.onclick = () => {
                state.activeTab = btn.getAttribute("data-fb-tab");
                state.selectedChips.clear();
                renderModal();
            };
        });
        card.querySelectorAll("[data-fb-chip]").forEach(btn => {
            btn.onclick = () => {
                const cid = btn.getAttribute("data-fb-chip");
                if (state.selectedChips.has(cid)) state.selectedChips.delete(cid);
                else state.selectedChips.add(cid);
                renderModal();
            };
        });
        card.querySelectorAll("[data-fb-star]").forEach(btn => {
            btn.onclick = () => {
                const n = parseInt(btn.getAttribute("data-fb-star"), 10) || 0;
                state.rating = (state.rating === n) ? 0 : n;
                renderModal();
            };
        });
        const attachChk = document.getElementById("fb-attach-diag");
        if (attachChk) attachChk.onchange = () => { state.attachDiagnostics = !!attachChk.checked; };
        const toggleJsonBtn = document.getElementById("fb-btn-toggle-json");
        if (toggleJsonBtn) toggleJsonBtn.onclick = () => { state.showJsonPreview = !state.showJsonPreview; renderModal(); };
        const retakeBtn = document.getElementById("fb-btn-retake");
        if (retakeBtn) retakeBtn.onclick = () => {
            const cap = captureLiveDiagnostics();
            state.diagnostics = cap.diagnostics;
            state.snapshotDataUrl = cap.snapshotDataUrl;
            renderModal();
        };

        const directBtn = document.getElementById("fb-btn-direct");
        if (directBtn) directBtn.onclick = handleDirectSubmit;
        const ghBtn = document.getElementById("fb-btn-github");
        if (ghBtn) ghBtn.onclick = handleOpenGitHubIssue;
        const mailBtn = document.getElementById("fb-btn-email");
        if (mailBtn) mailBtn.onclick = handleOpenEmail;
        const copyBtn = document.getElementById("fb-btn-copy");
        if (copyBtn) copyBtn.onclick = handleCopyReport;
        const jsonBtn = document.getElementById("fb-btn-dl-json");
        if (jsonBtn) jsonBtn.onclick = handleDownloadJson;
        const pngBtn = document.getElementById("fb-btn-dl-png");
        if (pngBtn) pngBtn.onclick = handleDownloadPng;
    }

    function openModal(initialTab) {
        const modal = ensureModalDom();
        if (initialTab && TABS.some(t => t.id === initialTab)) {
            state.activeTab = initialTab;
        }
        const cap = captureLiveDiagnostics();
        state.diagnostics = cap.diagnostics;
        state.snapshotDataUrl = cap.snapshotDataUrl;
        state.showJsonPreview = false;
        renderModal();
        modal.classList.remove("hidden");
    }

    function closeModal() {
        const modal = document.getElementById("feedback-studio-modal");
        if (modal) modal.classList.add("hidden");
    }

    function syncLanguage() {
        const isRo = isRoLang();
        document.querySelectorAll(".js-feedback-open-btn").forEach(btn => {
            const lbl = btn.querySelector(".js-fb-lbl");
            if (lbl) lbl.textContent = isRo ? "Feedback / Bug" : "Feedback / Bug";
            btn.title = isRo
                ? "Raportează un bug (cu captură automată a modelului), sugerează funcții sau contribuie cunoștințe geologice"
                : "Report a bug (auto-captures live model snapshot & parameters), suggest features, or contribute geological knowledge";
        });
        const modal = document.getElementById("feedback-studio-modal");
        if (modal && !modal.classList.contains("hidden")) {
            renderModal();
        }
    }

    global.FeedbackStudioAPI = {
        CONFIG: FEEDBACK_CONFIG,
        open: openModal,
        close: closeModal,
        syncLanguage,
        captureLiveDiagnostics
    };
    global.openFeedbackStudio = openModal;
})(typeof window !== "undefined" ? window : globalThis);
