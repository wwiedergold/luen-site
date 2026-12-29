(function() {
    'use strict';

    // Mean sleep heart rate (bpm) from Apple Heart and Movement Study, 2026, Table 7.
    // n=57,582 Watch users with 7+ nights of sleep data, Jan 2021–Feb 2025.
    var MEANS = {
        male:   { '18-19': 59.6, '20-29': 56.6, '30-39': 58.1, '40-49': 59.1, '50-59': 59.1, '60-69': 57.4, '70-79': 55.9, '80-89': 55.4 },
        female: { '18-19': 62.2, '20-29': 62.9, '30-39': 63.9, '40-49': 64.1, '50-59': 62.4, '60-69': 60.6, '70-79': 59.4, '80-89': 59.3 }
    };

    // Overnight-average percentile anchors from published 24-hour ECG night-time
    // values in healthy adults aged 50–65. Shifted by the Apple Watch study mean
    // for the user's age and sex so younger and older adults are not scored
    // against a single decade. This is an estimate, not a clinical ranking.
    var REF = {
        male:   { mean: 59.1, points: [[50, 95], [57, 75], [63, 50], [68, 25], [79, 5]] },
        female: { mean: 62.4, points: [[53, 95], [60, 75], [65, 50], [71, 25], [80, 5]] }
    };

    var COPY = {
        en: {
            athlete: 'Lower than most',
            excellent: 'Lower overnight',
            good: 'Near average',
            average: 'Typical',
            below: 'Higher overnight',
            high: 'Well above average',
            veryLow: 'Unusually low',
            vsAvg: 'Study average',
            descLower: 'Your overnight average is lower than the Apple Watch study average for your age and sex. In healthy adults, a lower sleeping heart rate often tracks with better cardiovascular fitness. One night can vary a lot, so use a 7-night average.',
            descNear: 'Your overnight average sits close to the Apple Watch study average for your age and sex. Compare it with your own multi-night baseline rather than chasing a lower number.',
            descHigher: 'Your overnight average is higher than the Apple Watch study average for your age and sex. Alcohol, late meals, illness, heat, short sleep, and hard training days commonly raise this number. A persistent rise is worth watching.',
            descVeryLow: 'A sleeping heart rate under 40 bpm is unusually low for most adults. Some very fit people do reach the high 30s, especially as a lowest overnight reading. If you feel unwell, dizzy, or unusually tired, check with a doctor.',
            lowestNote: 'You entered a lowest overnight reading. The percentile is still scored against overnight averages, so a lowest-minute value will usually look better than your all-night average. Compare the same type of number each time.',
            errorAge: 'Enter an age between 18 and 89.',
            errorHr: 'Enter a sleeping heart rate between 30 and 120 bpm.'
        },
        de: {
            athlete: 'Niedriger als die meisten',
            excellent: 'Niedriger Nachtwert',
            good: 'Nahe am Durchschnitt',
            average: 'Typisch',
            below: 'Höherer Nachtwert',
            high: 'Deutlich über dem Schnitt',
            veryLow: 'Ungewöhnlich niedrig',
            vsAvg: 'Studiendurchschnitt',
            descLower: 'Dein nächtlicher Durchschnitt liegt unter dem Apple-Watch-Studiendurchschnitt für dein Alter und Geschlecht. Bei gesunden Erwachsenen hängt eine niedrigere Schlafherzfrequenz oft mit besserer kardiovaskulärer Fitness zusammen. Eine einzelne Nacht kann stark schwanken, deshalb ist ein Durchschnitt über 7 Nächte aussagekräftiger.',
            descNear: 'Dein nächtlicher Durchschnitt liegt nahe am Apple-Watch-Studiendurchschnitt für dein Alter und Geschlecht. Vergleiche ihn mit deiner eigenen Basis über mehrere Nächte, statt einer möglichst niedrigen Zahl hinterherzujagen.',
            descHigher: 'Dein nächtlicher Durchschnitt liegt über dem Apple-Watch-Studiendurchschnitt für dein Alter und Geschlecht. Alkohol, späte Mahlzeiten, Krankheit, Hitze, kurzer Schlaf und harte Trainingstage heben diesen Wert häufig an. Ein anhaltender Anstieg verdient Aufmerksamkeit.',
            descVeryLow: 'Eine Schlafherzfrequenz unter 40 bpm ist für die meisten Erwachsenen ungewöhnlich niedrig. Sehr fitte Menschen erreichen manchmal die hohen 30er, vor allem als nächtlichen Tiefstwert. Wenn du dich unwohl, schwindelig oder ungewöhnlich müde fühlst, lass das ärztlich abklären.',
            lowestNote: 'Du hast den niedrigsten Nachtwert eingegeben. Das Perzentil bezieht sich weiter auf nächtliche Durchschnitte, deshalb wirkt ein Tiefstwert meist besser als dein Nachtdurchschnitt. Vergleiche immer dieselbe Art von Zahl.',
            errorAge: 'Bitte ein Alter zwischen 18 und 89 eingeben.',
            errorHr: 'Bitte eine Schlafherzfrequenz zwischen 30 und 120 bpm eingeben.'
        }
    };

    var lang = (document.documentElement.lang || 'en').indexOf('de') === 0 ? 'de' : 'en';
    var t = COPY[lang];
    var sex = 'male';
    var readingType = 'average';

    function getAgeGroup(age) {
        if (age < 20) return '18-19';
        if (age < 30) return '20-29';
        if (age < 40) return '30-39';
        if (age < 50) return '40-49';
        if (age < 60) return '50-59';
        if (age < 70) return '60-69';
        if (age < 80) return '70-79';
        return '80-89';
    }

    function shiftedPoints(sexKey, ageGroup) {
        var mean = MEANS[sexKey][ageGroup];
        var shift = mean - REF[sexKey].mean;
        return REF[sexKey].points.map(function(p) {
            return [p[0] + shift, p[1]];
        });
    }

    function interpolate(bpm, table) {
        if (bpm <= table[0][0]) return table[0][1];
        if (bpm >= table[table.length - 1][0]) return table[table.length - 1][1];
        for (var i = 0; i < table.length - 1; i++) {
            if (bpm >= table[i][0] && bpm <= table[i + 1][0]) {
                var range = table[i + 1][0] - table[i][0];
                var pctRange = table[i + 1][1] - table[i][1];
                var ratio = range === 0 ? 0 : (bpm - table[i][0]) / range;
                return Math.round(table[i][1] + ratio * pctRange);
            }
        }
        return 50;
    }

    function getCategory(pct) {
        if (pct >= 90) return { label: t.athlete, bg: '#D4EDED', color: '#2F6F6F' };
        if (pct >= 70) return { label: t.excellent, bg: '#D4EDED', color: '#2F6F6F' };
        if (pct >= 50) return { label: t.good, bg: '#DFF0D8', color: '#3C763D' };
        if (pct >= 30) return { label: t.average, bg: '#FFF3CD', color: '#856404' };
        if (pct >= 10) return { label: t.below, bg: '#F0DEDE', color: '#8B4A4A' };
        return { label: t.high, bg: '#F0DEDE', color: '#8B4A4A' };
    }

    function getDescription(bpm, mean) {
        if (bpm < 40) return t.descVeryLow;
        if (bpm <= mean - 4) return t.descLower;
        if (bpm >= mean + 4) return t.descHigher;
        return t.descNear;
    }

    function ordinal(n) {
        if (lang === 'de') return n + '.';
        var s = ['th', 'st', 'nd', 'rd'];
        var v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    function parseRounded(id) {
        var raw = document.getElementById(id).value;
        if (raw === '' || raw === null) return NaN;
        var num = Number(raw);
        if (!isFinite(num)) return NaN;
        return Math.round(num);
    }

    function currentInputsValid() {
        var age = parseRounded('age-input');
        var hr = parseRounded('shr-input');
        return age >= 18 && age <= 89 && hr >= 30 && hr <= 120;
    }

    function clearResult() {
        var resultEl = document.getElementById('result');
        resultEl.classList.remove('visible');
        document.getElementById('result-percentile').textContent = '--';
        document.getElementById('result-shr').textContent = '--';
        document.getElementById('result-median').textContent = '--';
        document.getElementById('result-description').textContent = '';
        document.getElementById('result-category').textContent = '--';
        document.getElementById('result-bar-fill').style.width = '0%';
    }

    function bindToggle(selector, onChange) {
        var btns = document.querySelectorAll(selector);
        btns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                btns.forEach(function(b) {
                    b.classList.remove('active');
                    b.setAttribute('aria-checked', 'false');
                });
                this.classList.add('active');
                this.setAttribute('aria-checked', 'true');
                onChange(this.getAttribute('data-value'));
            });
        });
    }

    bindToggle('#sex-toggle .toggle-btn', function(value) { sex = value; });
    bindToggle('#reading-toggle .toggle-btn', function(value) { readingType = value; });

    function showError(id, message) {
        var el = document.getElementById(id);
        el.focus();
        el.setCustomValidity(message);
        el.reportValidity();
        el.setCustomValidity('');
    }

    document.getElementById('calc-submit').addEventListener('click', function() {
        var age = parseRounded('age-input');
        var hr = parseRounded('shr-input');

        if (!age || age < 18 || age > 89) {
            clearResult();
            showError('age-input', t.errorAge);
            return;
        }
        if (!hr || hr < 30 || hr > 120) {
            clearResult();
            showError('shr-input', t.errorHr);
            return;
        }

        var ageGroup = getAgeGroup(age);
        var mean = MEANS[sex][ageGroup];
        var table = shiftedPoints(sex, ageGroup);
        var percentile = interpolate(hr, table);
        var category = hr < 40
            ? { label: t.veryLow, bg: '#FFF3CD', color: '#856404' }
            : getCategory(percentile);
        var description = getDescription(hr, mean);
        if (readingType === 'lowest') description += ' ' + t.lowestNote;

        document.getElementById('result-percentile').textContent = ordinal(percentile);
        document.getElementById('result-shr').textContent = hr + ' bpm';
        document.getElementById('result-median').textContent = mean.toFixed(1) + ' bpm';
        document.getElementById('result-description').textContent = description;

        var catEl = document.getElementById('result-category');
        catEl.textContent = category.label;
        catEl.style.background = category.bg;
        catEl.style.color = category.color;

        var barFill = document.getElementById('result-bar-fill');
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            barFill.style.width = Math.max(2, percentile) + '%';
        } else {
            barFill.style.width = '0%';
            requestAnimationFrame(function() {
                requestAnimationFrame(function() {
                    barFill.style.width = Math.max(2, percentile) + '%';
                });
            });
        }

        var resultEl = document.getElementById('result');
        resultEl.classList.add('visible');
        resultEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    ['age-input', 'shr-input'].forEach(function(id) {
        var el = document.getElementById(id);
        el.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('calc-submit').click();
            }
        });
        el.addEventListener('input', function() {
            if (document.getElementById('result').classList.contains('visible') && !currentInputsValid()) {
                clearResult();
            }
        });
    });
})();
