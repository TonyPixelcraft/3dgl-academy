/* ============================================================================
 * SEMNE CONVENȚIONALE GEOLOGICE — CATALOG COMPLET & EXTINS (RO / EN)
 * Standarde acoperite:
 *   • SR 3414 (1994, ed. 3 — IGG/IGR; înlocuiește STAS 3414-69 & STAS 3948-69)
 *   • Practica cartografică IGR (Hărți Geologice 1:50.000 & 1:200.000)
 *   • Standarde Internaționale: FGDC-STD-013-2006 (USGS) & ISO 710 (Părțile 1–7)
 * Include:
 *   1. 160+ simboluri vectoriale SVG (RO/SR 3414, variante IGR, Internațional)
 *   2. Motor unificat de hașuri petrografice Canvas (30 roci) pentru 3D Lab & Forward 2D
 *   3. Export Legendă Personalizată (PNG HD & Print/PDF A4) pe baza selecției cu bife
 * ============================================================================ */
(function (global) {
    'use strict';

    // Helper: învelește conținutul SVG într-un viewport standard curat (120×56)
    function S(inner, bg) {
        const bgRect = bg ? `<rect x="1" y="1" width="118" height="54" rx="3" fill="${bg}" stroke="#0f172a" stroke-width="1.3"/>` : '';
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 56" width="120" height="56">${bgRect}${inner}</svg>`;
    }

    // Helper: casetă litologică (chenar standard 112×48 centrat în 120×56) cu clipPath unic
    let _clipSeq = 0;
    function BOX(inner, bg) {
        const cid = 'gs_c_' + (++_clipSeq);
        const fillBg = bg || '#ffffff';
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 56" width="120" height="56">`
            + `<defs><clipPath id="${cid}"><rect x="4" y="4" width="112" height="48"/></clipPath></defs>`
            + `<rect x="4" y="4" width="112" height="48" fill="${fillBg}"/>`
            + `<g clip-path="url(#${cid})" stroke="#0f172a" fill="#0f172a">${inner}</g>`
            + `<rect x="4" y="4" width="112" height="48" fill="none" stroke="#0f172a" stroke-width="1.8"/>`
            + `</svg>`;
    }

    // Helper: text centrat într-o casetă de indice
    function BADGE(mainTxt, subTxt, bg, border, txtColor) {
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 56" width="120" height="56">`
            + `<rect x="8" y="6" width="104" height="44" rx="6" fill="${bg || '#f8fafc'}" stroke="${border || '#0f172a'}" stroke-width="1.8"/>`
            + `<text x="60" y="${subTxt ? 31 : 35}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${mainTxt.length > 4 ? 17 : 22}" font-weight="700" fill="${txtColor || '#0f172a'}">${mainTxt}</text>`
            + (subTxt ? `<text x="60" y="45" text-anchor="middle" font-family="'Segoe UI', Arial, sans-serif" font-size="9.5" font-weight="600" fill="#475569">${subTxt}</text>` : '')
            + `</svg>`;
    }

    // Helper: repetare elemente într-o grilă pentru pattern-uri litologice SVG curate
    function gridPts(cols, rows, fn) {
        let out = '';
        const dx = 112 / cols, dy = 48 / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = 4 + (c + 0.5) * dx;
                const y = 4 + (r + 0.5) * dy;
                out += fn(x, y, c, r, dx, dy);
            }
        }
        return out;
    }

    // =========================================================================
    // 1. CATEGORIILE CATALOGULUI (10 categorii tematice complete & extinse)
    // =========================================================================
    const CATEGORIES = [
        { id: 'ALL',         ro: 'Toate categoriile',                  en: 'All Categories',                     icon: 'fa-layer-group',   color: 'amber' },
        { id: 'faults',      ro: '1. Falii, Șariaje & Fracturi',       en: '1. Faults, Thrusts & Fractures',     icon: 'fa-bolt',          color: 'rose' },
        { id: 'folds',       ro: '2. Cute & Structuri Plicative',      en: '2. Folds & Fold Structures',         icon: 'fa-wave-square',   color: 'orange' },
        { id: 'bedding',     ro: '3. Poziția Stratelor, Limite & Micro', en: '3. Bedding, Contacts & Microstruct.', icon: 'fa-compass',       color: 'cyan' },
        { id: 'sedimentary', ro: '4. Roci Sedimentare & Cimenturi',    en: '4. Sedimentary Rocks & Cements',     icon: 'fa-bars-staggered',color: 'yellow' },
        { id: 'igneous',     ro: '5. Roci Magmatice, Indici & Corpuri',en: '5. Igneous Rocks, Indices & Bodies', icon: 'fa-volcano',       color: 'red' },
        { id: 'metamorphic', ro: '6. Roci Metamorfice',                en: '6. Metamorphic Rocks',               icon: 'fa-gem',           color: 'purple' },
        { id: 'geomorph',    ro: '7. Geomorfologie, Hidro & Topo',     en: '7. Geomorphology, Hydro & Topo',     icon: 'fa-mountain',      color: 'emerald' },
        { id: 'paleo',       ro: '8. Paleontologie & Fosile',          en: '8. Paleontology & Fossils',          icon: 'fa-bone',          color: 'teal' },
        { id: 'technical',   ro: '9. Foraje, Sonde, Minerit & Geoteh.',en: '9. Boreholes, Wells, Mining & Geotech', icon: 'fa-oil-well',   color: 'sky' },
        { id: 'indices',     ro: '10. Indici Vârstă & Minerale',       en: '10. Age & Mineral Indices',          icon: 'fa-font',          color: 'indigo' }
    ];

    // =========================================================================
    // 2. BAZA DE DATE EXTINSĂ A SEMNELOR CONVENȚIONALE (~155 simboluri SVG)
    // =========================================================================
    const SYMBOLS = [
        // ---------------------------------------------------------------------
        // CAT 1: FALII, ȘARIAJE & FRACTURI (SR 3414 T.16 + IGR + FGDC / ISO)
        // ---------------------------------------------------------------------
        {
            id: 'fault_generic', cat: 'faults', differs: false,
            nameRo: 'Falie (nediferențiată / sigură)', nameEn: 'Fault (undifferentiated / certain)',
            code: 'SR 3414 T.16-26 | FGDC 02.01',
            descRo: 'Linie continuă îngroșată (negru sau roșu pe hărți structurale) marcând urma certă la suprafață a unui plan de falie.',
            descEn: 'Heavy solid line (black or red on structural maps) marking the accurately located surface trace of a fault.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#b91c1c" stroke-width="3.2" stroke-linecap="round"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>`),
            tags: 'falie fault ruptura fractura linie continua'
        },
        {
            id: 'fault_inferred', cat: 'faults', differs: false,
            nameRo: 'Falie presupusă / acoperită', nameEn: 'Inferred / Concealed Fault',
            code: 'SR 3414 / IGR | FGDC 02.01.03',
            descRo: 'Linie întreruptă (liniuțe dese = aproximativă/presupusă; punctată = acoperită de formațiuni mai noi). Exact stilul clasic din legendele IGR.',
            descEn: 'Dashed line (approximately located/inferred) or dotted line (concealed beneath younger cover).',
            svgRo: S(`<line x1="10" y1="20" x2="110" y2="20" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="10,6"/><line x1="10" y1="38" x2="110" y2="38" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="2,6" stroke-linecap="round"/>`),
            svgIntl: S(`<line x1="10" y1="20" x2="110" y2="20" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="10,6"/><line x1="10" y1="38" x2="110" y2="38" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="2,6" stroke-linecap="round"/>`),
            tags: 'falie presupusa acoperita inferred concealed dashed'
        },
        {
            id: 'fault_normal', cat: 'faults', differs: true,
            nameRo: 'Falie normală (gravitațională)', nameEn: 'Normal Fault',
            code: 'SR 3414 T.16-28 | FGDC 02.02.01',
            igrNoteRo: 'IGR folosește frecvent semnele +/- sau liniuțe scurte pe compartimentul coborât.',
            igrNoteEn: 'IGR commonly uses +/- signs or short ticks on the downthrown block.',
            diffNoteRo: 'SR 3414 / IGR marchează compartimentul ridicat cu "+" și coborât cu "-" (sau liniuțe). FGDC/USGS folosește simbolul "bilă și bară" (ball-and-bar) pe compartimentul coborât (acoperiș).',
            diffNoteEn: 'SR 3414 / IGR uses "+" (up) and "-" (down) or short ticks. FGDC/USGS uses ball-and-bar on the downthrown hanging wall.',
            descRo: 'Falie extensională în care compartimentul acoperiș (hanging wall) coboară față de culcuș (footwall).',
            descEn: 'Extensional fault where the hanging wall moves downward relative to the footwall.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#b91c1c" stroke-width="3"/><text x="36" y="21" font-family="Arial" font-size="14" font-weight="bold" fill="#b91c1c" text-anchor="middle">+</text><text x="84" y="21" font-family="Arial" font-size="14" font-weight="bold" fill="#b91c1c" text-anchor="middle">+</text><text x="36" y="45" font-family="Arial" font-size="16" font-weight="bold" fill="#b91c1c" text-anchor="middle">−</text><text x="84" y="45" font-family="Arial" font-size="16" font-weight="bold" fill="#b91c1c" text-anchor="middle">−</text>`),
            svgIntl: S(`<line x1="10" y1="26" x2="110" y2="26" stroke="#0f172a" stroke-width="2.8"/><line x1="36" y1="26" x2="36" y2="36" stroke="#0f172a" stroke-width="2"/><circle cx="36" cy="39" r="4" fill="#0f172a"/><line x1="84" y1="26" x2="84" y2="36" stroke="#0f172a" stroke-width="2"/><circle cx="84" cy="39" r="4" fill="#0f172a"/>`),
            tags: 'falie normala extensionala ball and bar plus minus'
        },
        {
            id: 'fault_vertical', cat: 'faults', differs: true,
            nameRo: 'Falie verticală / subverticală', nameEn: 'Vertical / Subvertical Fault',
            code: 'SR 3414 T.16-28 | FGDC 02.02.07',
            diffNoteRo: 'SR 3414: semne + / − pe laturi + bară verticală; FGDC: literele U (Up) și D (Down) pe cele două compartimente.',
            diffNoteEn: 'SR 3414: + / − signs; FGDC: U (Upthrown) and D (Downthrown) letters.',
            descRo: 'Falie cu înclinare de ~90° și deplasare predominant verticală între compartimente.',
            descEn: 'Steep (~90°) fault with predominantly vertical throw between blocks.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.8"/><line x1="60" y1="18" x2="60" y2="38" stroke="#0f172a" stroke-width="2.2"/><text x="32" y="21" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">+</text><text x="88" y="44" font-family="Arial" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">−</text>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.8"/><text x="60" y="20" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">U</text><text x="60" y="45" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">D</text>`),
            tags: 'falie verticala subverticala U D up down'
        },
        {
            id: 'fault_reverse', cat: 'faults', differs: true,
            nameRo: 'Falie inversă', nameEn: 'Reverse Fault',
            code: 'SR 3414 T.16-30 | FGDC 02.08.01',
            igrNoteRo: 'IGR 1:50.000 folosește dinți triunghiulari goi sau rari (sau dinți rectangulari rari) orientați spre compartimentul ridicat.',
            igrNoteEn: 'IGR 1:50,000 uses open/sparse triangles or rectangular teeth on the hanging wall.',
            diffNoteRo: 'SR 3414 utilizează dinți rectangulari rari ("pieptene") pe blocul încălecat; FGDC/USGS folosește triunghiuri (sau dreptunghiuri pline R/reverse) pe blocul superior.',
            diffNoteEn: 'SR 3414 uses sparse perpendicular rectangular ticks on the upthrown side; FGDC/USGS uses triangles or solid rectangles on the upper plate.',
            descRo: 'Falie compresională (înclinare >45°) în care compartimentul acoperiș urcă peste culcuș.',
            descEn: 'Compressional fault (dip >45°) where the hanging wall rides up over the footwall.',
            svgRo: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#b91c1c" stroke-width="2.8"/><line x1="26" y1="34" x2="26" y2="22" stroke="#b91c1c" stroke-width="2.4"/><line x1="60" y1="34" x2="60" y2="22" stroke="#b91c1c" stroke-width="2.4"/><line x1="94" y1="34" x2="94" y2="22" stroke="#b91c1c" stroke-width="2.4"/>`),
            svgIgr: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#b91c1c" stroke-width="2.6"/><polygon points="24,34 30,22 36,34" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/><polygon points="54,34 60,22 66,34" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/><polygon points="84,34 90,22 96,34" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>`),
            svgIntl: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#0f172a" stroke-width="2.6"/><rect x="24" y="25" width="10" height="9" fill="#0f172a"/><rect x="55" y="25" width="10" height="9" fill="#0f172a"/><rect x="86" y="25" width="10" height="9" fill="#0f172a"/>`),
            tags: 'falie inversa reverse compresiune dinti'
        },
        {
            id: 'fault_thrust_nappe', cat: 'faults', differs: true,
            nameRo: 'Pânză de șariaj / Încălecare majoră', nameEn: 'Thrust Fault / Overthrust Nappe',
            code: 'SR 3414 T.16-32 | IGR | FGDC 02.08',
            igrNoteRo: 'Pe hărțile IGR 1:50.000 (Carpați), pânzele de șariaj se desenează cu triunghiuri negre/roșii pline orientate spre unitatea șariată.',
            igrNoteEn: 'On IGR 1:50,000 Carpathian maps, nappes are drawn with filled triangles pointing into the overriding sheet.',
            diffNoteRo: 'SR 3414 (Tabel 16-32) desenează dinți rectangulari foarte deși ("pieptene"); IGR și Internațional (FGDC / ISO 710-7) folosesc triunghiuri pline (sawteeth) pe compartimentul șariat.',
            diffNoteEn: 'SR 3414 draws dense rectangular comb teeth; IGR and International FGDC/ISO 710-7 use filled black sawtooth triangles on the upper plate.',
            descRo: 'Falie inversă cu înclinare redusă (<30–45°) și deplasare orizontală mare (kilometrică), definind limita unei pânze de șariaj.',
            descEn: 'Low-angle compressional fault (<30–45°) with large horizontal transport defining a thrust sheet or nappe.',
            svgRo: S(`<line x1="10" y1="36" x2="110" y2="36" stroke="#b91c1c" stroke-width="2.8"/>${[18,28,38,48,58,68,78,88,98].map(x=>`<line x1="${x}" y1="36" x2="${x}" y2="23" stroke="#b91c1c" stroke-width="2.2"/>`).join('')}`),
            svgIgr: S(`<line x1="10" y1="36" x2="110" y2="36" stroke="#b91c1c" stroke-width="2.6"/><polygon points="20,36 28,22 36,36" fill="#b91c1c"/><polygon points="52,36 60,22 68,36" fill="#b91c1c"/><polygon points="84,36 92,22 100,36" fill="#b91c1c"/>`),
            svgIntl: S(`<line x1="10" y1="36" x2="110" y2="36" stroke="#0f172a" stroke-width="2.6"/><polygon points="20,36 28,22 36,36" fill="#0f172a"/><polygon points="52,36 60,22 68,36" fill="#0f172a"/><polygon points="84,36 92,22 100,36" fill="#0f172a"/>`),
            tags: 'sariaj panza thrust overthrust nappe incalecare dinti triunghiuri'
        },
        {
            id: 'fault_digitation', cat: 'faults', differs: true,
            nameRo: 'Digitație / Solz / Duplicatură', nameEn: 'Imbricate Thrust / Digitation',
            code: 'SR 3414 T.16-31 | IGR',
            diffNoteRo: 'SR 3414 diferențiază ierarhic prin densitatea dinților (falie inversă < digitație < pânză de șariaj); FGDC folosește același simbol de thrust, eventual cu triunghiuri mai mici.',
            diffNoteEn: 'SR 3414 distinguishes hierarchy by tooth density (reverse < imbricate < nappe); FGDC uses smaller thrust teeth.',
            descRo: 'Încălecare secundară sau solz tectonic în interiorul unei pânze de șariaj (frecvent în flișul carpatic).',
            descEn: 'Secondary imbricate thrust slice or digitation inside a larger nappe complex.',
            svgRo: S(`<line x1="10" y1="35" x2="110" y2="35" stroke="#b91c1c" stroke-width="2.6"/>${[20,36,52,68,84,100].map(x=>`<line x1="${x}" y1="35" x2="${x}" y2="24" stroke="#b91c1c" stroke-width="2.2"/>`).join('')}`),
            svgIntl: S(`<line x1="10" y1="35" x2="110" y2="35" stroke="#0f172a" stroke-width="2.2"/><polygon points="22,35 27,26 32,35" fill="#0f172a"/><polygon points="55,35 60,26 65,35" fill="#0f172a"/><polygon points="88,35 93,26 98,35" fill="#0f172a"/>`),
            tags: 'digitatie solz duplicatura imbricate thrust'
        },
        {
            id: 'fault_klippe', cat: 'faults', differs: true,
            nameRo: 'Petec de acoperire (Klippe)', nameEn: 'Klippe (Tectonic Outlier)',
            code: 'SR 3414 T.16-33 | FGDC',
            diffNoteRo: 'Contur închis cu dinții/triunghiurile orientate spre INTERIOR (către petecul alohton rămas după eroziune).',
            diffNoteEn: 'Closed thrust contact with teeth/triangles pointing INWARD toward the erosional allochthonous remnant.',
            descRo: 'Rest izolat dintr-o pânză de șariaj (alohton) separat de corpul principal prin eroziune, înconjurat de autohton.',
            descEn: 'Isolated erosional remnant of an allochthonous thrust sheet surrounded by autochthonous rocks.',
            svgRo: S(`<ellipse cx="60" cy="28" rx="34" ry="18" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.2"/><line x1="60" y1="10" x2="60" y2="17" stroke="#b91c1c" stroke-width="2"/><line x1="60" y1="46" x2="60" y2="39" stroke="#b91c1c" stroke-width="2"/><line x1="26" y1="28" x2="34" y2="28" stroke="#b91c1c" stroke-width="2"/><line x1="94" y1="28" x2="86" y2="28" stroke="#b91c1c" stroke-width="2"/><line x1="36" y1="15" x2="41" y2="20" stroke="#b91c1c" stroke-width="2"/><line x1="84" y1="15" x2="79" y2="20" stroke="#b91c1c" stroke-width="2"/><line x1="36" y1="41" x2="41" y2="36" stroke="#b91c1c" stroke-width="2"/><line x1="84" y1="41" x2="79" y2="36" stroke="#b91c1c" stroke-width="2"/>`),
            svgIntl: S(`<ellipse cx="60" cy="28" rx="34" ry="18" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/><polygon points="56,10 64,10 60,18" fill="#0f172a"/><polygon points="56,46 64,46 60,38" fill="#0f172a"/><polygon points="26,24 26,32 34,28" fill="#0f172a"/><polygon points="94,24 94,32 86,28" fill="#0f172a"/>`),
            tags: 'petec acoperire klippe alohton outlier'
        },
        {
            id: 'fault_window', cat: 'faults', differs: true,
            nameRo: 'Fereastră tectonică', nameEn: 'Tectonic Window (Fenster)',
            code: 'SR 3414 T.16-34 | FGDC',
            diffNoteRo: 'Contur închis cu dinții/triunghiurile orientate spre EXTERIOR (către pânza șariată care înconjoară fereastra).',
            diffNoteEn: 'Closed thrust contact with teeth/triangles pointing OUTWARD toward the surrounding overriding sheet.',
            descRo: 'Zonă în care eroziunea a străpuns pânza de șariaj, scoțând la zi unitatea inferioară (autohtonul).',
            descEn: 'Erosional opening through a thrust sheet exposing the underlying autochthonous rocks.',
            svgRo: S(`<ellipse cx="60" cy="28" rx="28" ry="14" fill="#e0f2fe" stroke="#b91c1c" stroke-width="2.2"/><line x1="60" y1="14" x2="60" y2="6" stroke="#b91c1c" stroke-width="2"/><line x1="60" y1="42" x2="60" y2="50" stroke="#b91c1c" stroke-width="2"/><line x1="32" y1="28" x2="23" y2="28" stroke="#b91c1c" stroke-width="2"/><line x1="88" y1="28" x2="97" y2="28" stroke="#b91c1c" stroke-width="2"/><line x1="40" y1="18" x2="34" y2="12" stroke="#b91c1c" stroke-width="2"/><line x1="80" y1="18" x2="86" y2="12" stroke="#b91c1c" stroke-width="2"/><line x1="40" y1="38" x2="34" y2="44" stroke="#b91c1c" stroke-width="2"/><line x1="80" y1="38" x2="86" y2="44" stroke="#b91c1c" stroke-width="2"/>`),
            svgIntl: S(`<ellipse cx="60" cy="28" rx="28" ry="14" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/><polygon points="56,14 64,14 60,6" fill="#0f172a"/><polygon points="56,42 64,42 60,50" fill="#0f172a"/><polygon points="32,24 32,32 23,28" fill="#0f172a"/><polygon points="88,24 88,32 97,28" fill="#0f172a"/>`),
            tags: 'fereastra tectonica window fenster autohton'
        },
        {
            id: 'fault_strikeslip_dextral', cat: 'faults', differs: false,
            nameRo: 'Falie de decroșare dextră (dreaptă)', nameEn: 'Dextral (Right-Lateral) Strike-Slip Fault',
            code: 'SR 3414 T.16-29 | FGDC 02.06.01',
            descRo: 'Falie cu deplasare orizontală în care compartimentul opus privitorului se deplasează spre dreapta.',
            descEn: 'Horizontal-slip fault where the opposite block moves to the right of an observer facing the fault.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#b91c1c" stroke-width="2.8"/><path d="M 35 19 L 85 19 L 76 13" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M 85 37 L 35 37 L 44 43" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.8"/><path d="M 35 19 L 85 19 L 76 13" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M 85 37 L 35 37 L 44 43" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
            tags: 'decrosare dextra dreapta strike slip right lateral'
        },
        {
            id: 'fault_strikeslip_sinistral', cat: 'faults', differs: false,
            nameRo: 'Falie de decroșare senestră (stângă)', nameEn: 'Sinistral (Left-Lateral) Strike-Slip Fault',
            code: 'SR 3414 T.16-29 | FGDC 02.06.02',
            descRo: 'Falie cu deplasare orizontală în care compartimentul opus privitorului se deplasează spre stânga.',
            descEn: 'Horizontal-slip fault where the opposite block moves to the left of an observer facing the fault.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#b91c1c" stroke-width="2.8"/><path d="M 85 19 L 35 19 L 44 13" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M 35 37 L 85 37 L 76 43" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.8"/><path d="M 85 19 L 35 19 L 44 13" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M 35 37 L 85 37 L 76 43" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`),
            tags: 'decrosare senestra stanga strike slip left lateral'
        },
        {
            id: 'fault_oblique', cat: 'faults', differs: true,
            nameRo: 'Falie oblică (normal-decroșare)', nameEn: 'Oblique-Slip Fault',
            code: 'SR 3414 | FGDC 02.07',
            diffNoteRo: 'Combină semnele deplasării verticale (+/− în RO; bilă-bară în FGDC) cu semi-săgețile de decroșare.',
            diffNoteEn: 'Combines vertical throw markers (+/− in RO; ball-and-bar in FGDC) with strike-slip half-arrows.',
            descRo: 'Falie care prezintă simultan componentă de alunecare pe înclinare (dip-slip) și pe direcție (strike-slip).',
            descEn: 'Fault displaying both significant dip-slip and strike-slip motion components.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#b91c1c" stroke-width="2.8"/><path d="M 34 19 L 76 19 L 69 14" fill="none" stroke="#b91c1c" stroke-width="2"/><path d="M 86 37 L 44 37 L 51 42" fill="none" stroke="#b91c1c" stroke-width="2"/><text x="92" y="21" font-family="Arial" font-size="13" font-weight="bold" fill="#b91c1c">+</text><text x="24" y="43" font-family="Arial" font-size="14" font-weight="bold" fill="#b91c1c">−</text>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.6"/><path d="M 30 19 L 70 19 L 63 14" fill="none" stroke="#0f172a" stroke-width="2"/><path d="M 90 37 L 50 37 L 57 42" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="88" y1="28" x2="88" y2="37" stroke="#0f172a" stroke-width="1.8"/><circle cx="88" cy="40" r="3.5" fill="#0f172a"/>`),
            tags: 'falie oblica oblique slip combinata'
        },
        {
            id: 'fault_detachment', cat: 'faults', differs: true,
            nameRo: 'Falie de dezlipire / Detașament', nameEn: 'Low-Angle Detachment Fault',
            code: 'SR 3414 T.16-35 | FGDC 02.09.01',
            diffNoteRo: 'SR 3414: linie cu arcuri/dinți rotunjiți; FGDC: hașuri duble sau triunghiuri goale (open triangles) pe placa superioară.',
            diffNoteEn: 'SR 3414: scalloped/arched ticks; FGDC: open/hollow triangles or double hachures on upper plate.',
            descRo: 'Falie extensională cu înclinare redusă (listrică/detașament) care separă cuvertura de fundamentul metamorfic.',
            descEn: 'Low-angle extensional detachment fault separating upper-crustal cover from exhumed footwall.',
            svgRo: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#b91c1c" stroke-width="2.4"/><path d="M 22 34 A 6 6 0 0 1 34 34 M 54 34 A 6 6 0 0 1 66 34 M 86 34 A 6 6 0 0 1 98 34" fill="none" stroke="#b91c1c" stroke-width="2.2"/>`),
            svgIntl: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#0f172a" stroke-width="2.4"/><polygon points="22,34 28,23 34,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><polygon points="54,34 60,23 66,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><polygon points="86,34 92,23 98,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>`),
            tags: 'dezlipire detasament detachment low angle listrica'
        },
        {
            id: 'fault_deep_crustal', cat: 'faults', differs: false,
            nameRo: 'Fractură profundă / Falie crustală', nameEn: 'Deep Crustal Fracture / Lineament',
            code: 'SR 3414 T.16-27 | IGR',
            descRo: 'Falie majoră care străbate întreaga scoarță terestră, separând unități tectonice majore (ex. falia Peceneaga-Camena).',
            descEn: 'Major crustal-scale fault or tectonic suture separating major geological terranes.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#991b1b" stroke-width="4.5"/><line x1="10" y1="28" x2="110" y2="28" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="10,6"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="4.5"/><line x1="10" y1="28" x2="110" y2="28" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="10,6"/>`),
            tags: 'fractura profunda crustala sutura lineament'
        },
        {
            id: 'fault_dip_arrow', cat: 'faults', differs: false,
            nameRo: 'Înclinarea planului de falie (cu valoare)', nameEn: 'Fault Plane Dip & Direction',
            code: 'SR 3414 T.16 | FGDC 02.11',
            descRo: 'Săgeată perpendiculară pe urma faliei indicând sensul și unghiul de înclinare al planului de falie.',
            descEn: 'Arrow perpendicular to fault trace indicating dip direction and dip angle of the fault plane.',
            svgRo: S(`<line x1="10" y1="26" x2="110" y2="26" stroke="#b91c1c" stroke-width="2.8"/><line x1="56" y1="26" x2="56" y2="43" stroke="#b91c1c" stroke-width="2.2"/><polygon points="51,38 61,38 56,47" fill="#b91c1c"/><text x="66" y="45" font-family="Arial" font-size="13" font-weight="bold" fill="#b91c1c">65°</text>`),
            svgIntl: S(`<line x1="10" y1="26" x2="110" y2="26" stroke="#0f172a" stroke-width="2.8"/><line x1="56" y1="26" x2="56" y2="43" stroke="#0f172a" stroke-width="2.2"/><polygon points="51,38 61,38 56,47" fill="#0f172a"/><text x="66" y="45" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">65°</text>`),
            tags: 'inclinare plan falie fault dip angle'
        },
        {
            id: 'fault_breccia_zone', cat: 'faults', differs: false,
            nameRo: 'Zonă de falie / Brecifiere / Milonitizare', nameEn: 'Fault Zone / Breccia / Shear Zone',
            code: 'SR 3414 T.13 | FGDC 02.13',
            descRo: 'Bandă de deformare intensă, brecifiere tectonică sau forfecare ductilă (milonite) de-a lungul unei falii majore.',
            descEn: 'Wide zone of intense fracturing, tectonic brecciation, or ductile mylonitic shearing.',
            svgRo: S(`<rect x="10" y="18" width="100" height="20" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="6,3"/><path d="M 14 34 L 28 20 M 28 36 L 44 20 M 44 36 L 60 20 M 60 36 L 76 20 M 76 36 L 92 20 M 92 36 L 106 22" stroke="#b91c1c" stroke-width="1.5"/>`),
            svgIntl: S(`<rect x="10" y="18" width="100" height="20" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="6,3"/><path d="M 14 34 L 28 20 M 28 36 L 44 20 M 44 36 L 60 20 M 60 36 L 76 20 M 76 36 L 92 20 M 92 36 L 106 22" stroke="#0f172a" stroke-width="1.5"/>`),
            tags: 'zona falie brecifiere milonitizare shear zone'
        },
        {
            id: 'fault_growth', cat: 'faults', differs: false,
            nameRo: 'Falie sinsedimentară / de creștere', nameEn: 'Growth / Synsedimentary Fault',
            code: 'IGR / FGDC 02.04',
            descRo: 'Falie normală (frecvent listrică) activă în timpul sedimentării, cu îngroșarea stratelor pe compartimentul coborât.',
            descEn: 'Normal (often listric) fault active during sedimentation, producing thicker strata in the hanging wall.',
            svgRo: S(`<path d="M 12 28 Q 60 20 108 28" fill="none" stroke="#b91c1c" stroke-width="2.6"/><line x1="40" y1="24" x2="40" y2="33" stroke="#b91c1c" stroke-width="1.8"/><circle cx="40" cy="36" r="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/><line x1="80" y1="24" x2="80" y2="33" stroke="#b91c1c" stroke-width="1.8"/><circle cx="80" cy="36" r="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.8"/>`),
            svgIntl: S(`<path d="M 12 28 Q 60 20 108 28" fill="none" stroke="#0f172a" stroke-width="2.6"/><line x1="40" y1="24" x2="40" y2="33" stroke="#0f172a" stroke-width="1.8"/><circle cx="40" cy="36" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><line x1="80" y1="24" x2="80" y2="33" stroke="#0f172a" stroke-width="1.8"/><circle cx="80" cy="36" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>`),
            tags: 'falie crestere sinsedimentara growth listric'
        },
        {
            id: 'fault_blind', cat: 'faults', differs: false,
            nameRo: 'Falie oarbă (în subsol / fără aflorare)', nameEn: 'Blind Fault (Subsurface Only)',
            code: 'IGR / FGDC 02.08.07',
            descRo: 'Falie inversă sau normală care nu ajunge la suprafață, deformând cuvertura prin cutare de propagare (fault-propagation fold).',
            descEn: 'Subsurface thrust or normal fault that terminates beneath folded cover strata without reaching the surface.',
            svgRo: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#b91c1c" stroke-width="2.2" stroke-dasharray="2,5" stroke-linecap="round"/><polygon points="24,34 30,24 36,34" fill="#ffffff" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="2,2"/><polygon points="54,34 60,24 66,34" fill="#ffffff" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="2,2"/><polygon points="84,34 90,24 96,34" fill="#ffffff" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="2,2"/>`),
            svgIntl: S(`<line x1="10" y1="34" x2="110" y2="34" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="2,5" stroke-linecap="round"/><polygon points="24,34 30,24 36,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><polygon points="54,34 60,24 66,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><polygon points="84,34 90,24 96,34" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>`),
            tags: 'falie oarba blind thrust subsol'
        },

        // ---------------------------------------------------------------------
        // CAT 2: CUTE & STRUCTURI PLICATIVE (SR 3414 T.16 + IGR + FGDC)
        // ---------------------------------------------------------------------
        {
            id: 'fold_anticline', cat: 'folds', differs: false,
            nameRo: 'Ax de anticlinal (vertical / normal)', nameEn: 'Anticline Axis (Upright)',
            code: 'SR 3414 T.16-14 | FGDC 05.01',
            descRo: 'Urma planului axial al unui anticlinal vertical; săgețile divergente indică înclinarea flancurilor spre exterior (stratele cele mai vechi în ax).',
            descEn: 'Axial trace of an upright anticline; arrows point away from the axis indicating diverging limb dips (oldest beds in core).',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><line x1="60" y1="28" x2="60" y2="8" stroke="#7f1d1d" stroke-width="2"/><polygon points="55,14 65,14 60,6" fill="#7f1d1d"/><line x1="60" y1="28" x2="60" y2="48" stroke="#7f1d1d" stroke-width="2"/><polygon points="55,42 65,42 60,50" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.4"/><line x1="60" y1="28" x2="60" y2="8" stroke="#0f1d1d" stroke-width="2"/><polygon points="55,14 65,14 60,6" fill="#0f172a"/><line x1="60" y1="28" x2="60" y2="48" stroke="#0f172a" stroke-width="2"/><polygon points="55,42 65,42 60,50" fill="#0f172a"/>`),
            tags: 'anticlinal ax cuta vertical normal anticline'
        },
        {
            id: 'fold_syncline', cat: 'folds', differs: false,
            nameRo: 'Ax de sinclinal (vertical / normal)', nameEn: 'Syncline Axis (Upright)',
            code: 'SR 3414 T.16-12 | FGDC 05.05',
            descRo: 'Urma planului axial al unui sinclinal vertical; săgețile convergente indică înclinarea flancurilor spre ax (stratele cele mai noi în ax).',
            descEn: 'Axial trace of an upright syncline; arrows point toward the axis indicating converging limb dips (youngest beds in core).',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><line x1="60" y1="6" x2="60" y2="24" stroke="#7f1d1d" stroke-width="2"/><polygon points="55,18 65,18 60,26" fill="#7f1d1d"/><line x1="60" y1="50" x2="60" y2="32" stroke="#7f1d1d" stroke-width="2"/><polygon points="55,38 65,38 60,30" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.4"/><line x1="60" y1="6" x2="60" y2="24" stroke="#0f172a" stroke-width="2"/><polygon points="55,18 65,18 60,26" fill="#0f172a"/><line x1="60" y1="50" x2="60" y2="32" stroke="#0f172a" stroke-width="2"/><polygon points="55,38 65,38 60,30" fill="#0f172a"/>`),
            tags: 'sinclinal ax cuta vertical normal syncline'
        },
        {
            id: 'fold_anticline_asymmetric', cat: 'folds', differs: true,
            nameRo: 'Anticlinal asimetric / înclinat', nameEn: 'Asymmetric / Inclined Anticline',
            code: 'SR 3414 T.16 | FGDC 05.01.10',
            diffNoteRo: 'Săgeată mai lungă (sau dublă) pe flancul mai abrupt; FGDC adaugă frecvent o săgeată mică pe planul axial indicând sensul înclinării planului axial.',
            diffNoteEn: 'Longer arrow marks the steeper limb; FGDC often adds a short dip tick on the axial trace.',
            descRo: 'Anticlinal cu plan axial înclinat și flancuri cu unghiuri diferite de înclinare.',
            descEn: 'Anticline with an inclined axial surface and unequal limb dips.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><line x1="60" y1="28" x2="60" y2="6" stroke="#7f1d1d" stroke-width="2.2"/><polygon points="55,12 65,12 60,4" fill="#7f1d1d"/><line x1="60" y1="28" x2="60" y2="41" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,37 64,37 60,43" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.4"/><line x1="60" y1="28" x2="60" y2="8" stroke="#0f172a" stroke-width="2"/><polygon points="55,14 65,14 60,6" fill="#0f172a"/><line x1="60" y1="28" x2="60" y2="44" stroke="#0f172a" stroke-width="2"/><polygon points="56,39 64,39 60,46" fill="#0f172a"/><line x1="84" y1="28" x2="84" y2="18" stroke="#0f172a" stroke-width="1.8"/><text x="90" y="21" font-family="Arial" font-size="10" font-weight="bold" fill="#0f172a">70°</text>`),
            tags: 'anticlinal asimetric inclinat asymmetric inclined'
        },
        {
            id: 'fold_anticline_overturned', cat: 'folds', differs: true,
            nameRo: 'Ax de anticlinal deversat / răsturnat', nameEn: 'Overturned Anticline Axis',
            code: 'SR 3414 T.16-15 | FGDC 05.01.17',
            diffNoteRo: 'Ambele flancuri înclină în aceeași direcție (buclă + săgeți paralele pe aceeași parte a axului); SR 3414 folosește buclă pe ax, FGDC folosește săgeți curbe pereche.',
            diffNoteEn: 'Both limbs dip in the same direction (paired arrows on one side with loop indicating overturned limb).',
            descRo: 'Anticlinal puternic deversat în care unul dintre flancuri a depășit verticala și are polaritate inversă.',
            descEn: 'Strongly vergent anticline in which one limb has rotated past vertical into an overturned attitude.',
            svgRo: S(`<line x1="10" y1="30" x2="110" y2="30" stroke="#7f1d1d" stroke-width="2.4"/><path d="M 48 30 C 48 16, 72 16, 72 30" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="53" y1="30" x2="53" y2="47" stroke="#7f1d1d" stroke-width="2"/><polygon points="49,42 57,42 53,49" fill="#7f1d1d"/><line x1="67" y1="30" x2="67" y2="47" stroke="#7f1d1d" stroke-width="2"/><polygon points="63,42 71,42 67,49" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.4"/><path d="M 52 28 C 52 14, 68 14, 68 28 L 68 46" fill="none" stroke="#0f172a" stroke-width="2"/><polygon points="64,41 72,41 68,49" fill="#0f172a"/><line x1="52" y1="28" x2="52" y2="46" stroke="#0f172a" stroke-width="2"/><polygon points="48,41 56,41 52,49" fill="#0f172a"/>`),
            tags: 'anticlinal deversat rasturnat culcat overturned vergenta'
        },
        {
            id: 'fold_syncline_overturned', cat: 'folds', differs: true,
            nameRo: 'Ax de sinclinal deversat / răsturnat', nameEn: 'Overturned Syncline Axis',
            code: 'SR 3414 T.16-13 | FGDC 05.05.17',
            diffNoteRo: 'Săgeți convergente plasate pe aceeași parte a axului, cu buclă de răsturnare.',
            diffNoteEn: 'Paired arrows pointing toward the axial trace from the same side with overturned loop.',
            descRo: 'Sinclinal cu plan axial puternic înclinat și un flanc răsturnat (stratele ambelor flancuri înclină în aceeași direcție).',
            descEn: 'Syncline with an inclined axial plane and one overturned limb so both limbs dip the same direction.',
            svgRo: S(`<line x1="10" y1="26" x2="110" y2="26" stroke="#7f1d1d" stroke-width="2.4"/><path d="M 48 26 C 48 40, 72 40, 72 26" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="53" y1="8" x2="53" y2="24" stroke="#7f1d1d" stroke-width="2"/><polygon points="49,19 57,19 53,26" fill="#7f1d1d"/><line x1="67" y1="8" x2="67" y2="24" stroke="#7f1d1d" stroke-width="2"/><polygon points="63,19 71,19 67,26" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.4"/><path d="M 52 9 L 52 28 C 52 42, 68 42, 68 28 L 68 11" fill="none" stroke="#0f172a" stroke-width="2"/><polygon points="48,21 56,21 52,28" fill="#0f172a"/><polygon points="64,21 72,21 68,28" fill="#0f172a"/>`),
            tags: 'sinclinal deversat rasturnat overturned syncline'
        },
        {
            id: 'fold_plunge', cat: 'folds', differs: false,
            nameRo: 'Cută cu afundare axială (Plunge)', nameEn: 'Plunging Fold Axis',
            code: 'SR 3414 T.16 | FGDC 05.01.05',
            descRo: 'Săgeată plasată chiar la capătul axului cutei indicând direcția și unghiul de afundare al axului.',
            descEn: 'Arrowhead at the tip of the fold trace showing the direction and angle of axial plunge.',
            svgRo: S(`<line x1="14" y1="28" x2="96" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><polygon points="90,22 106,28 90,34" fill="#7f1d1d"/><line x1="48" y1="28" x2="48" y2="10" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="44,15 52,15 48,8" fill="#7f1d1d"/><line x1="48" y1="28" x2="48" y2="46" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="44,41 52,41 48,48" fill="#7f1d1d"/><text x="103" y="46" font-family="Arial" font-size="11" font-weight="bold" fill="#7f1d1d" text-anchor="end">22°</text>`),
            svgIntl: S(`<line x1="14" y1="28" x2="96" y2="28" stroke="#0f172a" stroke-width="2.4"/><polygon points="90,22 106,28 90,34" fill="#0f172a"/><line x1="48" y1="28" x2="48" y2="10" stroke="#0f172a" stroke-width="1.8"/><polygon points="44,15 52,15 48,8" fill="#0f172a"/><line x1="48" y1="28" x2="48" y2="46" stroke="#0f172a" stroke-width="1.8"/><polygon points="44,41 52,41 48,48" fill="#0f172a"/><text x="103" y="46" font-family="Arial" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">22°</text>`),
            tags: 'afundare plunge cuta plonjanta ax'
        },
        {
            id: 'fold_brachyanticline', cat: 'folds', differs: true,
            nameRo: 'Brahianticlinal', nameEn: 'Brachyanticline (Doubly Plunging Anticline)',
            code: 'SR 3414 T.16-19 | IGR',
            igrNoteRo: 'Simbol clasic pe hărțile IGR și universitare (exact ca în legenda încărcată): 4 săgeți divergente (2 pe axul lung + 2 perpendiculare).',
            igrNoteEn: 'Classic IGR and Romanian university symbol: 4 diverging arrows (along major and minor axes).',
            diffNoteRo: 'SR 3414 / IGR are simbol dedicat cu 4 săgeți divergente; FGDC desenează un anticlinal cu săgeți de afundare (plunge) la ambele capete.',
            diffNoteEn: 'SR 3414 / IGR uses a dedicated 4-arrow cross; FGDC draws an anticline with plunge arrows at both ends.',
            descRo: 'Anticlinal scurt, alungit eliptic, cu afundare periclinală la ambele capete (structură-capcană clasică pt. hidrocarburi).',
            descEn: 'Short, doubly plunging anticline with elliptical outcrop closure at both ends.',
            svgRo: S(`<line x1="18" y1="28" x2="102" y2="28" stroke="#0f172a" stroke-width="2.2"/><line x1="60" y1="8" x2="60" y2="48" stroke="#0f172a" stroke-width="2.2"/><polygon points="10,28 24,23 24,33" fill="#0f172a"/><polygon points="110,28 96,23 96,33" fill="#0f172a"/><polygon points="60,4 55,15 65,15" fill="#0f172a"/><polygon points="60,52 55,41 65,41" fill="#0f172a"/>`),
            svgIntl: S(`<line x1="20" y1="28" x2="100" y2="28" stroke="#0f172a" stroke-width="2.2"/><polygon points="12,28 23,23 23,33" fill="#0f172a"/><polygon points="108,28 97,23 97,33" fill="#0f172a"/><line x1="60" y1="28" x2="60" y2="10" stroke="#0f172a" stroke-width="2"/><polygon points="56,15 64,15 60,7" fill="#0f172a"/><line x1="60" y1="28" x2="60" y2="46" stroke="#0f172a" stroke-width="2"/><polygon points="56,41 64,41 60,49" fill="#0f172a"/>`),
            tags: 'brahianticlinal brachyanticline doubly plunging anticline'
        },
        {
            id: 'fold_brachysyncline', cat: 'folds', differs: true,
            nameRo: 'Brahisinclinal', nameEn: 'Brachysyncline (Doubly Plunging Syncline)',
            code: 'SR 3414 T.16-20 | IGR',
            igrNoteRo: 'Simbol clasic IGR (prezent și în fragmentul trimis): 4 săgeți convergente spre centru.',
            igrNoteEn: 'Classic IGR symbol: 4 converging arrows pointing toward the center.',
            diffNoteRo: 'SR 3414 / IGR folosește 4 săgeți convergente; FGDC folosește un sinclinal cu săgeți de afundare convergente la capete.',
            diffNoteEn: 'SR 3414 / IGR uses 4 inward arrows; FGDC uses inward plunge arrows at both ends of a syncline.',
            descRo: 'Sinclinal scurt, alungit eliptic, închis la ambele capete (cuvetă alungită).',
            descEn: 'Short, doubly plunging syncline forming an elongated structural basin.',
            svgRo: S(`<line x1="14" y1="28" x2="54" y2="28" stroke="#0f172a" stroke-width="2.2"/><line x1="106" y1="28" x2="66" y2="28" stroke="#0f172a" stroke-width="2.2"/><line x1="60" y1="6" x2="60" y2="23" stroke="#0f172a" stroke-width="2.2"/><line x1="60" y1="50" x2="60" y2="33" stroke="#0f172a" stroke-width="2.2"/><polygon points="56,28 42,23 42,33" fill="#0f172a"/><polygon points="64,28 78,23 78,33" fill="#0f172a"/><polygon points="60,25 55,14 65,14" fill="#0f172a"/><polygon points="60,31 55,42 65,42" fill="#0f172a"/>`),
            svgIntl: S(`<line x1="16" y1="28" x2="104" y2="28" stroke="#0f172a" stroke-width="2.2"/><polygon points="28,28 16,23 16,33" fill="#0f172a"/><polygon points="92,28 104,23 104,33" fill="#0f172a"/><line x1="60" y1="8" x2="60" y2="24" stroke="#0f172a" stroke-width="2"/><polygon points="56,19 64,19 60,26" fill="#0f172a"/><line x1="60" y1="48" x2="60" y2="32" stroke="#0f172a" stroke-width="2"/><polygon points="56,37 64,37 60,30" fill="#0f172a"/>`),
            tags: 'brahisinclinal brachysyncline doubly plunging syncline'
        },
        {
            id: 'fold_perianticlinal', cat: 'folds', differs: true,
            nameRo: 'Terminație perianticlinală', nameEn: 'Perianticlinal Closure (Anticlinal Nose)',
            code: 'SR 3414 T.16-17 | IGR',
            diffNoteRo: 'Simbol specific SR 3414 / IGR: arc de cerc cu 3 săgeți divergente (în evantai) marcând închiderea periclinală a anticlinalului.',
            diffNoteEn: 'SR 3414 / IGR dedicated symbol: curved arc with radiating outward arrows at an anticlinal nose.',
            descRo: 'Zona de închidere a unui anticlinal în care stratele înconjoară axul înclinând radiar spre exterior.',
            descEn: 'Nose of a plunging anticline where bedding wraps around the axis with outward dips.',
            svgRo: S(`<line x1="14" y1="28" x2="72" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><path d="M 60 12 A 16 16 0 0 1 60 44" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="76" y1="28" x2="96" y2="28" stroke="#7f1d1d" stroke-width="2"/><polygon points="91,24 101,28 91,32" fill="#7f1d1d"/><line x1="69" y1="17" x2="82" y2="9" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="77,7 86,7 81,14" fill="#7f1d1d"/><line x1="69" y1="39" x2="82" y2="47" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="77,49 86,49 81,42" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="14" y1="28" x2="92" y2="28" stroke="#0f172a" stroke-width="2.4"/><polygon points="86,22 102,28 86,34" fill="#0f172a"/><line x1="50" y1="28" x2="50" y2="11" stroke="#0f172a" stroke-width="1.8"/><polygon points="46,15 54,15 50,8" fill="#0f172a"/><line x1="50" y1="28" x2="50" y2="45" stroke="#0f172a" stroke-width="1.8"/><polygon points="46,41 54,41 50,48" fill="#0f172a"/>`),
            tags: 'terminatie perianticlinala inchidere anticlinal periclinal'
        },
        {
            id: 'fold_perisynclinal', cat: 'folds', differs: true,
            nameRo: 'Terminație perisinclinală', nameEn: 'Perisynclinal Closure (Synclinal Nose)',
            code: 'SR 3414 T.16-18 | IGR',
            diffNoteRo: 'Simbol specific SR 3414 / IGR: arc cu săgeți convergente spre interiorul sinclinalului.',
            diffNoteEn: 'SR 3414 / IGR dedicated symbol: curved arc with inward arrows at a synclinal closure.',
            descRo: 'Zona de închidere a unui sinclinal în care stratele înclină centripet spre ax.',
            descEn: 'Closure of a plunging syncline where strata dip inward toward the trough.',
            svgRo: S(`<line x1="14" y1="28" x2="72" y2="28" stroke="#7f1d1d" stroke-width="2.4"/><path d="M 60 12 A 16 16 0 0 1 60 44" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="98" y1="28" x2="78" y2="28" stroke="#7f1d1d" stroke-width="2"/><polygon points="84,24 74,28 84,32" fill="#7f1d1d"/><line x1="86" y1="9" x2="73" y2="17" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="79,17 70,19 75,11" fill="#7f1d1d"/><line x1="86" y1="47" x2="73" y2="39" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="79,39 70,37 75,45" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="14" y1="28" x2="96" y2="28" stroke="#0f172a" stroke-width="2.4"/><polygon points="82,22 68,28 82,34" fill="#0f172a"/><line x1="42" y1="10" x2="42" y2="25" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,20 46,20 42,27" fill="#0f172a"/><line x1="42" y1="46" x2="42" y2="31" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,36 46,36 42,29" fill="#0f172a"/>`),
            tags: 'terminatie perisinclinala inchidere sinclinal'
        },
        {
            id: 'fold_dome', cat: 'folds', differs: false,
            nameRo: 'Dom structural', nameEn: 'Structural Dome',
            code: 'SR 3414 T.16-21 | FGDC 05.08',
            descRo: 'Ridicare cvasi-circulară (periclinală) cu înclinarea stratelor radiar spre exterior (ex. domurile gazeifere din Bazinul Transilvaniei).',
            descEn: 'Circular/sub-circular uplift with strata dipping radially outward (e.g., Transylvanian Basin gas domes).',
            svgRo: S(`<circle cx="60" cy="28" r="11" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="60" y1="17" x2="60" y2="6" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,10 64,10 60,4" fill="#7f1d1d"/><line x1="60" y1="39" x2="60" y2="50" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,46 64,46 60,52" fill="#7f1d1d"/><line x1="49" y1="28" x2="36" y2="28" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="41,24 41,32 34,28" fill="#7f1d1d"/><line x1="71" y1="28" x2="84" y2="28" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="79,24 79,32 86,28" fill="#7f1d1d"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="11" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="17" x2="60" y2="6" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,10 64,10 60,4" fill="#0f172a"/><line x1="60" y1="39" x2="60" y2="50" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,46 64,46 60,52" fill="#0f172a"/><line x1="49" y1="28" x2="36" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="41,24 41,32 34,28" fill="#0f172a"/><line x1="71" y1="28" x2="84" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="79,24 79,32 86,28" fill="#0f172a"/>`),
            tags: 'dom structural dome transilvania gaze'
        },
        {
            id: 'fold_basin', cat: 'folds', differs: false,
            nameRo: 'Cuvetă structurală (Bazin)', nameEn: 'Structural Basin',
            code: 'SR 3414 T.16-22 | FGDC 05.09',
            descRo: 'Depresiune structurală cvasi-circulară cu înclinarea stratelor centripet spre centru.',
            descEn: 'Circular/sub-circular structural depression with strata dipping inward toward the center.',
            svgRo: S(`<circle cx="60" cy="28" r="14" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="14" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,9 64,9 60,15" fill="#7f1d1d"/><line x1="60" y1="52" x2="60" y2="42" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,47 64,47 60,41" fill="#7f1d1d"/><line x1="34" y1="28" x2="46" y2="28" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="41,24 41,32 47,28" fill="#7f1d1d"/><line x1="86" y1="28" x2="74" y2="28" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="79,24 79,32 73,28" fill="#7f1d1d"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="14" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="14" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,9 64,9 60,15" fill="#0f172a"/><line x1="60" y1="52" x2="60" y2="42" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,47 64,47 60,41" fill="#0f172a"/><line x1="34" y1="28" x2="46" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="41,24 41,32 47,28" fill="#0f172a"/><line x1="86" y1="28" x2="74" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="79,24 79,32 73,28" fill="#0f172a"/>`),
            tags: 'cuveta bazin structural basin'
        },
        {
            id: 'fold_diapir', cat: 'folds', differs: true,
            nameRo: 'Contact diapir (Sâmbure de sare)', nameEn: 'Diapiric Contact (Salt Diapir)',
            code: 'SR 3414 T.16-23 | IGR',
            diffNoteRo: 'Simbol clasic românesc (Mrazec / IGR — Subcarpați) marcând străpungerea diapiră a sării prin cuvertură.',
            diffNoteEn: 'Classic Romanian Subcarpathian symbol (Mrazec / IGR) marking diapiric salt piercing through cover beds.',
            descRo: 'Contact tectonic de străpungere produs de ascensiunea plastică a sării (cute diapire subcarpatice).',
            descEn: 'Piercement tectonic contact caused by ductile upward flow of rock salt into overlying strata.',
            svgRo: S(`<path d="M 12 34 C 30 16, 90 16, 108 34" fill="none" stroke="#b91c1c" stroke-width="2.4"/><line x1="32" y1="23" x2="26" y2="14" stroke="#b91c1c" stroke-width="1.8"/><line x1="60" y1="19" x2="60" y2="9" stroke="#b91c1c" stroke-width="1.8"/><line x1="88" y1="23" x2="94" y2="14" stroke="#b91c1c" stroke-width="1.8"/><text x="60" y="42" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#7c3aed">NaCl</text>`),
            svgIntl: S(`<ellipse cx="60" cy="28" rx="34" ry="15" fill="#f3e8ff" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,3"/><text x="60" y="32" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#0f172a">SALT</text>`),
            tags: 'diapir sare mrazec subcarpati salt diapir'
        },
        {
            id: 'fold_monocline', cat: 'folds', differs: false,
            nameRo: 'Flexură / Monoclinal', nameEn: 'Monocline / Flexure',
            code: 'SR 3414 T.16-25 | FGDC 05.07',
            descRo: 'Îndoire în treaptă a unor strate orizontale sau slab înclinate; săgeata indică sensul coborârii flancului flexurat.',
            descEn: 'Step-like bend in otherwise gently dipping or horizontal strata; arrows show direction of steepening.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="28" x2="42" y2="13" stroke="#0f172a" stroke-width="1.8"/><line x1="37" y1="13" x2="47" y2="13" stroke="#0f172a" stroke-width="1.8"/><line x1="78" y1="28" x2="78" y2="44" stroke="#0f172a" stroke-width="1.8"/><polygon points="74,39 82,39 78,47" fill="#0f172a"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="28" x2="42" y2="14" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,18 46,18 42,10" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="78" y1="28" x2="78" y2="44" stroke="#0f172a" stroke-width="1.8"/><polygon points="74,39 82,39 78,47" fill="#0f172a"/>`),
            tags: 'flexura monoclinal monocline flexure'
        },
        {
            id: 'fold_antiform_synform', cat: 'folds', differs: false,
            nameRo: 'Antiformă / Sinformă (vârstă necunoscută)', nameEn: 'Antiform / Synform (unknown facing)',
            code: 'SR 3414 T.16-24 | FGDC 05.03',
            descRo: 'Cută definită exclusiv geometric (fără a cunoaște ordinea stratigrafică normală/inversă): săgeți deschise/goale.',
            descEn: 'Geometrically convex-up (antiform) or concave-up (synform) fold where stratigraphic younging is unknown.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2" stroke-dasharray="10,4"/><line x1="42" y1="28" x2="42" y2="12" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,15 46,15 42,7" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="42" y1="28" x2="42" y2="44" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,41 46,41 42,49" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="80" y1="8" x2="80" y2="24" stroke="#0f172a" stroke-width="1.8"/><polygon points="76,19 84,19 80,26" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="80" y1="48" x2="80" y2="32" stroke="#0f172a" stroke-width="1.8"/><polygon points="76,37 84,37 80,30" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2"/><line x1="42" y1="28" x2="42" y2="12" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,15 46,15 42,7" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="42" y1="28" x2="42" y2="44" stroke="#0f172a" stroke-width="1.8"/><polygon points="38,41 46,41 42,49" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="80" y1="8" x2="80" y2="24" stroke="#0f172a" stroke-width="1.8"/><polygon points="76,19 84,19 80,26" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/><line x1="80" y1="48" x2="80" y2="32" stroke="#0f172a" stroke-width="1.8"/><polygon points="76,37 84,37 80,30" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>`),
            tags: 'antiforma sinforma antiform synform'
        },
        {
            id: 'fold_recumbent', cat: 'folds', differs: true,
            nameRo: 'Cută culcată / Izoclinală', nameEn: 'Recumbent / Isoclinal Fold',
            code: 'SR 3414 T.16-16 | FGDC 05.01.21',
            diffNoteRo: 'Plan axial cvasi-orizontal (<10°); SR 3414 marchează prin buclă dublă/săgeată orizontală, FGDC prin simbolul de recumbent fold cu săgeată de sens al vergenței.',
            diffNoteEn: 'Sub-horizontal axial surface (<10°); arrows show direction of fold vergence/overturning.',
            descRo: 'Cută puternic culcată cu planul axial orizontal sau suborizontal, frecventă în pânzele de șariaj alpine.',
            descEn: 'Fold with a horizontal or sub-horizontal axial plane, typical of internal Alpine nappe belts.',
            svgRo: S(`<line x1="12" y1="28" x2="108" y2="28" stroke="#7f1d1d" stroke-width="2.2"/><path d="M 44 28 C 44 12, 76 12, 76 28" fill="none" stroke="#7f1d1d" stroke-width="2"/><line x1="60" y1="16" x2="60" y2="46" stroke="#7f1d1d" stroke-width="2"/><polygon points="55,41 65,41 60,49" fill="#7f1d1d"/><circle cx="60" cy="28" r="3" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="12" y1="28" x2="108" y2="28" stroke="#0f172a" stroke-width="2.2"/><path d="M 44 18 L 70 18 C 80 18, 80 38, 70 38 L 44 38" fill="none" stroke="#0f172a" stroke-width="2"/><polygon points="48,34 48,42 38,38" fill="#0f172a"/>`),
            tags: 'cuta culcata izoclinala recumbent isoclinal'
        },
        {
            id: 'fold_inferred', cat: 'folds', differs: false,
            nameRo: 'Ax de cută presupus / acoperit', nameEn: 'Inferred / Concealed Fold Axis',
            code: 'SR 3414 / IGR | FGDC 05.01.03',
            descRo: 'Ax de anticlinal sau sinclinal desenat cu linie întreruptă (aproximativ) sau punctată (acoperit sub cuvertură).',
            descEn: 'Dashed (approximate) or dotted (concealed) fold axial trace.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#7f1d1d" stroke-width="2.2" stroke-dasharray="8,5"/><line x1="60" y1="28" x2="60" y2="10" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,14 64,14 60,7" fill="#7f1d1d"/><line x1="60" y1="28" x2="60" y2="46" stroke="#7f1d1d" stroke-width="1.8"/><polygon points="56,42 64,42 60,49" fill="#7f1d1d"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="8,5"/><line x1="60" y1="28" x2="60" y2="10" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,14 64,14 60,7" fill="#0f172a"/><line x1="60" y1="28" x2="60" y2="46" stroke="#0f172a" stroke-width="1.8"/><polygon points="56,42 64,42 60,49" fill="#0f172a"/>`),
            tags: 'ax cuta presupus acoperit inferred fold'
        },

        // ---------------------------------------------------------------------
        // CAT 3: POZIȚIA STRATELOR, LIMITE & MICROSTRUCTURI (SR 3414 T.16-17 + FGDC)
        // ---------------------------------------------------------------------
        {
            id: 'bed_inclined', cat: 'bedding', differs: false,
            nameRo: 'Poziția stratelor înclinate (Direcție & Înclinare)', nameEn: 'Inclined Bedding (Strike & Dip)',
            code: 'SR 3414 T.16-1 | FGDC 06.02',
            descRo: 'Linia lungă reprezintă direcția stratului (strike), liniuța perpendiculară indică sensul înclinării (dip), iar cifra este unghiul în grade.',
            descEn: 'Long bar shows strike direction; short tick points down-dip with dip angle in degrees.',
            svgRo: S(`<line x1="30" y1="24" x2="90" y2="24" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><line x1="60" y1="24" x2="60" y2="38" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/><text x="70" y="42" font-family="Arial" font-size="14" font-weight="bold" fill="#0f172a">35°</text>`),
            svgIntl: S(`<line x1="30" y1="24" x2="90" y2="24" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><line x1="60" y1="24" x2="60" y2="38" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/><text x="70" y="42" font-family="Arial" font-size="14" font-weight="bold" fill="#0f172a">35°</text>`),
            tags: 'directie inclinare pozitie strate strike dip T'
        },
        {
            id: 'bed_horizontal', cat: 'bedding', differs: true,
            nameRo: 'Strate orizontale (0°)', nameEn: 'Horizontal Bedding (0°)',
            code: 'SR 3414 T.16-4 | FGDC 06.01',
            diffNoteRo: 'SR 3414 / IGR folosește crucea simplă (+); Internațional (FGDC / USGS) folosește crucea încercuită (⊕).',
            diffNoteEn: 'SR 3414 / IGR uses a simple cross (+); International FGDC/USGS uses a circled cross (⊕).',
            descRo: 'Stratificație orizontală (înclinare 0°–2°), specifică zonelor de platformă sau cuverturilor post-tectonice.',
            descEn: 'Horizontal bedding (0°–2° dip), characteristic of platforms and undeformed cover sequences.',
            svgRo: S(`<line x1="44" y1="28" x2="76" y2="28" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><line x1="60" y1="12" x2="60" y2="44" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="12" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="42" y1="28" x2="78" y2="28" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/><line x1="60" y1="10" x2="60" y2="46" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>`),
            tags: 'strate orizontale horizontal bedding plus cerc'
        },
        {
            id: 'bed_vertical', cat: 'bedding', differs: true,
            nameRo: 'Strate verticale (90°)', nameEn: 'Vertical Bedding (90°)',
            code: 'SR 3414 T.16-5 | FGDC 06.03',
            diffNoteRo: 'SR 3414 / IGR desenează linia de direcție cu punct negru central (—●—); FGDC/USGS desenează linia cu bară transversală scurtă pe ambele părți (—|—).',
            diffNoteEn: 'SR 3414 / IGR draws strike line with a central dot (—●—); FGDC/USGS draws a short crossbar on both sides (—|—).',
            descRo: 'Stratificație verticală (înclinare 88°–90°), pe flancuri puternic redresate.',
            descEn: 'Vertical bedding (88°–90° dip) on steeply upturned fold limbs.',
            svgRo: S(`<line x1="26" y1="28" x2="94" y2="28" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><circle cx="60" cy="28" r="5" fill="#0f172a"/>`),
            svgIntl: S(`<line x1="26" y1="28" x2="94" y2="28" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><line x1="60" y1="17" x2="60" y2="39" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>`),
            tags: 'strate verticale vertical bedding 90'
        },
        {
            id: 'bed_normal_polarity', cat: 'bedding', differs: true,
            nameRo: 'Strate înclinate cu polaritate normală', nameEn: 'Inclined Bedding — Top Known (Normal)',
            code: 'SR 3414 T.16-2 | FGDC 06.05',
            diffNoteRo: 'SR 3414 pune vârf de săgeată pe liniuța de înclinare; FGDC folosește punct/bulină pe sensul acoperișului stratului.',
            diffNoteEn: 'SR 3414 adds an arrowhead to the dip tick; FGDC adds a ball/dot on the dip tick.',
            descRo: 'Poziție de strat la care s-a determinat sigur acoperișul stratigrafic (criterii sedimentologice: granoclasare, ripple-marks).',
            descEn: 'Inclined strata whose stratigraphic top (way-up) is confirmed normal via sedimentary structures.',
            svgRo: S(`<line x1="30" y1="22" x2="90" y2="22" stroke="#0f172a" stroke-width="2.5"/><line x1="60" y1="22" x2="60" y2="38" stroke="#0f172a" stroke-width="2.2"/><polygon points="55,34 65,34 60,43" fill="#0f172a"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">40°</text>`),
            svgIntl: S(`<line x1="30" y1="22" x2="90" y2="22" stroke="#0f172a" stroke-width="2.5"/><line x1="60" y1="22" x2="60" y2="34" stroke="#0f172a" stroke-width="2.2"/><circle cx="60" cy="38" r="4" fill="#0f172a"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">40°</text>`),
            tags: 'polaritate normala top known way up'
        },
        {
            id: 'bed_overturned', cat: 'bedding', differs: true,
            nameRo: 'Strate răsturnate (polaritate inversă)', nameEn: 'Overturned Bedding',
            code: 'SR 3414 T.16-3 | FGDC 06.04',
            diffNoteRo: 'SR 3414: buclă circulară + săgeată; FGDC: cârlig în formă de U care revine pe sensul de înclinare.',
            diffNoteEn: 'SR 3414: circular loop with arrow; FGDC: hooked U-shaped dip tick without arrowhead.',
            descRo: 'Strate rotite peste verticală (flanc invers al unei cute deversate/culcate), având patul deasupra acoperișului.',
            descEn: 'Strata rotated beyond vertical so older beds structurally overlie younger beds.',
            svgRo: S(`<line x1="28" y1="28" x2="92" y2="28" stroke="#0f172a" stroke-width="2.5"/><path d="M 60 28 C 60 12, 42 12, 42 28 C 42 40, 60 40, 60 46" fill="none" stroke="#0f172a" stroke-width="2.1"/><polygon points="56,42 64,42 60,50" fill="#0f172a"/><text x="72" y="46" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">65°</text>`),
            svgIntl: S(`<line x1="28" y1="28" x2="92" y2="28" stroke="#0f172a" stroke-width="2.5"/><path d="M 52 28 C 52 13, 68 13, 68 28 L 68 42" fill="none" stroke="#0f172a" stroke-width="2.3"/><text x="76" y="45" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">65°</text>`),
            tags: 'strate rasturnate polaritate inversa overturned bedding'
        },
        {
            id: 'contact_geological', cat: 'bedding', differs: false,
            nameRo: 'Limită geologică (certă)', nameEn: 'Geological Contact (Certain)',
            code: 'SR 3414 T.16-7 | FGDC 01.01.01',
            descRo: 'Linie neagră continuă subțire separând două unități cronostratigrafice sau litostratigrafice adiacente.',
            descEn: 'Thin solid black line separating two adjacent stratigraphic or lithologic map units.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="1.6"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="1.6"/>`),
            tags: 'limita geologica contact'
        },
        {
            id: 'contact_lithologic', cat: 'bedding', differs: false,
            nameRo: 'Limită litologică / de facies (sau presupusă)', nameEn: 'Lithologic / Gradational / Inferred Contact',
            code: 'SR 3414 T.16-8 | FGDC 01.01.03',
            descRo: 'Linie întreruptă subțire marcând trecerea laterală de facies sau o limită acoperită/aproximativă.',
            descEn: 'Thin dashed line indicating a gradational facies boundary or an approximately located contact.',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="8,5"/>`),
            svgIntl: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="8,5"/>`),
            tags: 'limita litologica facies presupusa dashed contact'
        },
        {
            id: 'contact_unconformity_map', cat: 'bedding', differs: true,
            nameRo: 'Limită de discordanță / transgresiune (pe hartă)', nameEn: 'Unconformity Contact (Map)',
            code: 'SR 3414 T.16-9 | FGDC 01.02',
            diffNoteRo: 'SR 3414 / IGR folosește linie punctată (••••••) pe hărți și secțiuni și linie ondulată pe coloane; FGDC folosește linie ondulată (~~~~) ori linie cu puncte pe partea superioară.',
            diffNoteEn: 'SR 3414 / IGR uses a dotted line on maps/sections and wavy line on columns; FGDC uses a wavy line everywhere.',
            descRo: 'Suprafață de întrerupere a sedimentării și eroziune (discordanță stratigrafică sau unghiulară).',
            descEn: 'Erosional/non-depositional break in the stratigraphic record (disconformity or angular unconformity).',
            svgRo: S(`<line x1="10" y1="28" x2="110" y2="28" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="1.5,5.5" stroke-linecap="round"/>`),
            svgIntl: S(`<path d="M 10 28 Q 16 21 22 28 T 34 28 T 46 28 T 58 28 T 70 28 T 82 28 T 94 28 T 106 28" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            tags: 'discordanta transgresiune unconformity map'
        },
        {
            id: 'contact_unconformity_col', cat: 'bedding', differs: false,
            nameRo: 'Discordanță unghiulară (Secțiune / Coloană)', nameEn: 'Angular Unconformity (Section / Column)',
            code: 'SR 3414 T.16-10 | FGDC / ISO',
            descRo: 'Linie ondulată clasică în coloane stratigrafice și profile geologice, separând etajele structurale.',
            descEn: 'Classic wavy line in stratigraphic columns and cross-sections separating structural stages.',
            svgRo: S(`<path d="M 10 28 Q 17 20 24 28 T 38 28 T 52 28 T 66 28 T 80 28 T 94 28 T 108 28" fill="none" stroke="#4f46e5" stroke-width="2.4"/>`),
            svgIntl: S(`<path d="M 10 28 Q 17 20 24 28 T 38 28 T 52 28 T 66 28 T 80 28 T 94 28 T 108 28" fill="none" stroke="#0f172a" stroke-width="2.4"/>`),
            tags: 'discordanta unghiulara coloana wavy unconformity'
        },
        {
            id: 'micro_foliation', cat: 'bedding', differs: true,
            nameRo: 'Șistozitate / Foliație metamorfică înclinată', nameEn: 'Inclined Metamorphic Foliation / Schistosity',
            code: 'SR 3414 T.17-1 | FGDC 08.03.02',
            diffNoteRo: 'SR 3414: linie cu vârf de triunghi plin orientat pe înclinare; FGDC: triunghi deschis/gol sau plin alungit pe linia de direcție.',
            diffNoteEn: 'SR 3414: filled triangle on strike line; FGDC: open or filled narrow triangle on strike line.',
            descRo: 'Orientarea planului de foliație/șistozitate cristalină (S1/S2) în șisturi, micașisturi și gnaise.',
            descEn: 'Strike and dip of metamorphic foliation or schistosity in crystalline rocks.',
            svgRo: S(`<line x1="26" y1="25" x2="94" y2="25" stroke="#0f172a" stroke-width="2.2"/><polygon points="53,25 67,25 60,37" fill="#0f172a"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">50°</text>`),
            svgIntl: S(`<line x1="26" y1="25" x2="94" y2="25" stroke="#0f172a" stroke-width="2.2"/><polygon points="53,25 67,25 60,37" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">50°</text>`),
            tags: 'sistozitate foliatie metamorfica foliation schistosity'
        },
        {
            id: 'micro_foliation_vert', cat: 'bedding', differs: false,
            nameRo: 'Șistozitate / Foliație verticală (90°)', nameEn: 'Vertical Foliation (90°)',
            code: 'SR 3414 T.17-5 | FGDC 08.03.03',
            descRo: 'Plan de foliație metamorfică vertical (romb / triunghi dublu pe linia de direcție).',
            descEn: 'Vertical metamorphic foliation (double triangle / diamond across strike bar).',
            svgRo: S(`<line x1="24" y1="28" x2="96" y2="28" stroke="#0f172a" stroke-width="2.2"/><polygon points="60,16 67,28 60,40 53,28" fill="#0f172a"/>`),
            svgIntl: S(`<line x1="24" y1="28" x2="96" y2="28" stroke="#0f172a" stroke-width="2.2"/><polygon points="60,16 67,28 60,40 53,28" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>`),
            tags: 'sistozitate verticala foliatie 90'
        },
        {
            id: 'micro_cleavage', cat: 'bedding', differs: false,
            nameRo: 'Clivaj (de fractură / axial)', nameEn: 'Cleavage (Axial-Plane / Slaty)',
            code: 'SR 3414 T.17-12 | FGDC 07.02',
            descRo: 'Orientarea clivajului axial sau de crenulare (linie de direcție cu bară dublă/triunghi mic).',
            descEn: 'Strike and dip of slaty or crenulation cleavage.',
            svgRo: S(`<line x1="26" y1="24" x2="94" y2="24" stroke="#0f172a" stroke-width="2.2"/><line x1="56" y1="24" x2="56" y2="38" stroke="#0f172a" stroke-width="2"/><line x1="64" y1="24" x2="64" y2="38" stroke="#0f172a" stroke-width="2"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">75°</text>`),
            svgIntl: S(`<line x1="26" y1="24" x2="94" y2="24" stroke="#0f172a" stroke-width="2.2"/><path d="M 54 24 L 60 36 L 66 24" fill="none" stroke="#0f172a" stroke-width="2"/><text x="72" y="42" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">75°</text>`),
            tags: 'clivaj cleavage axial slaty'
        },
        {
            id: 'micro_lineation', cat: 'bedding', differs: false,
            nameRo: 'Liniație minerală / Ax de microcută (B)', nameEn: 'Mineral Lineation / Minor Fold Axis',
            code: 'SR 3414 T.17-16 | FGDC 09.02',
            descRo: 'Element structural liniar (orientare preferențială a mineralelor, striații, ax B de microcută) cu sensul și unghiul de afundare.',
            descEn: 'Linear fabric element (stretching lineation, slickenlines, minor fold hinge) with trend and plunge.',
            svgRo: S(`<line x1="22" y1="36" x2="88" y2="18" stroke="#0f172a" stroke-width="2.2"/><polygon points="79,15 94,16 83,25" fill="#0f172a"/><text x="86" y="40" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">28°</text>`),
            svgIntl: S(`<line x1="22" y1="36" x2="88" y2="18" stroke="#0f172a" stroke-width="2.2"/><polygon points="79,15 94,16 83,25" fill="#0f172a"/><text x="86" y="40" font-family="Arial" font-size="13" font-weight="bold" fill="#0f172a">28°</text>`),
            tags: 'liniatie microcuta ax B lineation plunge'
        },
        {
            id: 'micro_joint', cat: 'bedding', differs: false,
            nameRo: 'Fisură / Diaclază (înclinată / verticală)', nameEn: 'Joint (Inclined / Vertical)',
            code: 'SR 3414 T.17-14 | FGDC 04.03',
            descRo: 'Fractură fără deplasare vizibilă (diaclază); simbol diferențiat de stratificație prin forma de T cu bare terminale sau semicercuri.',
            descEn: 'Fracture with no visible shear offset; symbolized with end-ticks or open rectangle on strike line.',
            svgRo: S(`<line x1="26" y1="25" x2="94" y2="25" stroke="#0f172a" stroke-width="2"/><line x1="26" y1="20" x2="26" y2="30" stroke="#0f172a" stroke-width="2"/><line x1="94" y1="20" x2="94" y2="30" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="25" x2="60" y2="38" stroke="#0f172a" stroke-width="2"/><text x="68" y="42" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">80°</text>`),
            svgIntl: S(`<line x1="26" y1="25" x2="94" y2="25" stroke="#0f172a" stroke-width="2"/><rect x="55" y="25" width="10" height="8" fill="none" stroke="#0f172a" stroke-width="1.8"/><text x="71" y="42" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">80°</text>`),
            tags: 'fisura diaclaza joint fracture'
        },
        {
            id: 'micro_magmatic_flow', cat: 'bedding', differs: false,
            nameRo: 'Curgere magmatică (plană / liniară)', nameEn: 'Magmatic Flow Structure (Planar / Linear)',
            code: 'SR 3414 T.17-24 | FGDC 08.02',
            descRo: 'Alinierea fluidală a fenocristalelor sau benzilor de curgere în corpuri magmatice (plană cu linie ondulată, liniară cu săgeată ondulată).',
            descEn: 'Fluidal alignment of phenocrysts or flow banding in igneous bodies.',
            svgRo: S(`<path d="M 22 25 Q 32 19 42 25 T 62 25 T 82 25 T 98 25" fill="none" stroke="#b91c1c" stroke-width="2.2"/><line x1="60" y1="25" x2="60" y2="39" stroke="#b91c1c" stroke-width="2"/><text x="69" y="43" font-family="Arial" font-size="12" font-weight="bold" fill="#b91c1c">45°</text>`),
            svgIntl: S(`<path d="M 22 25 Q 32 19 42 25 T 62 25 T 82 25 T 98 25" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="60" y1="25" x2="60" y2="39" stroke="#0f172a" stroke-width="2"/><text x="69" y="43" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">45°</text>`),
            tags: 'curgere magmatica fluidala magmatic flow'
        },
        {
            id: 'bed_uncertain', cat: 'bedding', differs: false,
            nameRo: 'Poziție de strat nesigură / estimată', nameEn: 'Approximate / Photogeologic Bedding',
            code: 'SR 3414 T.16-6 | FGDC 06.06',
            descRo: 'Linie de direcție întreruptă pentru poziții estimate din aerofotograme, satelitar sau aflorimente alterate.',
            descEn: 'Dashed strike bar indicating approximate or remotely interpreted bedding attitude.',
            svgRo: S(`<line x1="24" y1="25" x2="96" y2="25" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6,4"/><line x1="60" y1="25" x2="60" y2="38" stroke="#0f172a" stroke-width="2"/><text x="68" y="42" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">~30°</text>`),
            svgIntl: S(`<line x1="24" y1="25" x2="96" y2="25" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6,4"/><line x1="60" y1="25" x2="60" y2="38" stroke="#0f172a" stroke-width="2"/><text x="68" y="42" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">30°?</text>`),
            tags: 'pozitie nesigura estimata approximate bedding'
        },
        {
            id: 'contact_olistolith', cat: 'bedding', differs: false,
            nameRo: 'Olistolit / Bloc exotic / Klippe sedimentară', nameEn: 'Olistolith / Exotic Block',
            code: 'SR 3414 T.16-11 | IGR',
            descRo: 'Bloc mare de rocă veche (de ex. calcare jurasice) alunecat gravitațional într-o matrice sedimentară mai nouă (wildflysch).',
            descEn: 'Large exotic rock block emplaced by submarine gravity sliding within a younger wildflysch matrix.',
            svgRo: S(`<polygon points="36,16 74,12 90,28 76,44 38,40 28,28" fill="#bae6fd" stroke="#0f172a" stroke-width="2"/><line x1="34" y1="28" x2="86" y2="28" stroke="#0f172a" stroke-width="1.2"/><line x1="58" y1="14" x2="58" y2="28" stroke="#0f172a" stroke-width="1.2"/><line x1="48" y1="28" x2="48" y2="41" stroke="#0f172a" stroke-width="1.2"/><text x="98" y="48" font-family="Arial" font-size="10" font-weight="bold" fill="#0f172a">ol</text>`),
            svgIntl: S(`<polygon points="36,16 74,12 90,28 76,44 38,40 28,28" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/><text x="60" y="32" text-anchor="middle" font-family="Arial" font-size="10" font-weight="bold" fill="#0f172a">OL</text>`),
            tags: 'olistolit bloc exotic wildflysch klippe sedimentara'
        },

        // ---------------------------------------------------------------------
        // CAT 4: ROCI SEDIMENTARE & CIMENTURI/ADAOSURI (SR 3414 T.4-5 + FGDC/ISO)
        // ---------------------------------------------------------------------
        {
            id: 'lith_pietris', cat: 'sedimentary', differs: false, lithoKey: 'nisip',
            nameRo: 'Pietrișuri / Bolovănișuri (necimentate)', nameEn: 'Gravel / Cobbles (Unconsolidated)',
            code: 'SR 3414 T.4 | FGDC 601',
            descRo: 'Depozite detritice grosiere necimentate cu galeți rotunjiți (terase, aluviuni cuaternare).',
            descEn: 'Unconsolidated rounded pebble and cobble deposits (terraces, Quaternary alluvium).',
            svgRo: BOX(gridPts(5, 2, (x, y, c, r) => `<ellipse cx="${x + (r%2?4:-2)}" cy="${y}" rx="6.5" ry="4.5" fill="none" stroke-width="1.5"/>`), '#fef9c3'),
            tags: 'pietris bolovanis gravel cobbles aluviuni'
        },
        {
            id: 'lith_nisip', cat: 'sedimentary', differs: false, lithoKey: 'nisip',
            nameRo: 'Nisip (necimentat)', nameEn: 'Sand (Unconsolidated)',
            code: 'SR 3414 T.4 | FGDC 605',
            descRo: 'Sediment detritic psamitic necimentat (0.063–2 mm); reprezentat prin puncte fine uniforme.',
            descEn: 'Unconsolidated sand-sized clastic sediment (0.063–2 mm) shown by regular fine stippling.',
            svgRo: BOX(gridPts(8, 4, (x, y, c, r) => `<circle cx="${x + (r%2?4:0)}" cy="${y}" r="1.4"/>`), '#fef08a'),
            tags: 'nisip sand psamit aluviuni'
        },
        {
            id: 'lith_argila', cat: 'sedimentary', differs: false, lithoKey: 'argila',
            nameRo: 'Argilă / Argilit / Șist argilos', nameEn: 'Clay / Shale / Mudstone',
            code: 'SR 3414 T.4 | FGDC 620',
            descRo: 'Roci pelitice fine (<0.004 mm); linii orizontale întrerupte și decalate (laminare argiloasă).',
            descEn: 'Fine-grained mudrock/shale represented by staggered horizontal dashes.',
            svgRo: BOX(gridPts(4, 4, (x, y, c, r) => `<line x1="${x - 8 + (r%2?6:0)}" y1="${y}" x2="${x + 8 + (r%2?6:0)}" y2="${y}" stroke-width="1.6"/>`), '#e2e8f0'),
            tags: 'argila argilit sist argilos clay shale pelit'
        },
        {
            id: 'lith_conglomerat', cat: 'sedimentary', differs: false, lithoKey: 'conglomerat',
            nameRo: 'Conglomerat', nameEn: 'Conglomerate',
            code: 'SR 3414 T.4 | FGDC 602',
            descRo: 'Rocă detritică ruditică cimentată formată din galeți rotunjiți într-o matrice nisipoasă (cercuri/elipse + puncte).',
            descEn: 'Cemented coarse clastic rock with rounded clasts in a sandy matrix (ellipses + dots).',
            svgRo: BOX(gridPts(4, 2, (x, y, c, r) => `<ellipse cx="${x + (r%2?5:-3)}" cy="${y}" rx="7.5" ry="5" fill="none" stroke-width="1.6"/><circle cx="${x-9}" cy="${y+7}" r="1.3"/><circle cx="${x+9}" cy="${y-6}" r="1.3"/>`), '#fed7aa'),
            tags: 'conglomerat conglomerate galeti rudit'
        },
        {
            id: 'lith_brecie', cat: 'sedimentary', differs: false, lithoKey: 'brecie',
            nameRo: 'Brecie sedimentară', nameEn: 'Sedimentary Breccia',
            code: 'SR 3414 T.4 | FGDC 603',
            descRo: 'Rocă ruditică cimentată din fragmente angulare (colțuroase) — triunghiuri/poligoane neregulate + puncte.',
            descEn: 'Cemented coarse clastic rock composed of angular fragments (triangles/polygons + dots).',
            svgRo: BOX(gridPts(4, 2, (x, y, c, r) => `<polygon points="${x-7+(r%2?3:0)},${y+5} ${x+(r%2?3:0)},${y-6} ${x+7+(r%2?3:0)},${y+4}" fill="none" stroke-width="1.6"/><circle cx="${x+10}" cy="${y-5}" r="1.3"/>`), '#ffedd5'),
            tags: 'brecie breccia angular clastic'
        },
        {
            id: 'lith_gresie', cat: 'sedimentary', differs: false, lithoKey: 'gresie',
            nameRo: 'Gresie', nameEn: 'Sandstone',
            code: 'SR 3414 T.4 | FGDC 607',
            descRo: 'Rocă psamitică cimentată; puncte de nisip + linii fine de stratificație orizontală.',
            descEn: 'Cemented sandstone represented by fine stipples with subtle bedding lines.',
            svgRo: BOX(`<line x1="4" y1="20" x2="116" y2="20" stroke-width="0.9" opacity="0.5"/><line x1="4" y1="36" x2="116" y2="36" stroke-width="0.9" opacity="0.5"/>` + gridPts(7, 4, (x, y, c, r) => `<circle cx="${x + (r%2?4:0)}" cy="${y}" r="1.5"/>`), '#bbf7d0'),
            tags: 'gresie sandstone psamit'
        },
        {
            id: 'lith_siltit', cat: 'sedimentary', differs: false, lithoKey: 'siltit',
            nameRo: 'Siltit / Aleurolit', nameEn: 'Siltstone',
            code: 'SR 3414 T.4 | FGDC 616',
            descRo: 'Rocă intermediară între gresie și argilit (0.004–0.063 mm): alternanță de liniuțe scurte și puncte.',
            descEn: 'Rock intermediate between sandstone and shale: alternating short dashes and dots.',
            svgRo: BOX(gridPts(4, 4, (x, y, c, r) => `<line x1="${x-7+(r%2?4:0)}" y1="${y}" x2="${x+1+(r%2?4:0)}" y2="${y}" stroke-width="1.5"/><circle cx="${x+7+(r%2?4:0)}" cy="${y}" r="1.3"/>`), '#ecfccb'),
            tags: 'siltit aleurolit aleurit siltstone'
        },
        {
            id: 'lith_marna', cat: 'sedimentary', differs: false, lithoKey: 'marna',
            nameRo: 'Marnă', nameEn: 'Marl / Calcareous Shale',
            code: 'SR 3414 T.4 | FGDC 623',
            descRo: 'Rocă mixtă carbonatico-argiloasă (35–65% CaCO₃): combinație între liniuțele argilei și zidăria calcarului.',
            descEn: 'Mixed carbonate-clay rock: combining horizontal shale dashes with vertical carbonate ticks.',
            svgRo: BOX(`<line x1="4" y1="16" x2="116" y2="16" stroke-width="1.2" stroke-dasharray="14,6"/><line x1="4" y1="28" x2="116" y2="28" stroke-width="1.2" stroke-dasharray="14,6" stroke-dashoffset="8"/><line x1="4" y1="40" x2="116" y2="40" stroke-width="1.2" stroke-dasharray="14,6"/><line x1="28" y1="4" x2="28" y2="16" stroke-width="1.4"/><line x1="76" y1="4" x2="76" y2="16" stroke-width="1.4"/><line x1="52" y1="16" x2="52" y2="28" stroke-width="1.4"/><line x1="100" y1="16" x2="100" y2="28" stroke-width="1.4"/><line x1="28" y1="28" x2="28" y2="40" stroke-width="1.4"/><line x1="76" y1="28" x2="76" y2="40" stroke-width="1.4"/>`, '#fde68a'),
            tags: 'marna marl argila calcaroasa'
        },
        {
            id: 'lith_calcar', cat: 'sedimentary', differs: false, lithoKey: 'calcar',
            nameRo: 'Calcar', nameEn: 'Limestone',
            code: 'SR 3414 T.4 | FGDC 627',
            descRo: 'Rocă carbonatică (CaCO₃): zidărie clasică de "cărămizi" cu rosturi verticale decalate.',
            descEn: 'Carbonate rock (CaCO₃): classic brick-wall pattern with staggered vertical joints.',
            svgRo: BOX(`<line x1="4" y1="16" x2="116" y2="16" stroke-width="1.4"/><line x1="4" y1="28" x2="116" y2="28" stroke-width="1.4"/><line x1="4" y1="40" x2="116" y2="40" stroke-width="1.4"/><line x1="24" y1="4" x2="24" y2="16" stroke-width="1.4"/><line x1="60" y1="4" x2="60" y2="16" stroke-width="1.4"/><line x1="96" y1="4" x2="96" y2="16" stroke-width="1.4"/><line x1="42" y1="16" x2="42" y2="28" stroke-width="1.4"/><line x1="78" y1="16" x2="78" y2="28" stroke-width="1.4"/><line x1="24" y1="28" x2="24" y2="40" stroke-width="1.4"/><line x1="60" y1="28" x2="60" y2="40" stroke-width="1.4"/><line x1="96" y1="28" x2="96" y2="40" stroke-width="1.4"/><line x1="42" y1="40" x2="42" y2="52" stroke-width="1.4"/><line x1="78" y1="40" x2="78" y2="52" stroke-width="1.4"/>`, '#bae6fd'),
            tags: 'calcar limestone carbonat caramida'
        },
        {
            id: 'lith_calcar_oolitic', cat: 'sedimentary', differs: false, lithoKey: 'calcar',
            nameRo: 'Calcar oolitic / recifal', nameEn: 'Oolitic / Reefal Limestone',
            code: 'SR 3414 T.5 | FGDC 635',
            descRo: 'Calcar alcătuit din oolite (cerculețe cu punct central în casetele de zidărie) sau bioconstrucții recifale.',
            descEn: 'Limestone composed of ooids (circles with center dot inside brick cells) or reefal bioherms.',
            svgRo: BOX(`<line x1="4" y1="20" x2="116" y2="20" stroke-width="1.3"/><line x1="4" y1="36" x2="116" y2="36" stroke-width="1.3"/><line x1="42" y1="4" x2="42" y2="20" stroke-width="1.3"/><line x1="80" y1="4" x2="80" y2="20" stroke-width="1.3"/><line x1="24" y1="20" x2="24" y2="36" stroke-width="1.3"/><line x1="62" y1="20" x2="62" y2="36" stroke-width="1.3"/><line x1="98" y1="20" x2="98" y2="36" stroke-width="1.3"/>${[[22,12],[60,12],[98,12],[43,28],[80,28],[24,44],[62,44],[98,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.8" fill="none" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="1"/>`).join('')}`, '#e0f2fe'),
            tags: 'calcar oolitic recifal oolitic limestone reef'
        },
        {
            id: 'lith_creta', cat: 'sedimentary', differs: false, lithoKey: 'creta',
            nameRo: 'Cretă', nameEn: 'Chalk',
            code: 'SR 3414 T.4 | FGDC 626',
            descRo: 'Calcar fin organogen (coccolite), moale și poros: zidărie cu linii verticale întrerupte / crăpături fine.',
            descEn: 'Fine-grained soft bioclastic limestone (coccolith chalk): brickwork with fine vertical cross-dashes.',
            svgRo: BOX(`<line x1="4" y1="20" x2="116" y2="20" stroke-width="1.2"/><line x1="4" y1="36" x2="116" y2="36" stroke-width="1.2"/>${[22,52,82,106].map(x=>`<line x1="${x}" y1="6" x2="${x}" y2="18" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="${x-10}" y1="22" x2="${x-10}" y2="34" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="${x}" y1="38" x2="${x}" y2="50" stroke-width="1.2" stroke-dasharray="3,2"/>`).join('')}`, '#f8fafc'),
            tags: 'creta chalk calcar fin'
        },
        {
            id: 'lith_dolomit', cat: 'sedimentary', differs: false, lithoKey: 'dolomit',
            nameRo: 'Dolomit', nameEn: 'Dolostone / Dolomite',
            code: 'SR 3414 T.4 | FGDC 642',
            descRo: 'Rocă carbonatică magneziană (CaMg(CO₃)₂): zidărie cu rosturi oblice înclinate.',
            descEn: 'Magnesium carbonate rock: brick pattern with slanted diagonal vertical joints.',
            svgRo: BOX(`<line x1="4" y1="16" x2="116" y2="16" stroke-width="1.4"/><line x1="4" y1="28" x2="116" y2="28" stroke-width="1.4"/><line x1="4" y1="40" x2="116" y2="40" stroke-width="1.4"/>${[24,56,88].map(x=>`<line x1="${x+5}" y1="4" x2="${x-3}" y2="16" stroke-width="1.4"/><line x1="${x+21}" y1="16" x2="${x+13}" y2="28" stroke-width="1.4"/><line x1="${x+5}" y1="28" x2="${x-3}" y2="40" stroke-width="1.4"/><line x1="${x+21}" y1="40" x2="${x+13}" y2="52" stroke-width="1.4"/>`).join('')}`, '#a5f3fc'),
            tags: 'dolomit dolostone dolomite carbonat'
        },
        {
            id: 'lith_silicolit', cat: 'sedimentary', differs: false, lithoKey: 'silicolit',
            nameRo: 'Roci silicioase (Jasp / Radiolarit / Silex)', nameEn: 'Chert / Jasper / Radiolarite',
            code: 'SR 3414 T.4 | FGDC 649',
            descRo: 'Roci chimice/biogene silicioase (SiO₂): triunghiuri mici pline/goale sau lentile silicioase.',
            descEn: 'Siliceous sedimentary rocks (chert, flint, radiolarite): staggered small triangles/wedges.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<polygon points="${x-5+(r%2?4:0)},${y+4} ${x+(r%2?4:0)},${y-4} ${x+5+(r%2?4:0)},${y+4}" fill="none" stroke-width="1.4"/>`), '#fecdd3'),
            tags: 'silicolit jasp radiolarit silex chert flint'
        },
        {
            id: 'lith_gips', cat: 'sedimentary', differs: true, lithoKey: 'gips',
            nameRo: 'Gips (Evaporit)', nameEn: 'Gypsum (Evaporite)',
            code: 'SR 3414 T.4 | IGR | FGDC 665',
            igrNoteRo: 'Hașură oblică paralelă deasă (///) exact ca în legenda IGR/universitară încărcată.',
            igrNoteEn: 'Dense parallel diagonal hatching (///) matching Romanian IGR/university legends.',
            diffNoteRo: 'SR 3414 / IGR folosește hașură oblică paralelă (///); FGDC folosește rânduri de chevroane (^^^^) sau semne "v" orizontale.',
            diffNoteEn: 'SR 3414 / IGR uses parallel diagonal lines (///); FGDC uses horizontal rows of chevrons (^^^).',
            descRo: 'Rocă evaporitică sulfatică hidratată (CaSO₄·2H₂O), frecvent asociată cu formațiunile cu sare din Neogen.',
            descEn: 'Hydrated calcium sulfate evaporite commonly associated with Neogene evaporite basins.',
            svgRo: BOX([0,10,20,30,40,50,60,70,80,90,100,110,120,130,140].map(x=>`<line x1="${x-14}" y1="52" x2="${x+8}" y2="4" stroke-width="1.7"/>`).join(''), '#f5d0fe'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<polyline points="${x-7},${y+4} ${x},${y-4} ${x+7},${y+4}" fill="none" stroke-width="1.6"/>`), '#f5d0fe'),
            tags: 'gips gypsum evaporit sulfat'
        },
        {
            id: 'lith_sare', cat: 'sedimentary', differs: true, lithoKey: 'sare',
            nameRo: 'Sare gemă (Halit)', nameEn: 'Rock Salt (Halite)',
            code: 'SR 3414 T.4 | IGR | FGDC 668',
            igrNoteRo: 'Pe hărțile IGR / legende universitare (exact ca în fragmentul trimis): rețea oblică de romburi (caroiaj diagonal X).',
            igrNoteEn: 'On IGR / university maps: diagonal cross-hatched diamond lattice.',
            diffNoteRo: 'IGR/Didactic: rețea diagonală în romburi; SR 3414 T.4 folosește pătrățele mici (□); FGDC folosește semne "+" / caroiaj pătrat.',
            diffNoteEn: 'IGR uses diagonal cross-hatch diamonds; SR 3414 T.4 uses small squares (□); FGDC uses regular crosses (+).',
            descRo: 'Rocă evaporitică cloruro-sodică (NaCl), cu comportament plastic pronunțat (diapirism, nivele de decolament).',
            descEn: 'Halite evaporite rock with strong ductile rheology forming diapirs and detachment horizons.',
            svgRo: BOX([-20,-4,12,28,44,60,76,92,108,124].map(x=>`<line x1="${x}" y1="4" x2="${x+40}" y2="52" stroke-width="1.5"/><line x1="${x+40}" y1="4" x2="${x}" y2="52" stroke-width="1.5"/>`).join(''), '#ede9fe'),
            svgIgr: BOX(gridPts(5, 3, (x, y, c, r) => `<rect x="${x-3.5+(r%2?4:0)}" y="${y-3.5}" width="7" height="7" fill="none" stroke-width="1.5"/>`), '#ede9fe'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<line x1="${x-4}" y1="${y}" x2="${x+4}" y2="${y}" stroke-width="1.6"/><line x1="${x}" y1="${y-4}" x2="${x}" y2="${y+4}" stroke-width="1.6"/>`), '#ede9fe'),
            tags: 'sare halit salt evaporit romburi caroiaj'
        },
        {
            id: 'lith_anhidrit', cat: 'sedimentary', differs: false, lithoKey: 'anhidrit',
            nameRo: 'Anhidrit', nameEn: 'Anhydrite',
            code: 'SR 3414 T.4 | ISO 710',
            descRo: 'Sulfat de calciu anhidru (CaSO₄): hașură oblică în sens invers față de gips (\\\\\\) sau chevroane inversate.',
            descEn: 'Anhydrous calcium sulfate evaporite: reverse diagonal hatching (\\\\\\).',
            svgRo: BOX([0,12,24,36,48,60,72,84,96,108,120,132].map(x=>`<line x1="${x-12}" y1="4" x2="${x+10}" y2="52" stroke-width="1.6"/>`).join(''), '#fae8ff'),
            tags: 'anhidrit anhydrite evaporit'
        },
        {
            id: 'lith_carbune', cat: 'sedimentary', differs: false, lithoKey: 'carbune',
            nameRo: 'Cărbune (Huilă / Lignit)', nameEn: 'Coal (Bituminous / Lignite)',
            code: 'SR 3414 T.4 | FGDC 658',
            descRo: 'Rocă caustobiolitică: umplere neagră compactă sau benzi negre groase cu hașură de clivaj.',
            descEn: 'Organic sedimentary coal seam: solid black fill or heavy banded black hatching.',
            svgRo: BOX(`<rect x="4" y="4" width="112" height="48" fill="#1e293b"/><line x1="4" y1="20" x2="116" y2="20" stroke="#94a3b8" stroke-width="1.2"/><line x1="4" y1="36" x2="116" y2="36" stroke="#94a3b8" stroke-width="1.2"/>${[18,38,58,78,98].map(x=>`<line x1="${x}" y1="6" x2="${x+8}" y2="18" stroke="#cbd5e1" stroke-width="1.3"/><line x1="${x-6}" y1="22" x2="${x+2}" y2="34" stroke="#cbd5e1" stroke-width="1.3"/><line x1="${x}" y1="38" x2="${x+8}" y2="50" stroke="#cbd5e1" stroke-width="1.3"/>`).join('')}`, '#1e293b'),
            tags: 'carbune huila lignit coal caustobiolit'
        },
        {
            id: 'lith_loess', cat: 'sedimentary', differs: false, lithoKey: 'nisip',
            nameRo: 'Loess / Depozite loessoide', nameEn: 'Loess / Windblown Silt',
            code: 'SR 3414 T.5 | IGR',
            descRo: 'Sediment eolian macroporic (cuaternar, Dobrogea/Câmpia Română): linii verticale fine întrerupte + puncte.',
            descEn: 'Quaternary wind-deposited silt with vertical cleavage/macropores: vertical ticks + fine stipples.',
            svgRo: BOX(gridPts(6, 3, (x, y, c, r) => `<line x1="${x+(r%2?4:0)}" y1="${y-5}" x2="${x+(r%2?4:0)}" y2="${y+4}" stroke-width="1.3"/><circle cx="${x+7}" cy="${y}" r="1.1"/>`), '#fef3c7'),
            tags: 'loess eolian cuaternar'
        },
        {
            id: 'lith_sol', cat: 'sedimentary', differs: false, lithoKey: 'argila',
            nameRo: 'Sol vegetal / Deluviu / Coluviu', nameEn: 'Topsoil / Colluvium / Regolith',
            code: 'SR 3414 T.5 | ISO 710',
            descRo: 'Strat superficial de sol și alterare: hașură verticală deasă cu rădăcinuțe / triunghiuri fine la suprafață.',
            descEn: 'Surficial soil and weathered regolith layer at top of stratigraphic sections.',
            svgRo: BOX(`<line x1="4" y1="16" x2="116" y2="16" stroke-width="1.6"/>${[12,24,36,48,60,72,84,96,108].map(x=>`<line x1="${x}" y1="16" x2="${x}" y2="34" stroke-width="1.4"/><line x1="${x-3}" y1="24" x2="${x+3}" y2="24" stroke-width="1.1"/>`).join('')}`, '#d6d3d1'),
            tags: 'sol deluviu coluviu soil regolith'
        },
        {
            id: 'lith_cements_matrix', cat: 'sedimentary', differs: true,
            nameRo: 'Adaosuri & Cimenturi (SR 3414 T.4: CaCO₃, SiO₂, Fe, Bitumen)', nameEn: 'Cements & Admixtures Matrix (SR 3414 T.4)',
            code: 'SR 3414 T.4 (Matrice) | ISO 710',
            diffNoteRo: 'Sistemul matricial SR 3414 suprapune peste orice rocă de bază simbolul cimentului: ┴ calcaros, ○/∆ silicios, + feruginos, ▲ bituminos/organic.',
            diffNoteEn: 'SR 3414 matrix overlays cement symbols onto base rock patterns: ┴ calcareous, ∆ siliceous, ▲ bituminous/organic.',
            descRo: 'Semne convenționale de ciment/adaos aplicabile pe gresii, argile, conglomerate (ex. gresie calcaroasă, argilă bituminoasă).',
            descEn: 'Cement and admixture modifiers combined with base clastic lithologies (calcareous, siliceous, ferruginous, bituminous).',
            svgRo: S(`<rect x="6" y="8" width="24" height="40" rx="3" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.4"/><line x1="12" y1="28" x2="24" y2="28" stroke="#0f172a" stroke-width="1.6"/><line x1="18" y1="28" x2="18" y2="18" stroke="#0f172a" stroke-width="1.6"/><text x="18" y="43" text-anchor="middle" font-size="7.5" font-family="Arial" fill="#0f172a">CaCO₃</text><rect x="34" y="8" width="24" height="40" rx="3" fill="#ffe4e6" stroke="#0f172a" stroke-width="1.4"/><polygon points="46,16 52,29 40,29" fill="none" stroke="#0f172a" stroke-width="1.5"/><text x="46" y="43" text-anchor="middle" font-size="7.5" font-family="Arial" fill="#0f172a">SiO₂</text><rect x="62" y="8" width="24" height="40" rx="3" fill="#ffedd5" stroke="#0f172a" stroke-width="1.4"/><text x="74" y="29" text-anchor="middle" font-size="13" font-weight="bold" font-family="Arial" fill="#b45309">Fe</text><text x="74" y="43" text-anchor="middle" font-size="7.5" font-family="Arial" fill="#0f172a">Ferug.</text><rect x="90" y="8" width="24" height="40" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.4"/><polygon points="102,16 108,29 96,29" fill="#0f172a"/><text x="102" y="43" text-anchor="middle" font-size="7.5" font-family="Arial" fill="#0f172a">Bitum.</text>`),
            svgIntl: S(`<rect x="8" y="10" width="104" height="36" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/><text x="60" y="26" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="bold" fill="#0f172a">FGDC Combined Patterns</text><text x="60" y="40" text-anchor="middle" font-family="Arial" font-size="9" fill="#475569">608 calc. • 610 dol. • 612 arg.</text>`),
            tags: 'ciment adaos calcaros silicios feruginos bituminos matrice SR 3414'
        },

        // ---------------------------------------------------------------------
        // CAT 5: ROCI MAGMATICE, INDICI GRECEȘTI & CORPURI (SR 3414 T.9 & T.11)
        // ---------------------------------------------------------------------
        {
            id: 'lith_granit', cat: 'igneous', differs: true, lithoKey: 'granit',
            nameRo: 'Granit, Granitoide (γ)', nameEn: 'Granite / Granitoid (γ)',
            code: 'SR 3414 T.9-1 (γ) | IGR | FGDC 719',
            igrNoteRo: 'Semn clasic SR 3414 / IGR (prezent în imaginea încărcată): cruciulițe regulate "+" și indicele grecesc γ (Gamma).',
            igrNoteEn: 'Classic SR 3414 / IGR pattern: regular "+" crosses with Greek index γ.',
            diffNoteRo: 'SR 3414 / IGR folosește "+" ordonate + indicele grecesc γ; FGDC folosește cruciulițe "+" orientate aleator (fără litere grecești).',
            diffNoteEn: 'SR 3414 / IGR uses aligned "+" crosses + Greek letter γ; FGDC uses randomly oriented "+" crosses without Greek letters.',
            descRo: 'Rocă magmatică plutonică acidă (cuarț + feldspat potasic + plagioclaz + mică).',
            descEn: 'Acidic plutonic igneous rock composed of quartz, alkali feldspar, plagioclase, and mica.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<line x1="${x-4.5+(r%2?5:0)}" y1="${y}" x2="${x+4.5+(r%2?5:0)}" y2="${y}" stroke-width="1.7"/><line x1="${x+(r%2?5:0)}" y1="${y-4.5}" x2="${x+(r%2?5:0)}" y2="${y+4.5}" stroke-width="1.7"/>`) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#b91c1c">γ</text>`, '#fecaca'),
            svgIntl: BOX(gridPts(5, 3, (x, y, c, r) => `<g transform="rotate(${(c*27+r*43)%90},${x},${y})"><line x1="${x-4.5}" y1="${y}" x2="${x+4.5}" y2="${y}" stroke-width="1.6"/><line x1="${x}" y1="${y-4.5}" x2="${x}" y2="${y+4.5}" stroke-width="1.6"/></g>`), '#fecaca'),
            tags: 'granit granitoid gamma γ plutonic acid igneous'
        },
        {
            id: 'lith_granodiorit', cat: 'igneous', differs: true, lithoKey: 'granit',
            nameRo: 'Granodiorit (γδ)', nameEn: 'Granodiorite (γδ)',
            code: 'SR 3414 T.9-5 (γδ) | IGR',
            diffNoteRo: 'Combină semnele granitului (+) și dioritului (#) cu indicele compus γδ (frecvent în banatite).',
            diffNoteEn: 'Combines granite (+) and diorite (#) motifs with composite Greek index γδ.',
            descRo: 'Rocă plutonică intermediar-acidă bogată în plagioclaz și cuarț (specifică provinciei banatitice).',
            descEn: 'Intermediate-acidic plutonic rock rich in plagioclase and quartz.',
            svgRo: BOX(gridPts(4, 3, (x, y, c, r) => ((c+r)%2===0 ? `<line x1="${x-4.5}" y1="${y}" x2="${x+4.5}" y2="${y}" stroke-width="1.6"/><line x1="${x}" y1="${y-4.5}" x2="${x}" y2="${y+4.5}" stroke-width="1.6"/>` : `<line x1="${x-4}" y1="${y-2}" x2="${x+4}" y2="${y-2}" stroke-width="1.2"/><line x1="${x-4}" y1="${y+2}" x2="${x+4}" y2="${y+2}" stroke-width="1.2"/><line x1="${x-2}" y1="${y-4}" x2="${x-2}" y2="${y+4}" stroke-width="1.2"/><line x1="${x+2}" y1="${y-4}" x2="${x+2}" y2="${y+4}" stroke-width="1.2"/>`)) + `<rect x="84" y="31" width="28" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="98" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#b91c1c">γδ</text>`, '#fca5a5'),
            svgIntl: BOX(gridPts(5, 3, (x, y, c, r) => `<line x1="${x-4}" y1="${y}" x2="${x+4}" y2="${y}" stroke-width="1.5"/><line x1="${x}" y1="${y-4}" x2="${x}" y2="${y+4}" stroke-width="1.5"/><circle cx="${x+6}" cy="${y+4}" r="1"/>`), '#fca5a5'),
            tags: 'granodiorit banatit γδ plutonic'
        },
        {
            id: 'lith_diorit', cat: 'igneous', differs: true, lithoKey: 'diorit',
            nameRo: 'Diorit (δ)', nameEn: 'Diorite (δ)',
            code: 'SR 3414 T.9-14 (δ) | IGR',
            igrNoteRo: 'Exact ca în imaginea încărcată: simboluri duble încrucișate "#" + indicele grecesc δ (Delta).',
            igrNoteEn: 'Matches Romanian IGR legend: double-cross "#" hash marks + Greek index δ.',
            diffNoteRo: 'SR 3414 / IGR: cruci duble "#" + δ; FGDC: pattern general plutonic (x / +).',
            diffNoteEn: 'SR 3414 / IGR: double-cross "#" + δ; FGDC: generic plutonic x/+ pattern.',
            descRo: 'Rocă magmatică plutonică intermediară (plagioclaz + hornblendă/biotit, fără cuarț abundent).',
            descEn: 'Intermediate plutonic rock (plagioclase + hornblende/biotite).',
            svgRo: BOX(gridPts(4, 3, (x, y, c, r) => { const ox=x+(r%2?6:0); return `<line x1="${ox-5}" y1="${y-2}" x2="${ox+5}" y2="${y-2}" stroke-width="1.2"/><line x1="${ox-5}" y1="${y+2}" x2="${ox+5}" y2="${y+2}" stroke-width="1.2"/><line x1="${ox-2}" y1="${y-5}" x2="${ox-2}" y2="${y+5}" stroke-width="1.2"/><line x1="${ox+2}" y1="${y-5}" x2="${ox+2}" y2="${y+5}" stroke-width="1.2"/>`; }) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#b91c1c">δ</text>`, '#fdba74'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<line x1="${x-4}" y1="${y-4}" x2="${x+4}" y2="${y+4}" stroke-width="1.5"/><line x1="${x+4}" y1="${y-4}" x2="${x-4}" y2="${y+4}" stroke-width="1.5"/>`), '#fdba74'),
            tags: 'diorit delta δ # plutonic intermediar'
        },
        {
            id: 'lith_gabbro', cat: 'igneous', differs: true, lithoKey: 'gabbro',
            nameRo: 'Gabbro (ω)', nameEn: 'Gabbro (ω)',
            code: 'SR 3414 T.9-16 (ω) | IGR',
            igrNoteRo: 'Exact ca în imaginea încărcată: semne "T" regulate + indicele grecesc ω (Omega).',
            igrNoteEn: 'Matches Romanian IGR legend: regular "T" symbols + Greek index ω.',
            diffNoteRo: 'SR 3414 / IGR: litere "T" + ω; FGDC folosește pattern bazic de cruci/bare încrucișate.',
            diffNoteEn: 'SR 3414 / IGR: "T" marks + ω; FGDC uses mafic cross/bar pattern.',
            descRo: 'Rocă magmatică plutonică bazică (plagioclaz calcic + piroxeni ± olivină).',
            descEn: 'Mafic plutonic igneous rock composed of calcic plagioclase and pyroxene.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => { const ox=x+(r%2?5:0); return `<line x1="${ox-5}" y1="${y-3}" x2="${ox+5}" y2="${y-3}" stroke-width="1.8"/><line x1="${ox}" y1="${y-3}" x2="${ox}" y2="${y+4}" stroke-width="1.8"/>`; }) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#b91c1c">ω</text>`, '#86efac'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<line x1="${x-5}" y1="${y-3}" x2="${x+5}" y2="${y-3}" stroke-width="1.7"/><line x1="${x}" y1="${y-3}" x2="${x}" y2="${y+4}" stroke-width="1.7"/>`), '#86efac'),
            tags: 'gabbro omega ω T bazic plutonic'
        },
        {
            id: 'lith_peridotit', cat: 'igneous', differs: true, lithoKey: 'gabbro',
            nameRo: 'Peridotit / Serpentinit / Ultrabazite (π)', nameEn: 'Peridotite / Serpentinite / Ultramafics (π)',
            code: 'SR 3414 T.9-20 (π / σ) | IGR',
            diffNoteRo: 'SR 3414 folosește bare oblice încrucișate / semne π în câmp verde închis (ofiolite).',
            diffNoteEn: 'SR 3414 uses ultramafic crosses/bars with Greek index π in dark green.',
            descRo: 'Roci ultrabazice mantalice (olivină + piroxeni, adesea serpentinizate — ofiolite din M. Apuseni / Banat).',
            descEn: 'Ultramafic mantle rocks (olivine + pyroxene, often serpentinized ophiolite complexes).',
            svgRo: BOX(gridPts(4, 3, (x, y, c, r) => `<path d="M ${x-5} ${y-3} L ${x+5} ${y-3} M ${x-2} ${y-3} L ${x-2} ${y+4} M ${x+2} ${y-3} L ${x+2} ${y+4}" stroke-width="1.5" fill="none"/>`) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#065f46" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#065f46">π</text>`, '#6ee7b7'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<path d="M ${x-4} ${y+3} L ${x} ${y-4} L ${x+4} ${y+3} M ${x} ${y-4} L ${x} ${y+5}" fill="none" stroke-width="1.5"/>`), '#6ee7b7'),
            tags: 'peridotit serpentinit dunit ultrabazic ofiolit π'
        },
        {
            id: 'lith_pegmatit', cat: 'igneous', differs: false, lithoKey: 'granit',
            nameRo: 'Pegmatit / Aplit (Filoniene ε / σ)', nameEn: 'Pegmatite / Aplite (Vein Rocks)',
            code: 'SR 3414 T.9-27 (ε, σ) | IGR',
            descRo: 'Roci filoniene cu cristale gigantice (pegmatit ε) sau fin granulare (aplit σ), adesea reprezentate ca filoane roșii cu simbol grafic.',
            descEn: 'Coarse-grained pegmatite or fine-grained aplite vein/dyke intrusions.',
            svgRo: BOX(gridPts(4, 2, (x, y) => `<text x="${x}" y="${y+4}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#991b1b">ε</text>`), '#ffe4e6'),
            tags: 'pegmatit aplit filon filoniene ε σ'
        },
        {
            id: 'lith_riolit', cat: 'igneous', differs: true, lithoKey: 'riolit',
            nameRo: 'Riolit / Dacit (ρ / ϑa)', nameEn: 'Rhyolite / Dacite (ρ / ϑa)',
            code: 'SR 3414 T.9-40 (ρ, ϑa) | IGR | FGDC 708',
            diffNoteRo: 'SR 3414: litere "V" alungite / arcuri fluide + ρ (riolit) sau ϑa (dacit); FGDC: linii fluide și V-uri mici.',
            diffNoteEn: 'SR 3414: V-marks / flow ticks + Greek ρ/ϑa; FGDC: volcanic V-pattern.',
            descRo: 'Roci vulcanice acide bogate în silice (echivalente efuzive ale granitului/granodioritului).',
            descEn: 'Felsic volcanic rocks (extrusive equivalents of granite and granodiorite).',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<polyline points="${x-4+(r%2?4:0)},${y-4} ${x+(r%2?4:0)},${y+4} ${x+4+(r%2?4:0)},${y-4}" fill="none" stroke-width="1.6"/>`) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#b91c1c">ρ</text>`, '#fbcfe8'),
            svgIntl: BOX(gridPts(5, 3, (x, y, c, r) => `<polyline points="${x-4+(r%2?4:0)},${y-4} ${x+(r%2?4:0)},${y+4} ${x+4+(r%2?4:0)},${y-4}" fill="none" stroke-width="1.5"/>`), '#fbcfe8'),
            tags: 'riolit dacit vulcanic acid ρ rho'
        },
        {
            id: 'lith_andezit', cat: 'igneous', differs: true, lithoKey: 'andezit',
            nameRo: 'Andezit (α)', nameEn: 'Andesite (α)',
            code: 'SR 3414 T.9-49 (α) | IGR',
            diffNoteRo: 'Foarte prezent pe hărțile IGR din Lanțul Vulcanic Neogen (Oaș–Gutâi–Călimani–Harghita): simboluri "^" (V inversat) + indicele α.',
            diffNoteEn: 'Ubiquitous on IGR maps of the Neogene Carpathian Volcanic Chain: inverted-V "^" marks + Greek α.',
            descRo: 'Rocă vulcanică intermediară (echivalentul efuziv al dioritului), predominantă în vulcanismul neogen carpatic.',
            descEn: 'Intermediate volcanic rock (extrusive equivalent of diorite), dominant in arc volcanism.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<polyline points="${x-5+(r%2?4:0)},${y+4} ${x+(r%2?4:0)},${y-4} ${x+5+(r%2?4:0)},${y+4}" fill="none" stroke-width="1.7"/>`) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#b91c1c" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#b91c1c">α</text>`, '#fed7aa'),
            svgIntl: BOX(gridPts(5, 3, (x, y, c, r) => `<polyline points="${x-5+(r%2?4:0)},${y+4} ${x+(r%2?4:0)},${y-4} ${x+5+(r%2?4:0)},${y+4}" fill="none" stroke-width="1.6"/>`), '#fed7aa'),
            tags: 'andezit alpha α vulcanic carpati calimani harghita'
        },
        {
            id: 'lith_bazalt', cat: 'igneous', differs: true, lithoKey: 'bazalt',
            nameRo: 'Bazalt (β)', nameEn: 'Basalt (β)',
            code: 'SR 3414 T.9-50 (β) | IGR | FGDC 712',
            diffNoteRo: 'SR 3414 / IGR: V-uri / Y-uri bazice + indicele β (Beta); FGDC: V-uri orientate aleator (712).',
            diffNoteEn: 'SR 3414 / IGR: aligned V/Y marks + Greek β; FGDC: randomly oriented V-marks.',
            descRo: 'Rocă vulcanică bazică, întunecată, bogată în plagioclaz și piroxeni (ex. bazaltele de la Racoș / Detunata).',
            descEn: 'Dark mafic volcanic rock (extrusive equivalent of gabbro).',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => { const ox=x+(r%2?4:0); return `<path d="M ${ox-4} ${y-4} L ${ox} ${y+1} L ${ox+4} ${y-4} M ${ox} ${y+1} L ${ox} ${y+5}" fill="none" stroke-width="1.7"/>`; }) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#0f172a">β</text>`, '#cbd5e1'),
            svgIntl: BOX(gridPts(5, 3, (x, y, c, r) => `<g transform="rotate(${(c*35+r*55)%120},${x},${y})"><polyline points="${x-4},${y-4} ${x},${y+4} ${x+4},${y-4}" fill="none" stroke-width="1.6"/></g>`), '#cbd5e1'),
            tags: 'bazalt beta β basalt vulcanic bazic'
        },
        {
            id: 'lith_aglomerat', cat: 'igneous', differs: false, lithoKey: 'aglomerat',
            nameRo: 'Aglomerate vulcanice / Brecii piroclastice', nameEn: 'Volcanic Agglomerate / Pyroclastic Breccia',
            code: 'SR 3414 T.9-57 | IGR | FGDC 714',
            igrNoteRo: 'Exact ca în fragmentul încărcat: cerculețe/bombe vulcanice + liniuțe/ash scurte orientate aleator.',
            igrNoteEn: 'Matches uploaded IGR legend: volcanic bombs/circles interspersed with short angular dashes.',
            descRo: 'Roci piroclastice grosiere (>64 mm) formate din bombe/blocuri vulcanice într-o matrice cineritică.',
            descEn: 'Coarse pyroclastic rocks composed of volcanic bombs and blocks in an ash/tuff matrix.',
            svgRo: BOX(`<circle cx="18" cy="18" r="4.5" fill="none" stroke-width="1.6"/><circle cx="48" cy="14" r="4" fill="none" stroke-width="1.6"/><circle cx="82" cy="19" r="5" fill="none" stroke-width="1.6"/><circle cx="32" cy="38" r="4.5" fill="none" stroke-width="1.6"/><circle cx="66" cy="36" r="4" fill="none" stroke-width="1.6"/><circle cx="98" cy="37" r="4.5" fill="none" stroke-width="1.6"/><line x1="28" y1="14" x2="36" y2="22" stroke-width="1.5"/><line x1="60" y1="12" x2="68" y2="20" stroke-width="1.5"/><line x1="94" y1="12" x2="104" y2="20" stroke-width="1.5"/><line x1="14" y1="36" x2="22" y2="44" stroke-width="1.5"/><line x1="46" y1="30" x2="54" y2="40" stroke-width="1.5"/><line x1="80" y1="33" x2="88" y2="42" stroke-width="1.5"/>`, '#fde68a'),
            tags: 'aglomerat vulcanic piroclastic brecie volcanic agglomerate'
        },
        {
            id: 'lith_tuf', cat: 'igneous', differs: false, lithoKey: 'tuf',
            nameRo: 'Tuf vulcanic / Cinerit / Ignimbrit', nameEn: 'Volcanic Tuff / Ash / Ignimbrite',
            code: 'SR 3414 T.9-63 | FGDC 711',
            descRo: 'Rocă piroclastică fină (cenușă vulcanică cimentată, ex. Tuful de Dej): simboluri "V" fine + puncte.',
            descEn: 'Consolidated volcanic ash (e.g., Dej Tuff): fine V-marks interspersed with stipples.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<polyline points="${x-3.5+(r%2?4:0)},${y-2.5} ${x+(r%2?4:0)},${y+2.5} ${x+3.5+(r%2?4:0)},${y-2.5}" fill="none" stroke-width="1.3"/><circle cx="${x+7}" cy="${y+3}" r="1"/>`), '#ecfdf5'),
            tags: 'tuf vulcanic cinerit ignimbrit dej tuff'
        },
        {
            id: 'body_dyke_sill', cat: 'igneous', differs: false,
            nameRo: 'Filon (Dyke) / Sill magmatic', nameEn: 'Igneous Dyke / Sill',
            code: 'SR 3414 T.11-5,7 | FGDC 01.07',
            descRo: 'Corp intruziv tabular: discordant față de strate (dyke / filon) sau concordant (sill).',
            descEn: 'Tabular igneous intrusion: discordant to bedding (dyke) or concordant (sill).',
            svgRo: S(`<line x1="12" y1="22" x2="108" y2="22" stroke="#dc2626" stroke-width="4.5"/><text x="60" y="15" text-anchor="middle" font-family="Arial" font-size="10" font-weight="bold" fill="#991b1b">Dyke / Filon (ε, β)</text><line x1="12" y1="40" x2="108" y2="40" stroke="#991b1b" stroke-width="3" stroke-dasharray="14,4"/><text x="60" y="52" text-anchor="middle" font-family="Arial" font-size="9.5" fill="#475569">Sill (concordant)</text>`),
            svgIntl: S(`<line x1="12" y1="22" x2="108" y2="22" stroke="#dc2626" stroke-width="4.5"/><text x="60" y="15" text-anchor="middle" font-family="Arial" font-size="10" font-weight="bold" fill="#0f172a">Dyke / Vein</text><line x1="12" y1="40" x2="108" y2="40" stroke="#0f172a" stroke-width="3" stroke-dasharray="14,4"/><text x="60" y="52" text-anchor="middle" font-family="Arial" font-size="9.5" fill="#475569">Sill</text>`),
            tags: 'filon dyke sill corp magmatic intruziune'
        },
        {
            id: 'body_crater_caldera', cat: 'igneous', differs: false,
            nameRo: 'Crater vulcanic / Calderă / Coș vulcanic', nameEn: 'Volcanic Crater / Caldera / Neck',
            code: 'SR 3414 T.11-8..10 | FGDC 18.01',
            descRo: 'Contur închis cu hașuri orientate spre interior (crater/calderă) și cerc central pt. coș vulcanic (neck).',
            descEn: 'Closed hachured rim with ticks pointing inward into crater/caldera depression.',
            svgRo: S(`<circle cx="60" cy="28" r="17" fill="#fef2f2" stroke="#b91c1c" stroke-width="2"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${60+17*Math.cos(r)}" y1="${28+17*Math.sin(r)}" x2="${60+11*Math.cos(r)}" y2="${28+11*Math.sin(r)}" stroke="#b91c1c" stroke-width="1.8"/>`;}).join('')}<circle cx="60" cy="28" r="4" fill="#b91c1c"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="17" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${60+17*Math.cos(r)}" y1="${28+17*Math.sin(r)}" x2="${60+11*Math.cos(r)}" y2="${28+11*Math.sin(r)}" stroke="#0f172a" stroke-width="1.8"/>`;}).join('')}<circle cx="60" cy="28" r="4" fill="#0f172a"/>`),
            tags: 'crater caldera cos vulcanic neck vulcan'
        },
        {
            id: 'body_lava_flow', cat: 'igneous', differs: false,
            nameRo: 'Direcție de curgere a lavei', nameEn: 'Lava Flow Direction',
            code: 'SR 3414 T.11-11 | FGDC 18.04',
            descRo: 'Săgeată sinuoasă indicând sensul de deplasare al curgerilor de lavă pe flancurile aparatului vulcanic.',
            descEn: 'Wavy arrow marking paleoflow direction of volcanic lava flows.',
            svgRo: S(`<path d="M 14 28 Q 28 18 42 28 T 70 28 T 94 28" fill="none" stroke="#dc2626" stroke-width="2.6"/><polygon points="88,21 106,28 88,35" fill="#dc2626"/>`),
            svgIntl: S(`<path d="M 14 28 Q 28 18 42 28 T 70 28 T 94 28" fill="none" stroke="#0f172a" stroke-width="2.6"/><polygon points="88,21 106,28 88,35" fill="#0f172a"/>`),
            tags: 'curgere lava directie lava flow'
        },
        {
            id: 'lith_sienit', cat: 'igneous', differs: true, lithoKey: 'diorit',
            nameRo: 'Sienit / Sienit nefelinic (ξ)', nameEn: 'Syenite / Nepheline Syenite (ξ)',
            code: 'SR 3414 T.9-10 (ξ) | IGR',
            diffNoteRo: 'Ex. Masivul alcalin de la Ditrău (Carpații Orientali): simboluri în stea/cruci + indicele grecesc ξ (Xi).',
            diffNoteEn: 'Alkaline plutonic syenite (e.g., Ditrău Massif) marked with Greek index ξ.',
            descRo: 'Rocă plutonică alcalină bogată în feldspat potasic/alcalin (cu foarte puțin cuarț).',
            descEn: 'Alkaline plutonic rock dominated by alkali feldspar with little or no quartz.',
            svgRo: BOX(gridPts(4, 3, (x, y, c, r) => { const ox=x+(r%2?5:0); return `<line x1="${ox-4}" y1="${y}" x2="${ox+4}" y2="${y}" stroke-width="1.4"/><line x1="${ox-3}" y1="${y-3}" x2="${ox+3}" y2="${y+3}" stroke-width="1.4"/><line x1="${ox+3}" y1="${y-3}" x2="${ox-3}" y2="${y+3}" stroke-width="1.4"/>`; }) + `<rect x="88" y="31" width="24" height="19" rx="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.2"/><text x="100" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#7c3aed">ξ</text>`, '#f3e8ff'),
            svgIntl: BOX(gridPts(5, 3, (x, y) => `<line x1="${x-4}" y1="${y}" x2="${x+4}" y2="${y}" stroke-width="1.4"/><line x1="${x-3}" y1="${y-3}" x2="${x+3}" y2="${y+3}" stroke-width="1.4"/><line x1="${x+3}" y1="${y-3}" x2="${x-3}" y2="${y+3}" stroke-width="1.4"/>`), '#f3e8ff'),
            tags: 'sienit nefelinic ditrau ξ alcalin syenite'
        },

        // ---------------------------------------------------------------------
        // CAT 6: ROCI METAMORFICE (SR 3414 T.13-15 + IGR + FGDC)
        // ---------------------------------------------------------------------
        {
            id: 'lith_gnais', cat: 'metamorphic', differs: true, lithoKey: 'gnais',
            nameRo: 'Gnais (Paragnais / Ortognais)', nameEn: 'Gneiss (Paragneiss / Orthogneiss)',
            code: 'SR 3414 T.14 | IGR | FGDC 703',
            igrNoteRo: 'Exact ca în imaginea încărcată: cruciulițe decalate în benzi oblice/orizontale.',
            igrNoteEn: 'Matches uploaded IGR legend: staggered crosses aligned along gneissic foliation.',
            diffNoteRo: 'IGR/Didactic: cruciulițe orientate în șiruri; FGDC/ISO: alternanță de benzi ondulate groase + liniuțe (bandare gnaisică).',
            diffNoteEn: 'IGR uses aligned crosses; FGDC/ISO uses thick wavy metamorphic banding with dashes.',
            descRo: 'Rocă metamorfică de grad mediu-înalt cu textură gnaisică (benzi cuarțo-feldspatice și micacee).',
            descEn: 'Medium-to-high-grade metamorphic rock with compositional gneissic banding.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => { const ox=x+(r%2?5:-2); return `<line x1="${ox-4.5}" y1="${y-1.5}" x2="${ox+4.5}" y2="${y+1.5}" stroke-width="1.6"/><line x1="${ox-1.5}" y1="${y+4}" x2="${ox+1.5}" y2="${y-4}" stroke-width="1.6"/>`; }), '#f5d0fe'),
            svgIntl: BOX([12,24,36,46].map((y,i)=>`<path d="M 4 ${y} Q 22 ${y-5} 40 ${y} T 76 ${y} T 116 ${y}" fill="none" stroke-width="${i%2?2.2:1.2}" stroke-dasharray="${i%2?'none':'10,5'}"/>`).join(''), '#f5d0fe'),
            tags: 'gnais paragnais ortognais gneiss metamorfic'
        },
        {
            id: 'lith_micasist', cat: 'metamorphic', differs: false, lithoKey: 'micasist',
            nameRo: 'Micașist / Șist cristalin', nameEn: 'Micaschist / Crystalline Schist',
            code: 'SR 3414 T.14 | IGR | FGDC 705',
            igrNoteRo: 'Exact ca în imaginea încărcată: liniuțe sinuoase/ondulate scurte, decalate pe foliație.',
            igrNoteEn: 'Matches uploaded IGR legend: staggered short wavy foliation strokes.',
            descRo: 'Rocă metamorfică regională cu șistozitate pronunțată, bogată în muscovit și biotit (± granat, staurolit).',
            descEn: 'Foliated regional metamorphic rock dominated by muscovite/biotite and quartz.',
            svgRo: BOX(gridPts(4, 4, (x, y, c, r) => { const ox=x+(r%2?6:-2); return `<path d="M ${ox-9} ${y+1} Q ${ox-4} ${y-4} ${ox} ${y} T ${ox+9} ${y-1}" fill="none" stroke-width="1.6"/>`; }), '#fbcfe8'),
            tags: 'micasist sist cristalin micaschist schist metamorfic'
        },
        {
            id: 'lith_filit', cat: 'metamorphic', differs: false, lithoKey: 'sist',
            nameRo: 'Filit / Șist sericito-cloritos', nameEn: 'Phyllite / Sericite-Chlorite Schist',
            code: 'SR 3414 T.14-20 | ISO 710',
            descRo: 'Rocă metamorfică de grad scăzut (faciesul șisturilor verzi) cu luciu mătăsos și foliație fină deasă.',
            descEn: 'Low-grade greenschist-facies foliated rock with fine silky sericitic sheen.',
            svgRo: BOX([10,18,26,34,42,48].map((y,i)=>`<path d="M 4 ${y} Q 16 ${y-2.5} 28 ${y} T 52 ${y} T 76 ${y} T 100 ${y} T 116 ${y}" fill="none" stroke-width="1.2"/>`).join(''), '#d1fae5'),
            tags: 'filit sericit clorit phyllite greenschist'
        },
        {
            id: 'lith_marmura', cat: 'metamorphic', differs: false, lithoKey: 'marmura',
            nameRo: 'Marmură (Calcar cristalin)', nameEn: 'Marble (Crystalline Limestone)',
            code: 'SR 3414 T.14-48 | IGR | FGDC 706',
            igrNoteRo: 'Exact ca în imaginea încărcată: zidărie regulată în blocuri (adesea cu fond roz/alb-cristalin sau linie dublă).',
            igrNoteEn: 'Matches uploaded IGR legend: crisp crystalline brickwork pattern.',
            descRo: 'Rocă carbonatică metamorfozată (recristalizare granoblastică a calcitului/dolomitului).',
            descEn: 'Metamorphosed carbonate rock composed of recrystallized calcite or dolomite.',
            svgRo: BOX(`<line x1="4" y1="16" x2="116" y2="16" stroke-width="1.6"/><line x1="4" y1="28" x2="116" y2="28" stroke-width="1.6"/><line x1="4" y1="40" x2="116" y2="40" stroke-width="1.6"/>${[22,50,78,104].map(x=>`<line x1="${x}" y1="4" x2="${x}" y2="16" stroke-width="1.6"/><line x1="${x-14}" y1="16" x2="${x-14}" y2="28" stroke-width="1.6"/><line x1="${x}" y1="28" x2="${x}" y2="40" stroke-width="1.6"/><line x1="${x-14}" y1="40" x2="${x-14}" y2="52" stroke-width="1.6"/>`).join('')}`, '#f1f5f9'),
            tags: 'marmura marble calcar cristalin metamorfic'
        },
        {
            id: 'lith_cuartit', cat: 'metamorphic', differs: true, lithoKey: 'cuartit',
            nameRo: 'Cuarțit', nameEn: 'Quartzite',
            code: 'SR 3414 T.14-12 | IGR | FGDC 702',
            igrNoteRo: 'Exact ca în imaginea încărcată: stippling fin dens de cuarț + variante cu benzi oblice/stratificație metamorfică.',
            igrNoteEn: 'Matches uploaded IGR legend: fine dense quartz stippling + oblique metamorphic banding variant.',
            diffNoteRo: 'IGR/SR 3414 combină punctarea densă cu benzi oblice; FGDC folosește puncte dense cu poligoane fine de recristalizare.',
            diffNoteEn: 'IGR/SR 3414 combines dense stippling with slanted bands; FGDC uses dense stippling/polygonal dots.',
            descRo: 'Rocă metamorfică foarte dură (>85% cuarț recristalizat), provenită din gresii cuarțoase.',
            descEn: 'Very hard metamorphic rock (>85% recrystallized quartz) derived from quartz sandstone.',
            svgRo: BOX(`<line x1="60" y1="4" x2="60" y2="52" stroke-width="1.4"/><line x1="4" y1="16" x2="60" y2="16" stroke-width="1.2"/><line x1="4" y1="28" x2="60" y2="28" stroke-width="1.2"/><line x1="4" y1="40" x2="60" y2="40" stroke-width="1.2"/><line x1="14" y1="4" x2="26" y2="16" stroke-width="1.2"/><line x1="36" y1="4" x2="48" y2="16" stroke-width="1.2"/><line x1="18" y1="16" x2="30" y2="28" stroke-width="1.2"/><line x1="40" y1="16" x2="52" y2="28" stroke-width="1.2"/><line x1="14" y1="28" x2="26" y2="40" stroke-width="1.2"/><line x1="36" y1="28" x2="48" y2="40" stroke-width="1.2"/>` + gridPts(10, 5, (x, y, c, r) => `<circle cx="${x+(r%2?2:0)}" cy="${y}" r="1.0"/>`), '#fefce8'),
            svgIntl: BOX(gridPts(9, 4, (x, y, c, r) => `<circle cx="${x+(r%2?3:0)}" cy="${y}" r="1.2"/>`) + `<path d="M 10 18 L 110 18 M 10 38 L 110 38" stroke-width="0.9" stroke-dasharray="6,6"/>`, '#fefce8'),
            tags: 'cuartit quartzite metamorfic cuart'
        },
        {
            id: 'lith_amfibolit', cat: 'metamorphic', differs: false, lithoKey: 'amfibolit',
            nameRo: 'Amfibolit', nameEn: 'Amphibolite',
            code: 'SR 3414 T.14-54 | ISO 710',
            descRo: 'Rocă metamorfică bazică (hornblendă + plagioclaz), simbolizată prin unghiuri/linii în V orientate pe foliație.',
            descEn: 'Mafic metamorphic rock (hornblende + plagioclase) shown by oriented chevron/wedge motifs.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<path d="M ${x-6+(r%2?4:0)} ${y} L ${x+(r%2?4:0)} ${y-5} L ${x+6+(r%2?4:0)} ${y} L ${x+(r%2?4:0)} ${y+5} Z" fill="none" stroke-width="1.4"/>`), '#a7f3d0'),
            tags: 'amfibolit amphibolite hornblenda bazic'
        },
        {
            id: 'lith_migmatit', cat: 'metamorphic', differs: false, lithoKey: 'gnais',
            nameRo: 'Migmatit (Ocular / Stromatitic)', nameEn: 'Migmatite (Augen / Stromatitic)',
            code: 'SR 3414 T.14-70 | FGDC 704',
            descRo: 'Rocă ultrametamorfică de anatexie parțială: cute ptigmatice ondulate + ochiuri/lentile feldspatice (leucosom).',
            descEn: 'High-grade partially melted metamorphic rock: ptygmatic folds and feldspar augen lenses.',
            svgRo: BOX([14,28,42].map((y,i)=>`<path d="M 4 ${y} C 22 ${y-8}, 34 ${y+8}, 54 ${y} S 86 ${y+8}, 116 ${y}" fill="none" stroke-width="1.6"/>`).join('') + `<ellipse cx="32" cy="21" rx="8" ry="3.5" fill="#ffffff" stroke-width="1.4"/><ellipse cx="82" cy="35" rx="8" ry="3.5" fill="#ffffff" stroke-width="1.4"/>`, '#e9d5ff'),
            tags: 'migmatit ocular stromatitic anatexie augen'
        },
        {
            id: 'lith_milonit', cat: 'metamorphic', differs: false, lithoKey: 'sist',
            nameRo: 'Milonit / Cataclazit (Metamorfism dinamic)', nameEn: 'Mylonite / Cataclasite (Dynamic)',
            code: 'SR 3414 T.13 | FGDC 707',
            descRo: 'Roci de forfecare pe zone de falie/șariaj: benzi laminate foarte strânse în jurul porfiroclastelor rotite.',
            descEn: 'Fault-zone shear rocks with tightly laminated foliation wrapping rotated porphyroclasts.',
            svgRo: BOX(`<path d="M 4 14 Q 34 10 60 14 T 116 14 M 4 22 Q 34 14 60 22 T 116 22 M 4 34 Q 34 42 60 34 T 116 34 M 4 42 Q 34 46 60 42 T 116 42" fill="none" stroke-width="1.3"/><ellipse cx="34" cy="28" rx="7" ry="4" fill="#ffffff" stroke-width="1.5"/><ellipse cx="86" cy="28" rx="6" ry="3.5" fill="#ffffff" stroke-width="1.5"/>`, '#e2e8f0'),
            tags: 'milonit cataclazit dinamic forfecare mylonite'
        },
        {
            id: 'lith_corneeana_skarn', cat: 'metamorphic', differs: false, lithoKey: 'cuartit',
            nameRo: 'Corneeană / Skarn (Aureolă de contact)', nameEn: 'Hornfels / Skarn (Contact Aureole)',
            code: 'SR 3414 T.15 | FGDC 730',
            descRo: 'Aureolă de metamorfism termic/metasomatic în jurul plutonilor: suprapunere de puncte/steluțe sau hașură fină.',
            descEn: 'Thermal contact metamorphism aureole (hornfels/skarn) around intrusive plutons.',
            svgRo: BOX(gridPts(5, 3, (x, y, c, r) => `<circle cx="${x+(r%2?4:0)}" cy="${y}" r="2.6" fill="none" stroke-width="1.3"/><circle cx="${x+(r%2?4:0)}" cy="${y}" r="0.9"/>`), '#fed7aa'),
            tags: 'corneeana skarn hornfels contact aureola termic'
        },

        // ---------------------------------------------------------------------
        // CAT 7: GEOMORFOLOGIE, HIDROGEOLOGIE & HARTA TOPO (SR 3414 T.18 & T.23)
        // ---------------------------------------------------------------------
        {
            id: 'geo_landslide_active', cat: 'geomorph', differs: false,
            nameRo: 'Alunecare de teren (activă) + Râpă de desprindere', nameEn: 'Active Landslide & Headscarp',
            code: 'SR 3414 T.18-24,25 | FGDC 17.01',
            descRo: 'Râpă semicirculară cu dinți/linii spre interior + corp de alunecare cu săgeți indicând direcția deplasării.',
            descEn: 'Arcuate hachured headscarp with arrows indicating direction of downslope mass movement.',
            svgRo: S(`<path d="M 22 22 C 36 8, 84 8, 98 22" fill="none" stroke="#92400e" stroke-width="2.4"/>${[32,46,60,74,88].map(x=>`<line x1="${x}" y1="${13+Math.abs(x-60)*0.15}" x2="${x}" y2="${22+Math.abs(x-60)*0.15}" stroke="#92400e" stroke-width="1.6"/>`).join('')}<line x1="60" y1="24" x2="60" y2="44" stroke="#92400e" stroke-width="2"/><polygon points="55,39 65,39 60,48" fill="#92400e"/><path d="M 32 34 Q 46 39 60 34 T 88 34" fill="none" stroke="#92400e" stroke-width="1.4" stroke-dasharray="4,3"/>`),
            svgIntl: S(`<path d="M 22 22 C 36 8, 84 8, 98 22" fill="none" stroke="#0f172a" stroke-width="2.4"/>${[32,46,60,74,88].map(x=>`<line x1="${x}" y1="${13+Math.abs(x-60)*0.15}" x2="${x}" y2="${22+Math.abs(x-60)*0.15}" stroke="#0f172a" stroke-width="1.6"/>`).join('')}<line x1="60" y1="24" x2="60" y2="44" stroke="#0f172a" stroke-width="2"/><polygon points="55,39 65,39 60,48" fill="#0f172a"/>`),
            tags: 'alunecare teren rapa desprindere landslide scarp'
        },
        {
            id: 'geo_doline', cat: 'geomorph', differs: false,
            nameRo: 'Dolină / Pâlnie carstică', nameEn: 'Doline / Karst Sinkhole',
            code: 'SR 3414 T.18-16 | FGDC 17.09',
            descRo: 'Depresiune carstică circulară în calcare/gipsuri, desenată cu contur închis și hașuri spre centru.',
            descEn: 'Closed circular karst depression with hachures pointing inward.',
            svgRo: S(`<circle cx="60" cy="28" r="15" fill="none" stroke="#0f172a" stroke-width="1.8"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${60+15*Math.cos(r)}" y1="${28+15*Math.sin(r)}" x2="${60+9*Math.cos(r)}" y2="${28+9*Math.sin(r)}" stroke="#0f172a" stroke-width="1.5"/>`;}).join('')}`),
            svgIntl: S(`<circle cx="60" cy="28" r="15" fill="none" stroke="#0f172a" stroke-width="1.8"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${60+15*Math.cos(r)}" y1="${28+15*Math.sin(r)}" x2="${60+9*Math.cos(r)}" y2="${28+9*Math.sin(r)}" stroke="#0f172a" stroke-width="1.5"/>`;}).join('')}`),
            tags: 'dolina carst sinkhole palnie karst'
        },
        {
            id: 'geo_cave', cat: 'geomorph', differs: false,
            nameRo: 'Peșteră / Aven', nameEn: 'Cave Entrance / Shaft',
            code: 'SR 3414 T.18-27 | FGDC',
            descRo: 'Intrare în cavitate carstică (arc semicircular cu baza orizontală); avenul este marcat prin cerc/triunghi inversat.',
            descEn: 'Arch-shaped cave portal symbol.',
            svgRo: S(`<path d="M 42 40 L 42 26 A 18 18 0 0 1 78 26 L 78 40" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.4"/><line x1="34" y1="40" x2="86" y2="40" stroke="#0f172a" stroke-width="2.4"/>`),
            svgIntl: S(`<path d="M 42 40 L 42 26 A 18 18 0 0 1 78 26 L 78 40" fill="#0f172a" stroke="#0f172a" stroke-width="2.4"/><line x1="34" y1="40" x2="86" y2="40" stroke="#0f172a" stroke-width="2.4"/>`),
            tags: 'pestera aven cave carst'
        },
        {
            id: 'geo_alluvial_fan', cat: 'geomorph', differs: false,
            nameRo: 'Con de dejecție / Grohotiș', nameEn: 'Alluvial Fan / Talus Cone',
            code: 'SR 3414 T.18-2 | FGDC 17.04',
            descRo: 'Acumulare în evantai la baza versanților sau la ieșirea torenților (linii radiare punctate).',
            descEn: 'Fan-shaped alluvial or talus accumulation at slope base shown by radiating rays.',
            svgRo: S(`<path d="M 60 10 L 24 44 A 48 48 0 0 0 96 44 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.6" stroke-dasharray="5,3"/><line x1="60" y1="10" x2="42" y2="46" stroke="#92400e" stroke-width="1.3"/><line x1="60" y1="10" x2="60" y2="48" stroke="#92400e" stroke-width="1.3"/><line x1="60" y1="10" x2="78" y2="46" stroke="#92400e" stroke-width="1.3"/>`),
            svgIntl: S(`<path d="M 60 10 L 24 44 A 48 48 0 0 0 96 44 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/><line x1="60" y1="10" x2="42" y2="46" stroke="#0f172a" stroke-width="1.3"/><line x1="60" y1="10" x2="60" y2="48" stroke="#0f172a" stroke-width="1.3"/><line x1="60" y1="10" x2="78" y2="46" stroke="#0f172a" stroke-width="1.3"/>`),
            tags: 'con dejectie grohotis alluvial fan talus'
        },
        {
            id: 'geo_terrace', cat: 'geomorph', differs: false,
            nameRo: 'Terasă fluvială (T1 – T8)', nameEn: 'Fluvial Terrace Scarp (T1–T8)',
            code: 'SR 3414 T.18-34 | FGDC 17.07',
            descRo: 'Fruntea de terasă fluvială cu liniuțe orientate spre lunca inferioară și indicele treptei (T1, T2...).',
            descEn: 'Fluvial terrace riser marked with hachures pointing downslope and terrace level index.',
            svgRo: S(`<line x1="12" y1="26" x2="108" y2="26" stroke="#0f172a" stroke-width="2"/>${[22,36,50,64,78,92].map(x=>`<line x1="${x}" y1="26" x2="${x}" y2="36" stroke="#0f172a" stroke-width="1.5"/>`).join('')}<text x="60" y="19" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">T₂</text>`),
            svgIntl: S(`<line x1="12" y1="26" x2="108" y2="26" stroke="#0f172a" stroke-width="2"/>${[22,36,50,64,78,92].map(x=>`<line x1="${x}" y1="26" x2="${x}" y2="36" stroke="#0f172a" stroke-width="1.5"/>`).join('')}<text x="60" y="19" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">Qt₂</text>`),
            tags: 'terasa fluviala cuaternar terrace T1 T2'
        },
        {
            id: 'geo_spring_cold', cat: 'geomorph', differs: false,
            nameRo: 'Izvor (rece / mineral / termal)', nameEn: 'Spring (Cold / Mineral / Thermal)',
            code: 'SR 3414 T.23-1..6 | FGDC 30.01',
            descRo: 'Cerc albastru cu coadă ondulată de curgere (simplu = izvor rece; cu "M" / linie dublă = mineral; roșu / "T" = termal).',
            descEn: 'Blue circle with wavy outflow tail (plain = cold; M = mineral; red/T = thermal).',
            svgRo: S(`<circle cx="32" cy="28" r="6" fill="#0284c7" stroke="#0369a1" stroke-width="1.5"/><path d="M 38 28 Q 45 21 52 28 T 66 28" fill="none" stroke="#0284c7" stroke-width="2"/><circle cx="82" cy="28" r="6" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/><path d="M 88 28 Q 95 21 102 28 T 112 28" fill="none" stroke="#dc2626" stroke-width="2"/><text x="82" y="16" text-anchor="middle" font-family="Arial" font-size="9" font-weight="bold" fill="#dc2626">T</text>`),
            svgIntl: S(`<circle cx="32" cy="28" r="6" fill="none" stroke="#0284c7" stroke-width="2"/><path d="M 38 28 Q 45 21 52 28 T 66 28" fill="none" stroke="#0284c7" stroke-width="2"/><circle cx="82" cy="28" r="6" fill="#dc2626"/><path d="M 88 28 Q 95 21 102 28 T 112 28" fill="none" stroke="#dc2626" stroke-width="2"/>`),
            tags: 'izvor hidrogeologie mineral termal spring'
        },
        {
            id: 'geo_stream_contour', cat: 'geomorph', differs: false,
            nameRo: 'Curs de apă (Pârâu) & Curbe de nivel', nameEn: 'Stream / River & Topographic Contours',
            code: 'Topo / SR 3414 | FGDC',
            descRo: 'Rețea hidrografică (linie sinuoasă albastră cu săgeată de curgere) și curbe de nivel (maro — groasă principală, subțire secundară).',
            descEn: 'Blue stream line with flow arrow and brown index/intermediate topographic contour lines.',
            svgRo: S(`<path d="M 10 18 Q 35 11 60 18 T 110 18" fill="none" stroke="#1d4ed8" stroke-width="2.5"/><polygon points="94,14 106,18 94,22" fill="#1d4ed8"/><path d="M 10 34 Q 35 28 60 34 T 110 34" fill="none" stroke="#78350f" stroke-width="2"/><path d="M 10 44 Q 35 38 60 44 T 110 44" fill="none" stroke="#78350f" stroke-width="1" opacity="0.7"/><text x="60" y="32" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="bold" fill="#78350f">250m</text>`),
            svgIntl: S(`<path d="M 10 18 Q 35 11 60 18 T 110 18" fill="none" stroke="#1d4ed8" stroke-width="2.5"/><polygon points="94,14 106,18 94,22" fill="#1d4ed8"/><path d="M 10 34 Q 35 28 60 34 T 110 34" fill="none" stroke="#78350f" stroke-width="2"/><path d="M 10 44 Q 35 38 60 44 T 110 44" fill="none" stroke="#78350f" stroke-width="1" opacity="0.7"/><text x="60" y="32" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="bold" fill="#78350f">250m</text>`),
            tags: 'parau rau curba nivel hidro topografie stream contour'
        },
        {
            id: 'geo_section_line', cat: 'geomorph', differs: false,
            nameRo: 'Traseu secțiune geologică (A — A\')', nameEn: 'Geological Cross-Section Line (A — A\')',
            code: 'SR 3414 | IGR | FGDC 31.01',
            descRo: 'Linie linie-punct cu capete marcate prin bare roșii/negre și litere majuscule (A–A\', B–B\').',
            descEn: 'Dash-dot line with bold end bars and capital letters marking the cross-section profile trace.',
            svgRo: S(`<line x1="18" y1="30" x2="102" y2="30" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="14,5,3,5"/><line x1="18" y1="20" x2="18" y2="40" stroke="#dc2626" stroke-width="2.8"/><line x1="102" y1="20" x2="102" y2="40" stroke="#dc2626" stroke-width="2.8"/><text x="18" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">A</text><text x="102" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">A'</text>`),
            svgIntl: S(`<line x1="18" y1="30" x2="102" y2="30" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="14,5,3,5"/><line x1="18" y1="20" x2="18" y2="40" stroke="#0f172a" stroke-width="2.8"/><line x1="102" y1="20" x2="102" y2="40" stroke="#0f172a" stroke-width="2.8"/><text x="18" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">A</text><text x="102" y="16" text-anchor="middle" font-family="Arial" font-size="12" font-weight="bold" fill="#0f172a">A'</text>`),
            tags: 'sectiune profil traseu A-A cross section line'
        },
        {
            id: 'geo_escarpment', cat: 'geomorph', differs: false,
            nameRo: 'Mal abrupt / Cornișă / Frunte de cuestă', nameEn: 'Escarpment / Cliff / Cuesta Scarp',
            code: 'SR 3414 T.18-13 | FGDC 17.02',
            descRo: 'Abrupt structural sau litologic cu dinți triunghiulari/liniuțe dense orientate spre baza versantului.',
            descEn: 'Steep bedrock cliff or cuesta scarp marked by hachures pointing downslope.',
            svgRo: S(`<path d="M 10 24 Q 60 18 110 24" fill="none" stroke="#0f172a" stroke-width="2.4"/>${[18,30,42,54,66,78,90,102].map(x=>`<polygon points="${x-3},22 ${x+3},22 ${x},35" fill="#0f172a"/>`).join('')}`),
            svgIntl: S(`<path d="M 10 24 Q 60 18 110 24" fill="none" stroke="#0f172a" stroke-width="2.4"/>${[18,30,42,54,66,78,90,102].map(x=>`<line x1="${x}" y1="22" x2="${x}" y2="35" stroke="#0f172a" stroke-width="1.8"/>`).join('')}`),
            tags: 'mal abrupt cornisa cuesta escarpment cliff'
        },
        {
            id: 'geo_oil_mud_volcano', cat: 'geomorph', differs: false,
            nameRo: 'Ivire naturală petrol/gaze & Vulcan noroios', nameEn: 'Oil/Gas Seep & Mud Volcano',
            code: 'SR 3414 T.23-10..14 | IGR',
            descRo: 'Manifestări naturale de hidrocarburi și vulcani noroioși (ex. Pâclele Mari/Mici — Buzău).',
            descEn: 'Natural oil/gas seepage and mud volcano vents.',
            svgRo: S(`<polygon points="38,42 50,18 62,42" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M 50 18 Q 44 10 52 7 Q 58 10 50 18" fill="#0f172a"/><circle cx="88" cy="30" r="8" fill="#0f172a"/><path d="M 88 22 L 88 11 M 83 15 L 88 10 L 93 15" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            svgIntl: S(`<polygon points="38,42 50,18 62,42" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><circle cx="88" cy="30" r="8" fill="#0f172a"/><text x="88" y="16" text-anchor="middle" font-family="Arial" font-size="9" font-weight="bold" fill="#0f172a">SEEP</text>`),
            tags: 'vulcan noroios paclele ivire petrol gaze mud volcano seep'
        },

        // ---------------------------------------------------------------------
        // CAT 8: PALEONTOLOGIE & FOSILE (SR 3414 T.6 + FGDC)
        // ---------------------------------------------------------------------
        {
            id: 'paleo_generic', cat: 'paleo', differs: false,
            nameRo: 'Punct fosilifer (nedeterminat / general)', nameEn: 'Fossil Locality (General)',
            code: 'SR 3414 T.6-1 | FGDC 31.08',
            descRo: 'Punct de colectare fosile macro/micro-paleontologice (simbolul spiralat de amonit / cochilie).',
            descEn: 'Fossil collection locality marked by spiral ammonite/shell symbol.',
            svgRo: S(`<path d="M 60 28 m -2 0 a 2 2 0 1 0 4 0 a 5 5 0 1 0 -10 0 a 9 9 0 1 0 18 0 a 13 13 0 1 0 -26 0" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>`),
            svgIntl: S(`<path d="M 60 28 m -2 0 a 2 2 0 1 0 4 0 a 5 5 0 1 0 -10 0 a 9 9 0 1 0 18 0 a 13 13 0 1 0 -26 0" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>`),
            tags: 'fosile punct fosilifer amonit fossil locality'
        },
        {
            id: 'paleo_marine_inv', cat: 'paleo', differs: false,
            nameRo: 'Nevertebrate marine (Bivalve / Gasteropode / Amoniți)', nameEn: 'Marine Invertebrates (Shells)',
            code: 'SR 3414 T.6-3 | ISO 710',
            descRo: 'Asociație fosilă marină (moluște, brahiopode, cefalopode) indicând facies marin normal.',
            descEn: 'Marine invertebrate fauna (bivalves, gastropods, cephalopods) indicating marine facies.',
            svgRo: S(`<path d="M 42 38 Q 60 12 78 38 Z" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="38" x2="60" y2="17" stroke="#0f172a" stroke-width="1.4"/><line x1="60" y1="38" x2="50" y2="21" stroke="#0f172a" stroke-width="1.4"/><line x1="60" y1="38" x2="70" y2="21" stroke="#0f172a" stroke-width="1.4"/>`),
            svgIntl: S(`<path d="M 42 38 Q 60 12 78 38 Z" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="38" x2="60" y2="17" stroke="#0f172a" stroke-width="1.4"/><line x1="60" y1="38" x2="50" y2="21" stroke="#0f172a" stroke-width="1.4"/><line x1="60" y1="38" x2="70" y2="21" stroke="#0f172a" stroke-width="1.4"/>`),
            tags: 'nevertebrate marine bivalve moluste cochilii shells'
        },
        {
            id: 'paleo_flora', cat: 'paleo', differs: false,
            nameRo: 'Floră fosilă (Plante / Frunze)', nameEn: 'Fossil Flora (Plant Remains)',
            code: 'SR 3414 T.6-6 | ISO 710',
            descRo: 'Resturi vegetale fosile (frunze, tulpini, trunchiuri silicifiate) indicând medii continentale/deltaice.',
            descEn: 'Fossil leaf and plant impressions indicating continental or deltaic environments.',
            svgRo: S(`<path d="M 60 44 C 44 34, 44 16, 60 10 C 76 16, 76 34, 60 44 Z" fill="#dcfce7" stroke="#166534" stroke-width="2"/><line x1="60" y1="48" x2="60" y2="12" stroke="#166534" stroke-width="1.8"/><line x1="60" y1="28" x2="51" y2="22" stroke="#166534" stroke-width="1.3"/><line x1="60" y1="28" x2="69" y2="22" stroke="#166534" stroke-width="1.3"/>`),
            svgIntl: S(`<path d="M 60 44 C 44 34, 44 16, 60 10 C 76 16, 76 34, 60 44 Z" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="48" x2="60" y2="12" stroke="#0f172a" stroke-width="1.8"/>`),
            tags: 'flora fosila plante frunze plant fossil'
        },
        {
            id: 'paleo_microfauna', cat: 'paleo', differs: false,
            nameRo: 'Microfaună / Foraminifere / Nannoplancton', nameEn: 'Microfauna / Foraminifera',
            code: 'SR 3414 T.6-8 | IGR',
            descRo: 'Punct de probare micropaleontologică (foraminifere planctonice/bentonice, ostracode, radiolarii).',
            descEn: 'Micropaleontological sample site (foraminifera, ostracods, calcareous nannoplankton).',
            svgRo: S(`<circle cx="60" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="49" cy="28" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="71" cy="28" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="60" cy="17" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="60" cy="39" r="4" fill="none" stroke="#0f172a" stroke-width="1.6"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="49" cy="28" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="71" cy="28" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/><circle cx="60" cy="17" r="5" fill="none" stroke="#0f172a" stroke-width="1.6"/>`),
            tags: 'foraminifere microfauna nannoplancton globigerine'
        },
        {
            id: 'paleo_vertebrates', cat: 'paleo', differs: false,
            nameRo: 'Vertebrate fosile', nameEn: 'Vertebrate Fossils',
            code: 'SR 3414 T.6-2 | IGR',
            descRo: 'Punct fosilifer cu resturi osoase sau dinți de vertebrate (mamifere, reptile, pești — ex. Hațeg).',
            descEn: 'Vertebrate bone/tooth fossil site (mammals, dinosaurs, fish).',
            svgRo: S(`<line x1="34" y1="28" x2="86" y2="28" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="23" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="33" cy="33" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="87" cy="23" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="87" cy="33" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            svgIntl: S(`<line x1="34" y1="28" x2="86" y2="28" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="23" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="33" cy="33" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="87" cy="23" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="87" cy="33" r="4.5" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            tags: 'vertebrate oase dinozauri hateg vertebrate fossil'
        },
        {
            id: 'paleo_lumachelle', cat: 'paleo', differs: false,
            nameRo: 'Nivel lumașelic / Concrețiuni', nameEn: 'Lumachelle / Coquina / Concretions',
            code: 'SR 3414 T.6-11,13',
            descRo: 'Banc bogat în fragmente cochilifere (lumașel) sau concrețiuni diagenetice (siderit, silex, carbonat).',
            descEn: 'Shell-hash bed (coquina/lumachelle) or diagenetic concretion horizon.',
            svgRo: S(`<path d="M 22 30 A 7 7 0 0 1 36 30 M 44 26 A 7 7 0 0 1 58 26 M 66 32 A 7 7 0 0 1 80 32 M 88 26 A 7 7 0 0 1 102 26" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            svgIntl: S(`<path d="M 22 30 A 7 7 0 0 1 36 30 M 44 26 A 7 7 0 0 1 58 26 M 66 32 A 7 7 0 0 1 80 32 M 88 26 A 7 7 0 0 1 102 26" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            tags: 'lumasel cochilifer concretiuni coquina'
        },

        // ---------------------------------------------------------------------
        // CAT 9: FORAJE, SONDE, MINERIT & GEOLOGIE TEHNICĂ (SR 3414 T.22-29)
        // ---------------------------------------------------------------------
        {
            id: 'tech_borehole', cat: 'technical', differs: false,
            nameRo: 'Foraj geologic / de cartare (F1)', nameEn: 'Geological Borehole / Drillhole',
            code: 'SR 3414 T.24-1 | FGDC 19.05',
            descRo: 'Cerc cu punct central și indicativul forajului (cota + adâncimea finală în metri).',
            descEn: 'Circle with center dot and borehole ID (elevation / total depth).',
            svgRo: S(`<circle cx="48" cy="28" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><circle cx="48" cy="28" r="3" fill="#0f172a"/><text x="65" y="25" font-family="monospace" font-size="11" font-weight="bold" fill="#0f172a">F1</text><text x="65" y="38" font-family="monospace" font-size="9.5" fill="#475569">-420m</text>`),
            svgIntl: S(`<circle cx="48" cy="28" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><circle cx="48" cy="28" r="3" fill="#0f172a"/><text x="65" y="25" font-family="monospace" font-size="11" font-weight="bold" fill="#0f172a">BH-1</text><text x="65" y="38" font-family="monospace" font-size="9.5" fill="#475569">420m</text>`),
            tags: 'foraj borehole drillhole sonda cartare'
        },
        {
            id: 'tech_oil_well', cat: 'technical', differs: false,
            nameRo: 'Sondă de petrol / gaze (productivă vs. sterilă)', nameEn: 'Oil / Gas Well (Producing vs. Dry)',
            code: 'SR 3414 T.24-12..18 | FGDC 19.05.17',
            descRo: 'Cerc negru plin = sondă de țiței; cerc cu raze = gaze naturale; cerc tăiat cu 4 brațe = sondă sterilă (uscată).',
            descEn: 'Solid black circle = oil well; circle with rays = gas well; circle with 4 tick bars = dry hole.',
            svgRo: S(`<circle cx="28" cy="28" r="8" fill="#0f172a"/><text x="28" y="48" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Petrol</text><circle cx="60" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="15" x2="60" y2="21" stroke="#0f172a" stroke-width="1.8"/><line x1="60" y1="35" x2="60" y2="41" stroke="#0f172a" stroke-width="1.8"/><line x1="47" y1="28" x2="53" y2="28" stroke="#0f172a" stroke-width="1.8"/><line x1="67" y1="28" x2="73" y2="28" stroke="#0f172a" stroke-width="1.8"/><text x="60" y="50" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Gaze</text><circle cx="94" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="84" y1="18" x2="104" y2="38" stroke="#0f172a" stroke-width="1.8"/><line x1="104" y1="18" x2="84" y2="38" stroke="#0f172a" stroke-width="1.8"/><text x="94" y="50" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Steril</text>`),
            svgIntl: S(`<circle cx="28" cy="28" r="8" fill="#0f172a"/><text x="28" y="48" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Oil</text><circle cx="60" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="15" x2="60" y2="21" stroke="#0f172a" stroke-width="1.8"/><line x1="60" y1="35" x2="60" y2="41" stroke="#0f172a" stroke-width="1.8"/><line x1="47" y1="28" x2="53" y2="28" stroke="#0f172a" stroke-width="1.8"/><line x1="67" y1="28" x2="73" y2="28" stroke="#0f172a" stroke-width="1.8"/><text x="60" y="50" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Gas</text><circle cx="94" cy="28" r="7" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="84" y1="18" x2="104" y2="38" stroke="#0f172a" stroke-width="1.8"/><line x1="104" y1="18" x2="84" y2="38" stroke="#0f172a" stroke-width="1.8"/><text x="94" y="50" text-anchor="middle" font-family="Arial" font-size="8.5" fill="#334155">Dry</text>`),
            tags: 'sonda petrol gaze steril oil gas well dry hole'
        },
        {
            id: 'tech_water_well', cat: 'technical', differs: false,
            nameRo: 'Foraj hidrogeologic / Piezometru', nameEn: 'Water Well / Piezometer',
            code: 'SR 3414 T.24-8 | FGDC 30.05',
            descRo: 'Foraj de alimentare cu apă sau observație hidrogeologică (cerc albastru cu bară / nivel piezometric).',
            descEn: 'Hydrogeologic water well or piezometer (blue circle with water-level indicator).',
            svgRo: S(`<circle cx="60" cy="28" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/><path d="M 50 28 L 70 28 A 10 10 0 0 1 50 28 Z" fill="#0284c7"/>`),
            svgIntl: S(`<circle cx="60" cy="28" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/><path d="M 50 28 L 70 28 A 10 10 0 0 1 50 28 Z" fill="#0284c7"/>`),
            tags: 'foraj hidrogeologic piezometru apa water well'
        },
        {
            id: 'tech_geotech_cpt', cat: 'technical', differs: false,
            nameRo: 'Foraj geotehnic / Penetrare (SPT / CPT)', nameEn: 'Geotechnical Borehole / CPT',
            code: 'SR 3414 T.25-1..4',
            descRo: 'Punct de investigație geotehnică pentru fundații, stabilitatea versanților și încercări in-situ.',
            descEn: 'Geotechnical investigation borehole or cone penetration test point.',
            svgRo: S(`<circle cx="44" cy="28" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><line x1="44" y1="19" x2="44" y2="37" stroke="#0f172a" stroke-width="1.8"/><line x1="35" y1="28" x2="53" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="74,20 88,20 81,38" fill="none" stroke="#0f172a" stroke-width="2"/><text x="81" y="49" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#334155">CPT</text>`),
            svgIntl: S(`<circle cx="44" cy="28" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><line x1="44" y1="19" x2="44" y2="37" stroke="#0f172a" stroke-width="1.8"/><line x1="35" y1="28" x2="53" y2="28" stroke="#0f172a" stroke-width="1.8"/><polygon points="74,20 88,20 81,38" fill="none" stroke="#0f172a" stroke-width="2"/>`),
            tags: 'geotehnic penetrare SPT CPT foraj fundatii'
        },
        {
            id: 'tech_quarry_mine', cat: 'technical', differs: false,
            nameRo: 'Carieră / Exploatare la zi & Mină / Galerie', nameEn: 'Quarry / Open Pit & Mine / Adit',
            code: 'SR 3414 T.24-30..36 | FGDC 19.01',
            descRo: 'Ciocane încrucișate (carieră / exploatare minieră) și simbol de gură de galerie minieră (adit).',
            descEn: 'Crossed pick-and-hammer symbol for quarry/mine and Y-portal symbol for mine adit.',
            svgRo: S(`<line x1="26" y1="38" x2="48" y2="16" stroke="#0f172a" stroke-width="2.4"/><line x1="48" y1="38" x2="26" y2="16" stroke="#0f172a" stroke-width="2.4"/><line x1="22" y1="20" x2="30" y2="12" stroke="#0f172a" stroke-width="3.5"/><line x1="44" y1="12" x2="52" y2="20" stroke="#0f172a" stroke-width="3.5"/><path d="M 74 28 L 92 28 M 92 28 L 100 18 M 92 28 L 100 38" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>`),
            svgIntl: S(`<line x1="26" y1="38" x2="48" y2="16" stroke="#0f172a" stroke-width="2.4"/><line x1="48" y1="38" x2="26" y2="16" stroke="#0f172a" stroke-width="2.4"/><line x1="22" y1="20" x2="30" y2="12" stroke="#0f172a" stroke-width="3.5"/><line x1="44" y1="12" x2="52" y2="20" stroke="#0f172a" stroke-width="3.5"/><path d="M 74 28 L 92 28 M 92 28 L 100 18 M 92 28 L 100 38" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>`),
            tags: 'cariera mina galerie exploatare quarry mine adit'
        },
        {
            id: 'tech_outcrop_sample', cat: 'technical', differs: false,
            nameRo: 'Punct de observație / Afloriment / Probă', nameEn: 'Observation Point / Outcrop / Sample',
            code: 'SR 3414 T.24 | FGDC 31.05',
            descRo: 'Stație de cartare pe teren (triunghi sau cerc cu număr de afloriment / probă petrografică).',
            descEn: 'Field mapping station, outcrop observation, or rock sample location.',
            svgRo: S(`<polygon points="48,14 36,38 60,38" fill="#fef08a" stroke="#0f172a" stroke-width="2"/><circle cx="48" cy="30" r="2" fill="#0f172a"/><text x="68" y="34" font-family="monospace" font-size="12" font-weight="bold" fill="#0f172a">P-14</text>`),
            svgIntl: S(`<polygon points="48,14 36,38 60,38" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><circle cx="48" cy="30" r="2" fill="#0f172a"/><text x="68" y="34" font-family="monospace" font-size="12" font-weight="bold" fill="#0f172a">S-14</text>`),
            tags: 'afloriment punct observatie proba outcrop sample'
        },
        {
            id: 'tech_ore_mineralization', cat: 'technical', differs: false,
            nameRo: 'Zăcământ / Mineralizație (Au, Cu, Pb-Zn, Fe)', nameEn: 'Ore Deposit / Mineralization',
            code: 'SR 3414 T.19-21 | FGDC 19.04',
            descRo: 'Indicare mineralizație metaliferă cu simbolul chimic al elementului util și forma corpului (filon/impregnație).',
            descEn: 'Metallic ore occurrence labeled with chemical element symbols (Au, Cu, Pb-Zn, Fe).',
            svgRo: S(`<polygon points="42,12 58,28 42,44 26,28" fill="#fef08a" stroke="#b45309" stroke-width="2.2"/><text x="42" y="32" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#92400e">Au</text><rect x="68" y="16" width="34" height="24" rx="4" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/><text x="85" y="32" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="bold" fill="#991b1b">Cu-Pb</text>`),
            svgIntl: S(`<polygon points="42,12 58,28 42,44 26,28" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/><text x="42" y="32" text-anchor="middle" font-family="Arial" font-size="11" font-weight="bold" fill="#0f172a">Au</text><rect x="68" y="16" width="34" height="24" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/><text x="85" y="32" text-anchor="middle" font-family="Arial" font-size="10.5" font-weight="bold" fill="#0f172a">Cu-Pb</text>`),
            tags: 'zacamant mineralizatie aur cupru plumb zinc ore deposit'
        },
        {
            id: 'tech_subsidence_suffosion', cat: 'technical', differs: false,
            nameRo: 'Tasare / Sufoziune / Zonă instabilă (Geotehnic)', nameEn: 'Subsidence / Suffosion / Unstable Ground',
            code: 'SR 3414 T.27-1..6',
            descRo: 'Procese geodinamice cu risc pentru construcții (tasări în loess, prăbușiri miniere, sufoziune).',
            descEn: 'Engineering-geology hazard zone (loess collapse, mine subsidence, piping/suffosion).',
            svgRo: S(`<rect x="14" y="14" width="92" height="28" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="36" y1="18" x2="36" y2="34" stroke="#dc2626" stroke-width="2"/><polygon points="32,31 40,31 36,38" fill="#dc2626"/><line x1="60" y1="18" x2="60" y2="34" stroke="#dc2626" stroke-width="2"/><polygon points="56,31 64,31 60,38" fill="#dc2626"/><line x1="84" y1="18" x2="84" y2="34" stroke="#dc2626" stroke-width="2"/><polygon points="80,31 88,31 84,38" fill="#dc2626"/>`),
            svgIntl: S(`<rect x="14" y="14" width="92" height="28" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5,3"/><line x1="36" y1="18" x2="36" y2="34" stroke="#0f172a" stroke-width="2"/><polygon points="32,31 40,31 36,38" fill="#0f172a"/><line x1="84" y1="18" x2="84" y2="34" stroke="#0f172a" stroke-width="2"/><polygon points="80,31 88,31 84,38" fill="#0f172a"/>`),
            tags: 'tasare sufoziune geotehnic instabil subsidence hazard'
        },

        // ---------------------------------------------------------------------
        // CAT 10: INDICI CRONOSTRATIGRAFICI & DE MINERALE (SR 3414 T.2 & T.10)
        // ---------------------------------------------------------------------
        {
            id: 'idx_age_q_n', cat: 'indices', differs: true,
            nameRo: 'Indici Cuaternar & Neogen Paratethys (SR 3414)', nameEn: 'Quaternary & Paratethys Neogene Indices',
            code: 'SR 3414 T.2 | IGR',
            diffNoteRo: 'SR 3414 / IGR folosește etajele Paratethys: qh (Holocen), qp (Pleistocen), ro (Romanian), dc (Dacian), pn (Ponțian), me (Meoțian), sm (Sarmațian), bd (Badenian).',
            diffNoteEn: 'SR 3414 / IGR uses Paratethys stages (ro, dc, pn, me, sm, bd) instead of Mediterranean ICS codes.',
            descRo: 'Indici oficiali de vârstă pentru formațiunile cenozoice tinere de pe hărțile IGR din România.',
            descEn: 'Official Romanian IGR map indices for Quaternary and Paratethys Neogene formations.',
            svgRo: BADGE('Q • N₂ • sm', 'qh, qp, ro, dc, pn, me, sm, bd', '#fef9c3', '#ca8a04', '#713f12'),
            svgIntl: BADGE('Q • N₂ • N₁', 'ICS: Qh, Qp, Pli, Mio', '#fef08a', '#0f172a', '#0f172a'),
            tags: 'indici varsta cuaternar neogen paratethys sarmatian badenian dacian pontian'
        },
        {
            id: 'idx_age_pg_mz', cat: 'indices', differs: false,
            nameRo: 'Indici Paleogen & Mezozoic (Pg, K, J, T)', nameEn: 'Paleogene & Mesozoic Indices (Pg, K, J, T)',
            code: 'SR 3414 T.2 | IGR | ICS',
            descRo: 'Pg (Paleogen: Pc, E, Ol), K (Cretacic: K₁, K₂), J (Jurasic: J₁, J₂, J₃), T (Triasic: T₁, T₂, T₃).',
            descEn: 'Standard system indices: Pg (Paleogene), K (Cretaceous), J (Jurassic), T (Triassic).',
            svgRo: BADGE('Pg • K • J • T', 'K₁–K₂, J₁–J₃, T₁–T₃', '#dcfce7', '#15803d', '#14532d'),
            svgIntl: BADGE('Pg • K • J • T', 'ICS / CGMW Standard', '#dcfce7', '#0f172a', '#0f172a'),
            tags: 'indici paleogen cretacic jurasic triasic Pg K J T'
        },
        {
            id: 'idx_age_pz_pc', cat: 'indices', differs: false,
            nameRo: 'Indici Paleozoic & Precambrian (Pz, Pt, A)', nameEn: 'Paleozoic & Precambrian Indices (Pz, Pt, A)',
            code: 'SR 3414 T.2 | IGR | ICS',
            descRo: 'P (Permian), C (Carbonifer), D (Devonian), S (Silurian), O (Ordovician), ∈ (Cambrian), Pt (Proterozoic), A (Arhean).',
            descEn: 'Standard Paleozoic (P, C, D, S, O, ∈) and Precambrian (Pt, A) map symbols.',
            svgRo: BADGE('Pz • Pt • A', 'P, C, D, S, O, ∈, PC', '#fce7f3', '#be185d', '#831843'),
            svgIntl: BADGE('Pz • Pt • A', 'ICS / CGMW Standard', '#fce7f3', '#0f172a', '#0f172a'),
            tags: 'indici paleozoic precambrian permian carbonifer devonian silurian cambrian'
        },
        {
            id: 'idx_minerals_felsic', cat: 'indices', differs: false,
            nameRo: 'Indici Minerale Felsice (SR 3414 T.10)', nameEn: 'Felsic Mineral Indices (SR 3414 T.10)',
            code: 'SR 3414 T.10 | IGR',
            descRo: 'q = cuarț, kf/or = feldspat potasic/ortoză, pg/ab = plagioclaz/albit, mu = muscovit, ca = calcit, do = dolomit.',
            descEn: 'Standard petrographic abbreviations: q (quartz), kf (K-feldspar), pg (plagioclase), mu (muscovite), ca (calcite).',
            svgRo: BADGE('q • pg • kf', 'mu, ca, do, gp, hl', '#eff6ff', '#1d4ed8', '#1e3a8a'),
            svgIntl: BADGE('Qz • Pl • Kfs', 'Ms, Cal, Dol (Whitney & Evans)', '#eff6ff', '#0f172a', '#0f172a'),
            tags: 'indici minerale cuart feldspat plagioclaz muscovit calcit'
        },
        {
            id: 'idx_minerals_mafic', cat: 'indices', differs: true,
            nameRo: 'Indici Minerale Mafice & Metamorfice (SR 3414 T.10)', nameEn: 'Mafic & Metamorphic Mineral Indices',
            code: 'SR 3414 T.10 | IMA / Whitney-Evans',
            diffNoteRo: 'SR 3414 folosește abrevieri cu litere mici (bi, hb, px, ol, gr, st, di, si); internațional (Whitney & Evans 2010 / IMA) folosește majusculă inițială (Bt, Hbl, Px, Ol, Grt, St, Ky, Sil).',
            diffNoteEn: 'SR 3414 uses lowercase codes (bi, hb, gr, st, di, si); IMA/Whitney-Evans uses capitalized codes (Bt, Hbl, Grt, St, Ky, Sil).',
            descRo: 'bi = biotit, hb = hornblendă, px = piroxen, ol = olivină, gr = granat, st = staurolit, di = disten (kianit), si = sillimanit.',
            descEn: 'Key rock-forming and index metamorphic mineral abbreviations.',
            svgRo: BADGE('bi • hb • gr', 'px, ol, st, di, si, py, mt', '#f3e8ff', '#7e22ce', '#581c87'),
            svgIntl: BADGE('Bt • Hbl • Grt', 'Px, Ol, St, Ky, Sil, Py, Mag', '#f3e8ff', '#0f172a', '#0f172a'),
            tags: 'indici minerale biotit hornblenda granat staurolit disten sillimanit'
        },
        {
            id: 'idx_greek_igneous', cat: 'indices', differs: true,
            nameRo: 'Tabel Indici Grecești Roci Magmatice (SR 3414 T.9)', nameEn: 'Greek Letter Igneous Rock Indices',
            code: 'SR 3414 T.9 | IGR',
            diffNoteRo: 'Sistemul de litere grecești este definitoriu pentru cartografia geologică europeană / IGR; hărțile USGS folosesc coduri alfanumerice (ex. Kgr, Tba).',
            diffNoteEn: 'Greek letters define European/IGR igneous cartography; USGS uses alphanumeric age+rock codes (Kgr, Tba).',
            descRo: 'γ granit • γδ granodiorit • ξ sienit • δ diorit • ω gabbro • π peridotit • ρ riolit • ϑa dacit • α andezit • β bazalt • ε pegmatit.',
            descEn: 'γ granite, γδ granodiorite, ξ syenite, δ diorite, ω gabbro, π peridotite, ρ rhyolite, α andesite, β basalt.',
            svgRo: BADGE('γ • δ • ω • α • β', 'ρ riolit, π peridotit, ξ sienit', '#fef2f2', '#b91c1c', '#991b1b'),
            svgIntl: BADGE('gr • di • gb • an', 'USGS/FGDC alphanumeric codes', '#f8fafc', '#0f172a', '#0f172a'),
            tags: 'indici grecesti granit diorit gabbro andezit bazalt riolit gamma delta omega alpha beta'
        }
    ];

    // =========================================================================
    // 3. CATALOG UNIFICAT DE LITOLOGII PETROGRAFICE (30 ROCI) — PT. 3D LAB & FORWARD 2D
    // =========================================================================
    const PETRO_CATALOG = [
        // --- Cele 10 clasice existente în 3D Lab (păstrate exact pt. compatibilitate 100%) ---
        { id: 'calcar',      group: 'sedimentary', nameRo: 'Calcar',                 nameEn: 'Limestone',             softness: 0.12, hintRo: 'Văi abrupte / Chei',    hintEn: 'Steep / Gorge',       hex: '#34b2c9' },
        { id: 'dolomit',     group: 'sedimentary', nameRo: 'Dolomit',                nameEn: 'Dolostone',             softness: 0.16, hintRo: 'Văi abrupte',           hintEn: 'Steep valley',        hex: '#67e8f9' },
        { id: 'sist',        group: 'metamorphic', nameRo: 'Șist Cristalin',         nameEn: 'Crystalline Schist',    softness: 0.18, hintRo: 'Văi în V ascuțit',      hintEn: 'Sharp V-valley',      hex: '#f472b6' },
        { id: 'conglomerat', group: 'sedimentary', nameRo: 'Conglomerat',            nameEn: 'Conglomerate',          softness: 0.34, hintRo: 'Versanți în trepte',    hintEn: 'Stepped slopes',      hex: '#fd9a52' },
        { id: 'gresie',      group: 'sedimentary', nameRo: 'Gresie',                 nameEn: 'Sandstone',             softness: 0.42, hintRo: 'Văi medii',             hintEn: 'Medium valley',       hex: '#7fc64e' },
        { id: 'marna',       group: 'sedimentary', nameRo: 'Marnă',                  nameEn: 'Marl',                  softness: 0.78, hintRo: 'Văi largi / domoale',   hintEn: 'Wide / Gentle',       hex: '#facc15' },
        { id: 'argila',      group: 'sedimentary', nameRo: 'Argilă',                 nameEn: 'Clay / Shale',          softness: 0.94, hintRo: 'Văi largi & molcome',   hintEn: 'Broad & Gentle',      hex: '#cbd5e1' },
        { id: 'nisip',       group: 'sedimentary', nameRo: 'Nisip / Pietriș',        nameEn: 'Sand / Gravel',         softness: 0.90, hintRo: 'Versanți molcomi',      hintEn: 'Gentle slopes',       hex: '#fef08a' },
        { id: 'carbune',     group: 'sedimentary', nameRo: 'Cărbune / Argilă cărb.', nameEn: 'Coal / Black Shale',    softness: 0.82, hintRo: 'Versanți domoli',       hintEn: 'Soft slopes',         hex: '#64748b' },
        { id: 'evaporit',    group: 'sedimentary', nameRo: 'Evaporite (Mixt)',       nameEn: 'Evaporite (Mixed)',     softness: 0.85, hintRo: 'Erodabil',              hintEn: 'Erodible',            hex: '#d8b4fe' },
        // --- 20 Roci Extinse din SR 3414 / IGR / FGDC ---
        { id: 'brecie',      group: 'sedimentary', nameRo: 'Brecie sedimentară',     nameEn: 'Sedimentary Breccia',   softness: 0.32, hintRo: 'Versanți în trepte',    hintEn: 'Stepped slopes',      hex: '#fb923c' },
        { id: 'siltit',      group: 'sedimentary', nameRo: 'Siltit / Aleurolit',     nameEn: 'Siltstone',             softness: 0.62, hintRo: 'Versanți moderați',     hintEn: 'Moderate slopes',     hex: '#bef264' },
        { id: 'creta',       group: 'sedimentary', nameRo: 'Cretă',                  nameEn: 'Chalk',                 softness: 0.58, hintRo: 'Versanți rotunjiți',    hintEn: 'Rounded slopes',      hex: '#f1f5f9' },
        { id: 'silicolit',   group: 'sedimentary', nameRo: 'Jasp / Radiolarit',      nameEn: 'Chert / Radiolarite',   softness: 0.10, hintRo: 'Foarte dur / Creste',   hintEn: 'Very hard / Ridges',  hex: '#fda4af' },
        { id: 'gips',        group: 'sedimentary', nameRo: 'Gips (///)',             nameEn: 'Gypsum',                softness: 0.86, hintRo: 'Carst sulfatic / Moale',hintEn: 'Soft / Karstic',      hex: '#e879f9' },
        { id: 'sare',        group: 'sedimentary', nameRo: 'Sare gemă (NaCl)',       nameEn: 'Rock Salt (Halite)',    softness: 0.92, hintRo: 'Diapir / Foarte moale', hintEn: 'Diapiric / Soft',     hex: '#c084fc' },
        { id: 'anhidrit',    group: 'sedimentary', nameRo: 'Anhidrit (\\\\\\)',       nameEn: 'Anhydrite',             softness: 0.72, hintRo: 'Evaporit compact',      hintEn: 'Compact evaporite',   hex: '#f0abfc' },
        { id: 'granit',      group: 'igneous',     nameRo: 'Granit / Granitoid (γ)', nameEn: 'Granite (γ)',           softness: 0.11, hintRo: 'Foarte dur / Masiv',    hintEn: 'Very hard / Massive', hex: '#f87171' },
        { id: 'diorit',      group: 'igneous',     nameRo: 'Diorit (δ)',             nameEn: 'Diorite (δ)',           softness: 0.14, hintRo: 'Dur / Masiv',           hintEn: 'Hard / Massive',      hex: '#fb923c' },
        { id: 'gabbro',      group: 'igneous',     nameRo: 'Gabbro (ω)',             nameEn: 'Gabbro (ω)',            softness: 0.15, hintRo: 'Dur / Bazic',           hintEn: 'Hard / Mafic',        hex: '#4ade80' },
        { id: 'riolit',      group: 'igneous',     nameRo: 'Riolit / Dacit (ρ)',     nameEn: 'Rhyolite / Dacite (ρ)', softness: 0.16, hintRo: 'Dur / Vulcanic',        hintEn: 'Hard / Volcanic',     hex: '#f472b6' },
        { id: 'andezit',     group: 'igneous',     nameRo: 'Andezit (α)',            nameEn: 'Andesite (α)',          softness: 0.18, hintRo: 'Dur / Conuri vulcanice',hintEn: 'Hard / Volcanic',     hex: '#f97316' },
        { id: 'bazalt',      group: 'igneous',     nameRo: 'Bazalt (β)',             nameEn: 'Basalt (β)',            softness: 0.14, hintRo: 'Platouri / Coloane',    hintEn: 'Plateaus / Columns',  hex: '#94a3b8' },
        { id: 'aglomerat',   group: 'igneous',     nameRo: 'Aglomerate vulcanice',   nameEn: 'Volcanic Agglomerate',  softness: 0.44, hintRo: 'Versanți neregulați',   hintEn: 'Irregular slopes',    hex: '#fbbf24' },
        { id: 'tuf',         group: 'igneous',     nameRo: 'Tuf vulcanic / Cinerit', nameEn: 'Volcanic Tuff',         softness: 0.56, hintRo: 'Versanți medii',        hintEn: 'Medium slopes',       hex: '#a7f3d0' },
        { id: 'gnais',       group: 'metamorphic', nameRo: 'Gnais',                  nameEn: 'Gneiss',                softness: 0.12, hintRo: 'Foarte dur / Creste',   hintEn: 'Very hard / Ridges',  hex: '#e879f9' },
        { id: 'micasist',    group: 'metamorphic', nameRo: 'Micașist',               nameEn: 'Micaschist',            softness: 0.24, hintRo: 'Versanți în V',         hintEn: 'V-shaped valleys',    hex: '#f9a8d4' },
        { id: 'marmura',     group: 'metamorphic', nameRo: 'Marmură',                nameEn: 'Marble',                softness: 0.15, hintRo: 'Abrupt / Carstic',      hintEn: 'Steep / Karstic',     hex: '#e2e8f0' },
        { id: 'cuartit',     group: 'metamorphic', nameRo: 'Cuarțit',                nameEn: 'Quartzite',             softness: 0.08, hintRo: 'Extrem de dur / Creste',hintEn: 'Extremely hard',      hex: '#fef08a' },
        { id: 'amfibolit',   group: 'metamorphic', nameRo: 'Amfibolit',              nameEn: 'Amphibolite',           softness: 0.15, hintRo: 'Dur / Metamorfic bazic',hintEn: 'Hard / Mafic meta.',  hex: '#34d399' }
    ];

    // =========================================================================
    // 4. MOTOR CANVAS UNIFICAT PT. HAȘURI PETROGRAFICE EXTINSE (20 ROCI NOI)
    //    (Returnează true dacă a desenat; false pentru cele 10 clasice native)
    // =========================================================================
    function drawExtendedCanvasLithPattern(ctx, size, lithoId, strokeColor, scaleFactor) {
        const s = scaleFactor || 1;
        const type = String(lithoId || '').toLowerCase();
        const col = strokeColor || 'rgba(15, 23, 42, 0.75)';
        ctx.save();
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        let handled = true;
        if (type === 'brecie') {
            const cell = 128 * s;
            const n = Math.max(1, Math.round(size / cell));
            ctx.lineWidth = Math.max(1.2, 5.0 * s);
            const tris = [[0.24,0.28,22],[0.74,0.26,18],[0.50,0.68,24],[0.18,0.78,16],[0.84,0.76,18]];
            for (let gy = 0; gy < n; gy++) for (let gx = 0; gx < n; gx++) {
                const ox = gx * cell, oy = gy * cell;
                tris.forEach(([dx, dy, r]) => {
                    const cx = ox + dx * cell, cy = oy + dy * cell, rr = r * s;
                    ctx.beginPath();
                    ctx.moveTo(cx, cy - rr);
                    ctx.lineTo(cx + rr * 0.95, cy + rr * 0.72);
                    ctx.lineTo(cx - rr * 0.85, cy + rr * 0.65);
                    ctx.closePath();
                    ctx.stroke();
                });
            }
        } else if (type === 'siltit') {
            const rowH = 42.6 * s, colW = 85.3 * s;
            ctx.lineWidth = Math.max(1.1, 4.4 * s);
            for (let r = 0; r < Math.ceil(size / rowH); r++) {
                const y = (r + 0.5) * rowH, off = (r % 2) * colW * 0.5;
                for (let c = 0; c <= Math.ceil(size / colW); c++) {
                    const cx = c * colW + off;
                    ctx.beginPath(); ctx.moveTo(cx - 20 * s, y); ctx.lineTo(cx + 4 * s, y); ctx.stroke();
                    ctx.beginPath(); ctx.arc(cx + 22 * s, y, Math.max(1.2, 4.0 * s), 0, Math.PI * 2); ctx.fill();
                }
            }
        } else if (type === 'creta') {
            const rowH = 64 * s, brickW = 128 * s;
            ctx.lineWidth = Math.max(1.1, 4.2 * s);
            const rows = Math.ceil(size / rowH);
            for (let r = 0; r <= rows; r++) {
                const y = r * rowH;
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
                if (r < rows) {
                    ctx.save();
                    ctx.setLineDash([12 * s, 10 * s]);
                    const off = (r % 2) * brickW * 0.5;
                    for (let x = off; x <= size; x += brickW) {
                        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + rowH); ctx.stroke();
                    }
                    ctx.restore();
                }
            }
        } else if (type === 'silicolit') {
            const rowH = 64 * s, colW = 85.3 * s;
            ctx.lineWidth = Math.max(1.2, 4.6 * s);
            for (let r = 0; r < Math.ceil(size / rowH); r++) {
                const y = (r + 0.5) * rowH, off = (r % 2) * colW * 0.5;
                for (let c = 0; c <= Math.ceil(size / colW); c++) {
                    const cx = c * colW + off, rr = 15 * s;
                    ctx.beginPath();
                    ctx.moveTo(cx, y - rr); ctx.lineTo(cx + rr, y + rr * 0.8); ctx.lineTo(cx - rr, y + rr * 0.8);
                    ctx.closePath(); ctx.stroke();
                }
            }
        } else if (type === 'gips') {
            // SR 3414 / IGR: hașură oblică paralelă ///
            const step = 42.6 * s;
            ctx.lineWidth = Math.max(1.2, 5.2 * s);
            for (let x = -size; x <= size * 2; x += step) {
                ctx.beginPath(); ctx.moveTo(x, size); ctx.lineTo(x + size * 0.5, 0); ctx.stroke();
            }
        } else if (type === 'anhidrit') {
            const step = 42.6 * s;
            ctx.lineWidth = Math.max(1.2, 5.2 * s);
            for (let x = -size; x <= size * 2; x += step) {
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + size * 0.5, size); ctx.stroke();
            }
        } else if (type === 'sare') {
            // IGR / Didactic: caroiaj rombic diagonal X
            const step = 64 * s;
            ctx.lineWidth = Math.max(1.2, 4.8 * s);
            for (let x = -size; x <= size * 2; x += step) {
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + size, size); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(x + size, 0); ctx.lineTo(x, size); ctx.stroke();
            }
        } else if (type === 'granit') {
            const step = 64 * s, arm = 16 * s;
            ctx.lineWidth = Math.max(1.3, 5.4 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y); ctx.lineTo(cx + arm, y);
                    ctx.moveTo(cx, y - arm); ctx.lineTo(cx, y + arm);
                    ctx.stroke();
                }
            }
        } else if (type === 'diorit') {
            // IGR: simboluri duble încrucișate "#"
            const step = 85.3 * s, arm = 18 * s, d = 6 * s;
            ctx.lineWidth = Math.max(1.1, 4.0 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - d); ctx.lineTo(cx + arm, y - d);
                    ctx.moveTo(cx - arm, y + d); ctx.lineTo(cx + arm, y + d);
                    ctx.moveTo(cx - d, y - arm); ctx.lineTo(cx - d, y + arm);
                    ctx.moveTo(cx + d, y - arm); ctx.lineTo(cx + d, y + arm);
                    ctx.stroke();
                }
            }
        } else if (type === 'gabbro') {
            // IGR: litere "T"
            const step = 64 * s, arm = 16 * s;
            ctx.lineWidth = Math.max(1.3, 5.4 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - arm * 0.5); ctx.lineTo(cx + arm, y - arm * 0.5);
                    ctx.moveTo(cx, y - arm * 0.5); ctx.lineTo(cx, y + arm);
                    ctx.stroke();
                }
            }
        } else if (type === 'riolit') {
            const step = 64 * s, arm = 15 * s;
            ctx.lineWidth = Math.max(1.2, 5.0 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - arm * 0.7); ctx.lineTo(cx, y + arm * 0.8); ctx.lineTo(cx + arm, y - arm * 0.7);
                    ctx.stroke();
                }
            }
        } else if (type === 'andezit') {
            const step = 64 * s, arm = 16 * s;
            ctx.lineWidth = Math.max(1.3, 5.2 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y + arm * 0.7); ctx.lineTo(cx, y - arm * 0.8); ctx.lineTo(cx + arm, y + arm * 0.7);
                    ctx.stroke();
                }
            }
        } else if (type === 'bazalt') {
            const step = 64 * s, arm = 15 * s;
            ctx.lineWidth = Math.max(1.3, 5.2 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - arm * 0.7); ctx.lineTo(cx, y + arm * 0.2); ctx.lineTo(cx + arm, y - arm * 0.7);
                    ctx.moveTo(cx, y + arm * 0.2); ctx.lineTo(cx, y + arm);
                    ctx.stroke();
                }
            }
        } else if (type === 'aglomerat') {
            // IGR: cerculețe + liniuțe scurte oblice
            const cell = 128 * s, n = Math.max(1, Math.round(size / cell));
            ctx.lineWidth = Math.max(1.2, 5.0 * s);
            for (let gy = 0; gy < n; gy++) for (let gx = 0; gx < n; gx++) {
                const ox = gx * cell, oy = gy * cell;
                [[0.25,0.28,16],[0.76,0.24,14],[0.52,0.74,17]].forEach(([dx,dy,r]) => {
                    ctx.beginPath(); ctx.arc(ox + dx * cell, oy + dy * cell, Math.max(2, r * s), 0, Math.PI * 2); ctx.stroke();
                });
                [[0.52,0.22,18,12],[0.18,0.68,-14,16],[0.82,0.66,16,-14]].forEach(([dx,dy,vx,vy]) => {
                    const cx = ox + dx * cell, cy = oy + dy * cell;
                    ctx.beginPath(); ctx.moveTo(cx - vx * s, cy - vy * s); ctx.lineTo(cx + vx * s, cy + vy * s); ctx.stroke();
                });
            }
        } else if (type === 'tuf') {
            const step = 64 * s, arm = 12 * s;
            ctx.lineWidth = Math.max(1.1, 4.2 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - arm * 0.6); ctx.lineTo(cx, y + arm * 0.5); ctx.lineTo(cx + arm, y - arm * 0.6);
                    ctx.stroke();
                    ctx.beginPath(); ctx.arc(cx + step * 0.4, y + arm * 0.6, Math.max(1.1, 3.6 * s), 0, Math.PI * 2); ctx.fill();
                }
            }
        } else if (type === 'gnais') {
            // IGR: cruciulițe înclinate decalate
            const step = 64 * s, arm = 16 * s;
            ctx.lineWidth = Math.max(1.3, 5.2 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - arm, y - 4 * s); ctx.lineTo(cx + arm, y + 4 * s);
                    ctx.moveTo(cx - 4 * s, y + arm * 0.85); ctx.lineTo(cx + 4 * s, y - arm * 0.85);
                    ctx.stroke();
                }
            }
        } else if (type === 'micasist') {
            // IGR: liniuțe ondulate scurte decalate
            const rowH = 42.6 * s, colW = 102.4 * s;
            ctx.lineWidth = Math.max(1.2, 5.0 * s);
            for (let r = 0; r < Math.ceil(size / rowH); r++) {
                const y = (r + 0.5) * rowH, off = (r % 2) * colW * 0.5;
                for (let c = 0; c <= Math.ceil(size / colW); c++) {
                    const cx = c * colW + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - 28 * s, y + 3 * s);
                    ctx.quadraticCurveTo(cx - 10 * s, y - 10 * s, cx, y);
                    ctx.quadraticCurveTo(cx + 10 * s, y + 10 * s, cx + 28 * s, y - 3 * s);
                    ctx.stroke();
                }
            }
        } else if (type === 'marmura') {
            // Zidărie cristalină dublă/precisă
            const rowH = 64 * s, brickW = 102.4 * s;
            ctx.lineWidth = Math.max(1.3, 5.5 * s);
            const rows = Math.ceil(size / rowH);
            for (let r = 0; r <= rows; r++) {
                const y = r * rowH;
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
                if (r < rows) {
                    const off = (r % 2) * brickW * 0.5;
                    for (let x = off; x <= size; x += brickW) {
                        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + rowH); ctx.stroke();
                    }
                }
            }
        } else if (type === 'cuartit') {
            // Stippling dens + benzi fine oblice
            const step = 28 * s;
            ctx.lineWidth = Math.max(1.0, 3.0 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step;
                for (let c = 0; c < Math.ceil(size / step); c++) {
                    const cx = (c + (r % 2) * 0.5) * step;
                    ctx.beginPath(); ctx.arc(cx % size, y, Math.max(1.1, 3.8 * s), 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.globalAlpha = 0.45;
            for (let y = 0; y <= size; y += 64 * s) {
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
            }
        } else if (type === 'amfibolit') {
            const step = 64 * s, rr = 16 * s;
            ctx.lineWidth = Math.max(1.2, 4.8 * s);
            for (let r = 0; r < Math.ceil(size / step); r++) {
                const y = (r + 0.5) * step, off = (r % 2) * step * 0.5;
                for (let c = 0; c <= Math.ceil(size / step); c++) {
                    const cx = c * step + off;
                    ctx.beginPath();
                    ctx.moveTo(cx - rr, y); ctx.lineTo(cx, y - rr * 0.7);
                    ctx.lineTo(cx + rr, y); ctx.lineTo(cx, y + rr * 0.7);
                    ctx.closePath(); ctx.stroke();
                }
            }
        } else {
            handled = false;
        }
        ctx.restore();
        return handled;
    }

    // =========================================================================
    // 5. MOTOR INTERACTIV UI + SELECȚIE CU BIFE + EXPORT LEGENDĂ (PNG & PRINT/PDF)
    // =========================================================================
    const state = {
        cat: 'ALL',
        stdMode: 'compare',   // 'compare' | 'ro' | 'intl'
        viewLayout: 'cards',  // 'cards' | 'table'
        onlyDiffs: false,
        selectedIds: new Set([
            'fault_normal', 'fault_reverse', 'fault_thrust_nappe', 'fault_strikeslip_dextral',
            'fold_anticline', 'fold_syncline', 'bed_inclined', 'bed_horizontal',
            'contact_geological', 'contact_unconformity_map', 'geo_section_line',
            'lith_calcar', 'lith_gresie', 'lith_argila', 'lith_granit', 'lith_gnais'
        ])
    };

    function isRoLang() {
        return (typeof global.currentLang === 'undefined' || global.currentLang === 'ro');
    }

    function getSymById(id) {
        return SYMBOLS.find(s => s.id === id) || null;
    }

    function getFilteredSymbols(queryStr) {
        const q = (queryStr !== undefined ? queryStr : (document.getElementById('stratigraphy-search-input')?.value || '')).trim().toLowerCase();
        return SYMBOLS.filter(s => {
            if (state.cat !== 'ALL' && s.cat !== state.cat) return false;
            if (state.onlyDiffs && !s.differs) return false;
            if (!q) return true;
            const hay = `${s.nameRo} ${s.nameEn} ${s.code} ${s.descRo} ${s.descEn} ${s.diffNoteRo || ''} ${s.igrNoteRo || ''} ${s.tags || ''}`.toLowerCase();
            return hay.includes(q);
        });
    }

    function renderSvgForStandard(sym, std) {
        if (std === 'intl') return sym.svgIntl || sym.svgRo;
        if (std === 'igr' && sym.svgIgr) return sym.svgIgr;
        return sym.svgRo;
    }

    // Deschide modulul Semne Convenționale din ORICE alt modul (3D Lab, Export Studio, Forward 2D, Portal)
    function openFromAnywhere(catId) {
        if (catId) state.cat = catId;
        if (typeof global.openStratigraphyModal === 'function') {
            global.openStratigraphyModal('symbols');
        } else {
            const modal = document.getElementById('stratigraphy-modal');
            if (modal) modal.classList.remove('hidden');
            if (typeof global.setStratigraphyViewMode === 'function') {
                global.setStratigraphyViewMode('symbols');
            }
        }
    }

    // Randare completă în containerul #stratigraphy-symbols-view din Atlas
    function renderSymbolsView() {
        const container = document.getElementById('stratigraphy-symbols-view');
        if (!container) return;
        const isRo = isRoLang();
        const filtered = getFilteredSymbols();
        const selCount = state.selectedIds.size;

        const countBadge = document.getElementById('stratigraphy-count-badge');
        if (countBadge) {
            countBadge.innerText = isRo
                ? `Semne Convenționale • ${filtered.length} / ${SYMBOLS.length} simboluri (${selCount} selectate pt. export)`
                : `Map Symbols • ${filtered.length} / ${SYMBOLS.length} symbols (${selCount} selected for export)`;
        }

        // 1. Bară controale: Standard + Layout + Diferențe + Selecție/Export Legendă
        const stdBtn = (val, lblRo, lblEn, icon, tipRo, tipEn) => {
            const active = state.stdMode === val;
            return `<button type="button" onclick="window.GeoSymbolsAPI.setStdMode('${val}')" title="${isRo ? tipRo : tipEn}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${active ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800'}">
                <i class="fa-solid ${icon} text-[10px]"></i><span>${isRo ? lblRo : lblEn}</span>
            </button>`;
        };
        const layBtn = (val, lblRo, lblEn, icon, tipRo, tipEn) => {
            const active = state.viewLayout === val;
            return `<button type="button" onclick="window.GeoSymbolsAPI.setViewLayout('${val}')" title="${isRo ? tipRo : tipEn}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${active ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/50' : 'text-slate-400 hover:text-white border border-transparent'}">
                <i class="fa-solid ${icon} text-[10px]"></i><span>${isRo ? lblRo : lblEn}</span>
            </button>`;
        };

        const catPills = CATEGORIES.map(c => {
            const cnt = c.id === 'ALL' ? SYMBOLS.length : SYMBOLS.filter(x => x.cat === c.id).length;
            const active = state.cat === c.id;
            const catTip = c.id === 'ALL'
                ? (isRo ? `Afișează toate cele ${cnt} simboluri din toate categoriile` : `Show all ${cnt} symbols across every category`)
                : (isRo ? `Filtrează categoria: ${c.ro} (${cnt} simboluri)` : `Filter category: ${c.en} (${cnt} symbols)`);
            return `<button type="button" onclick="window.GeoSymbolsAPI.setCategory('${c.id}')" title="${catTip}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1.5 flex-shrink-0 border ${active ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'}">
                <i class="fa-solid ${c.icon} text-[10px] opacity-80"></i>
                <span>${isRo ? c.ro : c.en}</span>
                <span class="text-[9.5px] px-1.5 py-0.2 rounded-full bg-slate-950/70 text-slate-400 font-mono">${cnt}</span>
            </button>`;
        }).join('');

        let bodyHtml = '';
        if (filtered.length === 0) {
            bodyHtml = `<div class="text-center py-12 text-slate-500 text-xs">${isRo ? 'Niciun simbol găsit pentru filtrul curent.' : 'No symbols match the current filter.'}</div>`;
        } else if (state.viewLayout === 'table') {
            // VEDERE TABEL COMPARATIV
            const rows = filtered.map(sym => {
                const checked = state.selectedIds.has(sym.id);
                const isSel = (global.stratSelectedType === 'symbol' && global.stratSelectedUnit === sym.id);
                const svgRo = renderSvgForStandard(sym, 'ro');
                const svgIntl = renderSvgForStandard(sym, 'intl');
                const noteTxt = isRo ? (sym.diffNoteRo || sym.igrNoteRo || sym.descRo) : (sym.diffNoteEn || sym.igrNoteEn || sym.descEn);
                return `<tr onclick="window.GeoSymbolsAPI.inspectSymbol('${sym.id}')" class="border-b border-slate-800/80 hover:bg-slate-800/50 cursor-pointer transition-colors ${isSel ? 'bg-amber-500/10' : ''}">
                    <td class="p-2 text-center w-9" onclick="event.stopPropagation()">
                        <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.GeoSymbolsAPI.toggleSelect('${sym.id}')" class="w-4 h-4 accent-emerald-500 rounded cursor-pointer" title="${isRo ? 'Include în legenda de export/print' : 'Include in print/export legend'}">
                    </td>
                    <td class="p-2 min-w-[160px]">
                        <div class="font-bold text-slate-100 text-xs leading-snug">${isRo ? sym.nameRo : sym.nameEn}</div>
                        <div class="text-[10px] font-mono text-slate-500 mt-0.5">${sym.code}</div>
                        ${sym.differs ? `<span class="inline-block mt-1 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[9px] font-bold">${isRo ? 'Diferă RO ↔ Intl' : 'Differs RO ↔ Intl'}</span>` : ''}
                    </td>
                    ${state.stdMode !== 'intl' ? `<td class="p-2 text-center">
                        <div class="inline-flex flex-col items-center gap-1">
                            <div class="bg-white rounded-md p-1 border border-slate-300 shadow-sm w-[108px] h-[52px] flex items-center justify-center">${svgRo}</div>
                            ${sym.svgIgr ? `<div class="flex items-center gap-1"><span class="text-[9px] font-bold text-cyan-300">IGR:</span><div class="bg-white rounded p-0.5 border border-cyan-400/50 w-[72px] h-[34px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">${sym.svgIgr}</div></div>` : ''}
                        </div>
                    </td>` : ''}
                    ${state.stdMode !== 'ro' ? `<td class="p-2 text-center">
                        <div class="inline-flex bg-white rounded-md p-1 border border-slate-300 shadow-sm w-[108px] h-[52px] items-center justify-center">${svgIntl}</div>
                    </td>` : ''}
                    <td class="p-2 text-[11px] text-slate-300 leading-relaxed max-w-xs">${noteTxt}</td>
                </tr>`;
            }).join('');

            bodyHtml = `<div class="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
                <table class="w-full text-left border-collapse">
                    <thead class="bg-slate-950/90 text-[10px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                        <tr>
                            <th class="p-2 text-center w-9"><i class="fa-solid fa-print text-emerald-400"></i></th>
                            <th class="p-2">${isRo ? 'Element Geologic & Cod' : 'Geological Element & Code'}</th>
                            ${state.stdMode !== 'intl' ? `<th class="p-2 text-center">${isRo ? 'SR 3414 / IGR (RO)' : 'SR 3414 / IGR (RO)'}</th>` : ''}
                            ${state.stdMode !== 'ro' ? `<th class="p-2 text-center">${isRo ? 'Internațional (FGDC / ISO)' : 'International (FGDC / ISO)'}</th>` : ''}
                            <th class="p-2">${isRo ? 'Observații / Diferențe' : 'Notes / Comparison'}</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>`;
        } else {
            // VEDERE CARDURI INTERACTIVE (Varianta A)
            const cards = filtered.map(sym => {
                const checked = state.selectedIds.has(sym.id);
                const isSel = (global.stratSelectedType === 'symbol' && global.stratSelectedUnit === sym.id);
                const svgRo = renderSvgForStandard(sym, 'ro');
                const svgIntl = renderSvgForStandard(sym, 'intl');

                let visualsHtml = '';
                if (state.stdMode === 'compare') {
                    visualsHtml = `<div class="grid grid-cols-2 gap-1.5 mt-2">
                        <div class="flex flex-col">
                            <span class="text-[9px] font-bold uppercase tracking-wider text-amber-300/90 mb-0.5 flex items-center justify-between">
                                <span>SR 3414 / IGR</span>
                                ${sym.svgIgr ? `<span class="text-[8px] text-cyan-300">+ var. IGR</span>` : ''}
                            </span>
                            <div class="bg-white rounded-lg p-1 border border-slate-300 h-[56px] flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full">${svgRo}</div>
                        </div>
                        <div class="flex flex-col">
                            <span class="text-[9px] font-bold uppercase tracking-wider text-sky-300/90 mb-0.5">FGDC / ISO 710</span>
                            <div class="bg-white rounded-lg p-1 border border-slate-300 h-[56px] flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full">${svgIntl}</div>
                        </div>
                    </div>`;
                } else if (state.stdMode === 'ro') {
                    visualsHtml = `<div class="mt-2 flex items-center gap-2">
                        <div class="bg-white rounded-lg p-1.5 border border-slate-300 flex-1 h-[62px] flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full">${svgRo}</div>
                        ${sym.svgIgr ? `<div class="flex flex-col items-center"><span class="text-[8.5px] font-bold text-cyan-300 mb-0.5">IGR 1:50k</span><div class="bg-white rounded-lg p-1 border border-cyan-400/60 w-[86px] h-[50px] flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full">${sym.svgIgr}</div></div>` : ''}
                    </div>`;
                } else {
                    visualsHtml = `<div class="mt-2 bg-white rounded-lg p-1.5 border border-slate-300 h-[62px] flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full">${svgIntl}</div>`;
                }

                return `<div onclick="window.GeoSymbolsAPI.inspectSymbol('${sym.id}')" class="rounded-xl p-2.5 border transition-all cursor-pointer flex flex-col justify-between ${isSel ? 'bg-amber-500/10 border-amber-500/70 ring-1 ring-amber-400/40' : (checked ? 'bg-slate-900/95 border-emerald-500/45 hover:border-emerald-400/70' : 'bg-slate-900/80 border-slate-800 hover:border-slate-600')}">
                    <div>
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                                <div class="font-bold text-white text-xs leading-snug">${isRo ? sym.nameRo : sym.nameEn}</div>
                                <div class="text-[9.5px] font-mono text-slate-400 truncate mt-0.5">${sym.code}</div>
                            </div>
                            <label onclick="event.stopPropagation()" class="flex items-center gap-1 flex-shrink-0 cursor-pointer px-1.5 py-0.5 rounded-md border ${checked ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-slate-950/70 border-slate-700 text-slate-400 hover:text-white'}" title="${isRo ? 'Bifează pentru a include în legenda exportată / printată' : 'Check to include in exported / printed legend'}">
                                <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.GeoSymbolsAPI.toggleSelect('${sym.id}')" class="w-3.5 h-3.5 accent-emerald-500 cursor-pointer">
                                <span class="text-[9px] font-bold">${isRo ? 'Print' : 'Print'}</span>
                            </label>
                        </div>
                        ${visualsHtml}
                    </div>
                    <div class="mt-2 pt-1.5 border-t border-slate-800/80 flex items-center justify-between gap-1.5">
                        <span class="text-[10px] text-slate-400 truncate">${isRo ? (sym.diffNoteRo || sym.descRo) : (sym.diffNoteEn || sym.descEn)}</span>
                        ${sym.differs ? `<span class="flex-shrink-0 px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/35 text-[8.5px] font-bold">RO≠INTL</span>` : ''}
                    </div>
                </div>`;
            }).join('');

            bodyHtml = `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">${cards}</div>`;
        }

        container.innerHTML = `
            <!-- Toolbar 1: Comutator Standard + Mod Vizualizare + Filtru Diferențe -->
            <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div class="inline-flex bg-slate-950 p-1 rounded-lg border border-slate-800 flex-wrap gap-0.5">
                    ${stdBtn('compare', 'Comparativ (RO ↔ Intl)', 'Compare (RO ↔ Intl)', 'fa-code-compare', 'Afișează față în față convențiile SR 3414 / IGR alături de standardele internaționale FGDC / ISO 710', 'Display SR 3414 / IGR conventions side by side with international FGDC / ISO 710 standards')}
                    ${stdBtn('ro', 'SR 3414 / IGR (RO)', 'SR 3414 / IGR (RO)', 'fa-map', 'Afișează doar simbolurile românești SR 3414 (1994) și variantele de pe hărțile IGR 1:50.000', 'Show only Romanian SR 3414 (1994) symbols and IGR 1:50,000 map variants')}
                    ${stdBtn('intl', 'Internațional (FGDC / ISO)', 'International (FGDC / ISO)', 'fa-globe', 'Afișează doar simbolurile internaționale FGDC-STD-013-2006 (USGS) și ISO 710', 'Show only international FGDC-STD-013-2006 (USGS) and ISO 710 symbols')}
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" onclick="window.GeoSymbolsAPI.toggleOnlyDiffs()" title="${isRo ? 'Filtrează strict simbolurile la care convenția românească SR 3414 / IGR diferă grafic de FGDC / ISO 710' : 'Filter strictly to symbols where Romanian SR 3414 / IGR conventions differ graphically from FGDC / ISO 710'}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1.5 ${state.onlyDiffs ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'}">
                        <i class="fa-solid fa-shuffle text-[10px]"></i>
                        <span>${isRo ? 'Doar diferențe RO≠INTL' : 'Differences Only'}</span>
                    </button>
                    <div class="inline-flex bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                        ${layBtn('cards', 'Carduri', 'Cards', 'fa-grip', 'Vizualizare interactivă tip carduri vizuale', 'Interactive visual card grid view')}
                        ${layBtn('table', 'Tabel', 'Table', 'fa-table', 'Vizualizare compactă tip tabel comparativ cu note și coduri', 'Compact comparative table view with codes and notes')}
                    </div>
                </div>
            </div>

            <!-- Toolbar 2: Selecție cu Bife & Export Legendă Personalizată (PNG + Print / PDF) -->
            <div class="bg-emerald-950/30 border border-emerald-500/35 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold" title="${isRo ? 'Numărul de simboluri bifate care vor fi incluse în legenda exportată sau printată' : 'Number of checked symbols that will be included in the exported or printed legend'}">
                        <i class="fa-solid fa-check-double"></i>
                        <span>${selCount} ${isRo ? 'simboluri bifate pt. legendă' : 'symbols checked for legend'}</span>
                    </span>
                    <button type="button" onclick="window.GeoSymbolsAPI.selectVisible()" title="${isRo ? 'Bifează toate simbolurile afișate curent (din categoria sau căutarea activă)' : 'Check all currently visible symbols (from the active category or search)'}" class="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[10.5px] font-semibold transition-colors">
                        <i class="fa-regular fa-square-check text-emerald-400 mr-1"></i>${isRo ? 'Bifează afișate' : 'Check visible'}
                    </button>
                    <button type="button" onclick="window.GeoSymbolsAPI.clearSelection()" title="${isRo ? 'Deselectează toate simbolurile bifate pentru a începe o legendă nouă' : 'Clear all checked symbols to start a fresh custom legend'}" class="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10.5px] font-semibold transition-colors">
                        <i class="fa-regular fa-square text-slate-400 mr-1"></i>${isRo ? 'Debifează tot' : 'Clear all'}
                    </button>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    <button type="button" onclick="window.GeoSymbolsAPI.exportSelectedPNG()" ${selCount === 0 ? 'disabled' : ''} title="${isRo ? 'Descarcă o planșă PNG HD (fond alb) conținând doar simbolurile bifate, în standardul și limba active' : 'Download a high-DPI white-background PNG legend sheet containing only the checked symbols in the active standard and language'}" class="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${selCount > 0 ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}">
                        <i class="fa-solid fa-image"></i>
                        <span>${isRo ? 'Export Legendă PNG' : 'Export Legend PNG'}</span>
                    </button>
                    <button type="button" onclick="window.GeoSymbolsAPI.printSelectedPDF()" ${selCount === 0 ? 'disabled' : ''} title="${isRo ? 'Deschide fereastra de tipărire / salvare PDF A4 vectorială cu simbolurile bifate pentru teren sau lucrări' : 'Open a crisp vector A4 print / Save-as-PDF legend sheet with only the checked symbols'}" class="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 ${selCount > 0 ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}">
                        <i class="fa-solid fa-print"></i>
                        <span>${isRo ? 'Print / PDF A4' : 'Print / PDF A4'}</span>
                    </button>
                </div>
            </div>

            <!-- Categorii (10 filtre tematice) -->
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
                ${catPills}
            </div>

            <!-- Corp simboluri (Carduri sau Tabel) -->
            ${bodyHtml}

            <!-- Notă surse standarde -->
            <div class="text-[10px] text-slate-500 px-2 py-1.5 border-t border-slate-800/80 flex flex-wrap justify-between gap-2">
                <span>${isRo ? 'Surse: SR 3414 (ed. 3 / 1994, IGG/IGR), Hărți Geologice IGR 1:50.000 & 1:200.000, FGDC-STD-013-2006 (USGS), ISO 710 (1–7).' : 'Sources: SR 3414 (1994, IGR Romania), IGR 1:50,000 & 1:200,000 Maps, FGDC-STD-013-2006 (USGS), ISO 710 (1–7).'}</span>
                <span>${isRo ? 'Simboluri vectoriale SVG originale — gata pentru tipărire A4 & teren' : 'Original vector SVG symbols — ready for A4 print & field use'}</span>
            </div>
        `;
    }

    // Randare Fișă Detaliată în Panoul Inspector din dreapta al Atlasului
    function renderSymbolDetailHtml(symId) {
        const sym = getSymById(symId) || SYMBOLS[0];
        const isRo = isRoLang();
        const checked = state.selectedIds.has(sym.id);
        const catObj = CATEGORIES.find(c => c.id === sym.cat);
        return `
            <div class="p-3.5 space-y-3">
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <div class="text-[10px] uppercase tracking-wider font-bold text-amber-400">${catObj ? (isRo ? catObj.ro : catObj.en) : ''}</div>
                        <h4 class="text-sm font-extrabold text-white mt-0.5 leading-snug">${isRo ? sym.nameRo : sym.nameEn}</h4>
                        <div class="text-[11px] text-slate-400">${isRo ? sym.nameEn : sym.nameRo}</div>
                    </div>
                    <button type="button" onclick="window.GeoSymbolsAPI.toggleSelect('${sym.id}')" title="${isRo ? 'Include sau elimină acest simbol din legenda de export PNG / Print PDF' : 'Include or remove this symbol from the PNG / Print PDF legend'}" class="px-2 py-1 rounded-lg text-[10px] font-bold border flex-shrink-0 ${checked ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'}">
                        <i class="fa-solid ${checked ? 'fa-square-check' : 'fa-regular fa-square'} mr-1"></i>${checked ? (isRo ? 'Bifat' : 'Checked') : (isRo ? 'Bifează' : 'Check')}
                    </button>
                </div>

                <div class="inline-block px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-cyan-300">${sym.code}</div>

                <!-- Comparație Vizuală Mare -->
                <div class="space-y-2">
                    <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1.5">SR 3414 / STAS (RO)</div>
                        <div class="bg-white rounded-lg p-2 border border-slate-300 flex items-center justify-center h-[74px] [&>svg]:h-full [&>svg]:w-auto">${sym.svgRo}</div>
                    </div>
                    ${sym.svgIgr ? `<div class="bg-slate-900/90 border border-cyan-500/35 rounded-xl p-2.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-cyan-300 mb-1.5">${isRo ? 'Variantă Hărți IGR (1:50.000)' : 'IGR 1:50,000 Map Variant'}</div>
                        <div class="bg-white rounded-lg p-2 border border-slate-300 flex items-center justify-center h-[74px] [&>svg]:h-full [&>svg]:w-auto">${sym.svgIgr}</div>
                    </div>` : ''}
                    <div class="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5">
                        <div class="text-[10px] font-bold uppercase tracking-wider text-sky-300 mb-1.5">${isRo ? 'Internațional (FGDC / USGS & ISO 710)' : 'International (FGDC / USGS & ISO 710)'}</div>
                        <div class="bg-white rounded-lg p-2 border border-slate-300 flex items-center justify-center h-[74px] [&>svg]:h-full [&>svg]:w-auto">${sym.svgIntl || sym.svgRo}</div>
                    </div>
                </div>

                <!-- Descriere Geologică -->
                <div class="bg-slate-900/70 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-300 leading-relaxed">
                    <div class="text-[10px] font-bold uppercase text-slate-400 mb-1">${isRo ? 'Semnificație geologică' : 'Geological Meaning'}</div>
                    ${isRo ? sym.descRo : sym.descEn}
                </div>

                ${(sym.igrNoteRo || sym.diffNoteRo) ? `<div class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-2.5 text-[11px] text-amber-100 leading-relaxed space-y-1.5">
                    <div class="text-[10px] font-bold uppercase text-amber-300"><i class="fa-solid fa-code-compare mr-1"></i>${isRo ? 'Comparație SR 3414 / IGR ↔ Internațional' : 'SR 3414 / IGR ↔ International Note'}</div>
                    ${sym.igrNoteRo ? `<div><b class="text-cyan-300">IGR:</b> ${isRo ? sym.igrNoteRo : sym.igrNoteEn}</div>` : ''}
                    ${sym.diffNoteRo ? `<div>${isRo ? sym.diffNoteRo : sym.diffNoteEn}</div>` : ''}
                </div>` : ''}

                ${sym.lithoKey ? `<div class="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-2.5 text-[11px] text-emerald-200 flex items-center justify-between gap-2">
                    <span><i class="fa-solid fa-cubes mr-1 text-emerald-400"></i>${isRo ? 'Disponibil și ca textură în 3D Lab & Forward 2D!' : 'Also available as pattern in 3D Lab & Forward 2D!'}</span>
                </div>` : ''}
            </div>
        `;
    }

    // Helper: convertește un string SVG într-o imagine HTML pentru desenare HD pe Canvas
    function svgStringToImage(svgStr) {
        return new Promise((resolve) => {
            const img = new Image();
            const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
            img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
            img.src = url;
        });
    }

    // EXPORT LEGENDĂ PERSONALIZATĂ CA IMAGINE PNG HD (numai simbolurile bifate!)
    async function exportSelectedPNG() {
        const chosen = SYMBOLS.filter(s => state.selectedIds.has(s.id));
        if (chosen.length === 0) return;
        const isRo = isRoLang();
        const isComp = (state.stdMode === 'compare');
        const cols = isComp ? 2 : 3;
        const cardW = isComp ? 520 : 345;
        const cardH = isComp ? 102 : 76;
        const pad = 34;
        const gapX = 18, gapY = 12;

        // Grupează simbolurile bifate pe categorii
        const grouped = [];
        CATEGORIES.filter(c => c.id !== 'ALL').forEach(c => {
            const items = chosen.filter(s => s.cat === c.id);
            if (items.length > 0) grouped.push({ cat: c, items });
        });

        const W = pad * 2 + cols * cardW + (cols - 1) * gapX;
        let H = 126; // header
        grouped.forEach(g => {
            const rows = Math.ceil(g.items.length / cols);
            H += 36 + rows * (cardH + gapY) + 12;
        });
        H += 54; // footer

        const scale = 2;
        const canvas = document.createElement('canvas');
        canvas.width = W * scale;
        canvas.height = H * scale;
        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);

        // Fundal alb curat tip planșă cartografică
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(12, 12, W - 24, H - 24);

        // Titlu & subtitlu
        const stdLabel = state.stdMode === 'compare'
            ? (isRo ? 'Comparativ: SR 3414 / IGR ↔ Internațional (FGDC / ISO 710)' : 'Comparative: SR 3414 / IGR ↔ International (FGDC / ISO 710)')
            : (state.stdMode === 'ro' ? 'Standard: SR 3414 / IGR (România)' : 'Standard: International (FGDC-STD-013-2006 / ISO 710)');
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isRo ? 'LEGENDĂ SEMNE CONVENȚIONALE GEOLOGICE' : 'GEOLOGICAL MAP CONVENTIONAL SYMBOLS LEGEND', W / 2, 54);
        ctx.fillStyle = '#475569';
        ctx.font = '600 13px "Segoe UI", Arial, sans-serif';
        ctx.fillText(`${stdLabel}  •  ${chosen.length} ${isRo ? 'simboluri selectate' : 'selected symbols'}`, W / 2, 80);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(pad, 96); ctx.lineTo(W - pad, 96); ctx.stroke();

        // Preîncarcă toate SVG-urile necesare
        let y = 114;
        for (const g of grouped) {
            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText((isRo ? g.cat.ro : g.cat.en).toUpperCase(), pad, y + 18);
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(pad, y + 25); ctx.lineTo(W - pad, y + 25); ctx.stroke();
            y += 34;

            for (let i = 0; i < g.items.length; i++) {
                const sym = g.items[i];
                const col = i % cols;
                const row = Math.floor(i / cols);
                const x = pad + col * (cardW + gapX);
                const cy = y + row * (cardH + gapY);

                ctx.fillStyle = '#f8fafc';
                ctx.strokeStyle = '#cbd5e1';
                ctx.lineWidth = 1;
                ctx.fillRect(x, cy, cardW, cardH);
                ctx.strokeRect(x, cy, cardW, cardH);

                if (isComp) {
                    const imgRo = await svgStringToImage(renderSvgForStandard(sym, 'ro'));
                    const imgIn = await svgStringToImage(renderSvgForStandard(sym, 'intl'));
                    // Caseta RO
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(x + 8, cy + 22, 108, 52);
                    ctx.strokeStyle = '#94a3b8';
                    ctx.strokeRect(x + 8, cy + 22, 108, 52);
                    if (imgRo) ctx.drawImage(imgRo, x + 8, cy + 22, 108, 52);
                    // Caseta INTL
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(x + 124, cy + 22, 108, 52);
                    ctx.strokeRect(x + 124, cy + 22, 108, 52);
                    if (imgIn) ctx.drawImage(imgIn, x + 124, cy + 22, 108, 52);

                    ctx.fillStyle = '#92400e'; ctx.font = 'bold 9px Arial'; ctx.textAlign = 'center';
                    ctx.fillText('SR 3414 / IGR', x + 62, cy + 16);
                    ctx.fillStyle = '#0369a1';
                    ctx.fillText('FGDC / ISO 710', x + 178, cy + 16);

                    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12.5px "Segoe UI", Arial, sans-serif'; ctx.textAlign = 'left';
                    const nameTxt = isRo ? sym.nameRo : sym.nameEn;
                    ctx.fillText(nameTxt.length > 36 ? nameTxt.slice(0, 35) + '…' : nameTxt, x + 244, cy + 36);
                    ctx.fillStyle = '#64748b'; ctx.font = '10px monospace';
                    ctx.fillText(sym.code, x + 244, cy + 54);
                    if (sym.differs) {
                        ctx.fillStyle = '#b45309'; ctx.font = 'bold 9.5px Arial';
                        ctx.fillText(isRo ? '★ Convenții diferite RO ↔ Intl' : '★ Different RO ↔ Intl conventions', x + 244, cy + 72);
                    }
                } else {
                    const img = await svgStringToImage(renderSvgForStandard(sym, state.stdMode));
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(x + 8, cy + 12, 108, 52);
                    ctx.strokeStyle = '#94a3b8';
                    ctx.strokeRect(x + 8, cy + 12, 108, 52);
                    if (img) ctx.drawImage(img, x + 8, cy + 12, 108, 52);

                    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif'; ctx.textAlign = 'left';
                    const nameTxt = isRo ? sym.nameRo : sym.nameEn;
                    ctx.fillText(nameTxt.length > 29 ? nameTxt.slice(0, 28) + '…' : nameTxt, x + 126, cy + 34);
                    ctx.fillStyle = '#64748b'; ctx.font = '9.5px monospace';
                    ctx.fillText(sym.code.slice(0, 32), x + 126, cy + 52);
                }
            }
            y += Math.ceil(g.items.length / cols) * (cardH + gapY) + 12;
        }

        // Footer
        ctx.fillStyle = '#64748b';
        ctx.font = '10.5px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(isRo ? 'Referințe: SR 3414 (IGR), Hărți IGR 1:50.000, FGDC-STD-013-2006 (USGS), ISO 710' : 'References: SR 3414 (IGR), FGDC-STD-013-2006 (USGS), ISO 710', pad, H - 24);
        ctx.textAlign = 'right';
        ctx.fillText('3DGLAcademy (www.3dgeologylab.com) — PhD Eng. Lecturer Tony - Cristian Dumitriu', W - pad, H - 24);

        const a = document.createElement('a');
        a.download = `Legenda_Semne_Conventionale_${state.stdMode.toUpperCase()}_${isRo ? 'RO' : 'EN'}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    // PRINT / EXPORT PDF A4 VECTORIAL CURAT (numai simbolurile bifate!)
    function printSelectedPDF() {
        const chosen = SYMBOLS.filter(s => state.selectedIds.has(s.id));
        if (chosen.length === 0) return;
        const isRo = isRoLang();
        const isComp = (state.stdMode === 'compare');

        const grouped = [];
        CATEGORIES.filter(c => c.id !== 'ALL').forEach(c => {
            const items = chosen.filter(s => s.cat === c.id);
            if (items.length > 0) grouped.push({ cat: c, items });
        });

        const stdLabel = isComp
            ? (isRo ? 'Mod Comparativ: SR 3414 / IGR ↔ Internațional (FGDC / ISO 710)' : 'Comparative Mode: SR 3414 / IGR ↔ International (FGDC / ISO 710)')
            : (state.stdMode === 'ro' ? 'Standard: SR 3414 / IGR (România)' : 'Standard: International (FGDC-STD-013-2006 / ISO 710)');

        const sectionsHtml = grouped.map(g => {
            const itemsHtml = g.items.map(sym => {
                if (isComp) {
                    return `<div class="card card-comp">
                        <div class="svgs">
                            <div class="svg-wrap"><div class="tag ro">SR 3414 / IGR</div>${renderSvgForStandard(sym, 'ro')}</div>
                            <div class="svg-wrap"><div class="tag intl">FGDC / ISO</div>${renderSvgForStandard(sym, 'intl')}</div>
                        </div>
                        <div class="meta">
                            <div class="title">${isRo ? sym.nameRo : sym.nameEn}</div>
                            <div class="code">${sym.code}</div>
                            ${sym.diffNoteRo ? `<div class="note">${isRo ? sym.diffNoteRo : sym.diffNoteEn}</div>` : ''}
                        </div>
                    </div>`;
                }
                return `<div class="card">
                    <div class="svg-single">${renderSvgForStandard(sym, state.stdMode)}</div>
                    <div class="meta">
                        <div class="title">${isRo ? sym.nameRo : sym.nameEn}</div>
                        <div class="code">${sym.code}</div>
                    </div>
                </div>`;
            }).join('');
            return `<section class="cat-sec"><h2>${isRo ? g.cat.ro : g.cat.en}</h2><div class="grid ${isComp ? 'g2' : 'g3'}">${itemsHtml}</div></section>`;
        }).join('');

        const html = `<!DOCTYPE html><html lang="${isRo ? 'ro' : 'en'}"><head><meta charset="utf-8">
        <title>${isRo ? 'Legendă Semne Convenționale Geologice' : 'Geological Map Symbols Legend'}</title>
        <style>
            @page { size: A4; margin: 12mm; }
            body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 16px; background: #fff; }
            .hdr { border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; }
            .hdr h1 { margin: 0; font-size: 17px; letter-spacing: 0.4px; }
            .hdr .sub { font-size: 11px; color: #475569; margin-top: 3px; }
            .no-print { margin-bottom: 12px; display: flex; gap: 8px; }
            .no-print button { padding: 7px 14px; border: none; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 12px; }
            .btn-p { background: #4f46e5; color: #fff; }
            .btn-c { background: #e2e8f0; color: #0f172a; }
            .cat-sec { margin-bottom: 14px; page-break-inside: avoid; }
            .cat-sec h2 { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.6px; border-bottom: 1px solid #94a3b8; padding-bottom: 3px; margin: 0 0 8px 0; color: #1e293b; }
            .grid { display: grid; gap: 8px; }
            .g3 { grid-template-columns: repeat(3, 1fr); }
            .g2 { grid-template-columns: repeat(2, 1fr); }
            .card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 8px; display: flex; align-items: center; gap: 8px; background: #f8fafc; page-break-inside: avoid; }
            .card-comp { flex-direction: column; align-items: stretch; gap: 5px; }
            .svgs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
            .svg-wrap { background: #fff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 3px; text-align: center; }
            .svg-wrap svg { width: 96px; height: 44px; display: block; margin: 0 auto; }
            .svg-single { background: #fff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px; flex-shrink: 0; }
            .svg-single svg { width: 88px; height: 42px; display: block; }
            .tag { font-size: 8px; font-weight: 700; text-transform: uppercase; margin-bottom: 2px; }
            .tag.ro { color: #92400e; }
            .tag.intl { color: #0369a1; }
            .title { font-size: 11px; font-weight: 700; line-height: 1.25; }
            .code { font-size: 9px; font-family: monospace; color: #64748b; margin-top: 2px; }
            .note { font-size: 9px; color: #334155; margin-top: 2px; line-height: 1.3; }
            footer { margin-top: 16px; border-top: 1px solid #cbd5e1; padding-top: 6px; font-size: 9px; color: #64748b; display: flex; justify-content: space-between; }
            @media print { .no-print { display: none !important; } body { padding: 0; } }
        </style></head><body>
            <div class="no-print">
                <button class="btn-p" onclick="window.print()">${isRo ? 'Tipărește / Salvează PDF (A4)' : 'Print / Save PDF (A4)'}</button>
                <button class="btn-c" onclick="window.close()">${isRo ? 'Închide fereastra' : 'Close window'}</button>
            </div>
            <div class="hdr">
                <div>
                    <h1>${isRo ? 'LEGENDĂ SEMNE CONVENȚIONALE GEOLOGICE' : 'GEOLOGICAL CONVENTIONAL SYMBOLS LEGEND'}</h1>
                    <div class="sub">${stdLabel} • ${chosen.length} ${isRo ? 'simboluri selectate' : 'selected symbols'}</div>
                </div>
                <div class="sub">${new Date().toLocaleDateString(isRo ? 'ro-RO' : 'en-US')}</div>
            </div>
            ${sectionsHtml}
            <footer>
                <span>${isRo ? 'Referințe: SR 3414 (1994, IGR), Hărți IGR 1:50.000, FGDC-STD-013-2006 (USGS), ISO 710' : 'References: SR 3414 (IGR), FGDC-STD-013-2006 (USGS), ISO 710'}</span>
                <span>3DGLAcademy (www.3dgeologylab.com) — PhD Eng. Lecturer Tony - Cristian Dumitriu</span>
            </footer>
            <script>setTimeout(function(){ window.print(); }, 250);</script>
        </body></html>`;

        const w = window.open('', '_blank', 'width=960,height=780');
        if (w) {
            w.document.open();
            w.document.write(html);
            w.document.close();
        } else {
            // Fallback sigur dacă popup-urile sunt blocate: descarcă direct HTML printabil
            const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `Legenda_Print_A4_${isRo ? 'RO' : 'EN'}.html`;
            a.click();
        }
    }

    // Expunere API global
    global.GEOLOGICAL_SYMBOL_CATEGORIES = CATEGORIES;
    global.GEOLOGICAL_SYMBOLS_DB = SYMBOLS;
    global.GeoSymbolsAPI = {
        state,
        CATEGORIES,
        SYMBOLS,
        PETRO_CATALOG,
        getSymById,
        getFilteredSymbols,
        renderSvgForStandard,
        drawExtendedCanvasLithPattern,
        renderSymbolsView,
        renderSymbolDetailHtml,
        openFromAnywhere,
        setCategory(catId) {
            state.cat = catId;
            renderSymbolsView();
        },
        setStdMode(m) {
            state.stdMode = m;
            renderSymbolsView();
        },
        setViewLayout(l) {
            state.viewLayout = l;
            renderSymbolsView();
        },
        toggleOnlyDiffs() {
            state.onlyDiffs = !state.onlyDiffs;
            renderSymbolsView();
        },
        toggleSelect(id) {
            if (state.selectedIds.has(id)) state.selectedIds.delete(id);
            else state.selectedIds.add(id);
            renderSymbolsView();
            if (global.stratSelectedType === 'symbol' && global.stratSelectedUnit === id && typeof global.renderStratDetailPanel === 'function') {
                global.renderStratDetailPanel(false);
            }
        },
        selectVisible() {
            getFilteredSymbols().forEach(s => state.selectedIds.add(s.id));
            renderSymbolsView();
        },
        clearSelection() {
            state.selectedIds.clear();
            renderSymbolsView();
        },
        inspectSymbol(id) {
            global.stratSelectedType = 'symbol';
            global.stratSelectedUnit = id;
            renderSymbolsView();
            if (typeof global.renderStratDetailPanel === 'function') {
                global.renderStratDetailPanel(true);
            }
        },
        exportSelectedPNG,
        printSelectedPDF
    };
})(window);
