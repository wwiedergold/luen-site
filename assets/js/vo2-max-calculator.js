(function() {
    'use strict';

    // FRIEND registry, Kaminsky LA et al., Mayo Clin Proc. 2015;90(11):1515-1523. Same table as the Luen app.
    // Pairs of [VO2 Max, percentile]. The registry covers ages 20 to 79.
    var DATA = {
        male: {
            '20-29': [[29.0,5],[32.1,10],[40.1,25],[48.0,50],[55.2,75],[61.8,90],[66.3,95]],
            '30-39': [[27.2,5],[30.2,10],[35.9,25],[42.4,50],[49.2,75],[56.5,90],[59.8,95]],
            '40-49': [[24.2,5],[26.8,10],[31.9,25],[37.8,50],[45.0,75],[52.1,90],[55.6,95]],
            '50-59': [[20.9,5],[22.8,10],[27.1,25],[32.6,50],[39.7,75],[45.6,90],[50.7,95]],
            '60-69': [[17.4,5],[19.8,10],[23.7,25],[28.2,50],[34.5,75],[40.3,90],[43.0,95]],
            '70+': [[16.3,5],[17.1,10],[20.4,25],[24.4,50],[30.4,75],[36.6,90],[39.7,95]]
        },
        female: {
            '20-29': [[21.7,5],[23.9,10],[30.5,25],[37.6,50],[44.7,75],[51.3,90],[56.0,95]],
            '30-39': [[19.0,5],[20.9,10],[25.3,25],[30.2,50],[36.1,75],[41.4,90],[45.8,95]],
            '40-49': [[17.0,5],[18.8,10],[22.1,25],[26.7,50],[32.4,75],[38.4,90],[41.7,95]],
            '50-59': [[16.0,5],[17.3,10],[19.9,25],[23.4,50],[27.6,75],[32.0,90],[35.9,95]],
            '60-69': [[13.4,5],[14.6,10],[17.2,25],[20.0,50],[23.8,75],[27.0,90],[29.4,95]],
            '70+': [[13.1,5],[13.6,10],[15.6,25],[18.3,50],[20.8,75],[23.1,90],[24.1,95]]
        }
    };

    function getAgeGroup(age) {
        if (age < 30) return '20-29';
        if (age < 40) return '30-39';
        if (age < 50) return '40-49';
        if (age < 60) return '50-59';
        if (age < 70) return '60-69';
        return '70+';
    }

    function interpolate(vo2, table) {
        if (vo2 <= table[0][0]) return table[0][1];
        if (vo2 >= table[table.length - 1][0]) return table[table.length - 1][1];
        for (var i = 0; i < table.length - 1; i++) {
            if (vo2 >= table[i][0] && vo2 <= table[i + 1][0]) {
                var range = table[i + 1][0] - table[i][0];
                var pctRange = table[i + 1][1] - table[i][1];
                var ratio = (vo2 - table[i][0]) / range;
                return Math.round(table[i][1] + ratio * pctRange);
            }
        }
        return 50;
    }

    function getMedian(table) {
        for (var i = 0; i < table.length - 1; i++) {
            if (table[i][1] <= 50 && table[i + 1][1] >= 50) {
                return table[i][1] === 50 ? table[i][0] : table[i + 1][0];
            }
        }
        return table[Math.floor(table.length / 2)][0];
    }

    var isDe = (document.documentElement.lang || 'en').slice(0, 2) === 'de';

    function getCategory(pct) {
        if (isDe) {
            if (pct >= 95) return { label: 'Hervorragend', bg: '#D4EDED', color: '#2F6F6F' };
            if (pct >= 80) return { label: 'Ausgezeichnet', bg: '#D4EDED', color: '#2F6F6F' };
            if (pct >= 60) return { label: 'Gut', bg: '#DFF0D8', color: '#3C763D' };
            if (pct >= 40) return { label: 'Durchschnitt', bg: '#FFF3CD', color: '#856404' };
            if (pct >= 20) return { label: 'Leicht unter Durchschnitt', bg: '#FFF3CD', color: '#856404' };
            if (pct >= 5)  return { label: 'Unterdurchschnittlich', bg: '#F0DEDE', color: '#8B4A4A' };
            return { label: 'Schlecht', bg: '#F0DEDE', color: '#8B4A4A' };
        }
        if (pct >= 95) return { label: 'Superior', bg: '#D4EDED', color: '#2F6F6F' };
        if (pct >= 80) return { label: 'Excellent', bg: '#D4EDED', color: '#2F6F6F' };
        if (pct >= 60) return { label: 'Good', bg: '#DFF0D8', color: '#3C763D' };
        if (pct >= 40) return { label: 'Average', bg: '#FFF3CD', color: '#856404' };
        if (pct >= 20) return { label: 'Slightly Below Average', bg: '#FFF3CD', color: '#856404' };
        if (pct >= 5)  return { label: 'Below Average', bg: '#F0DEDE', color: '#8B4A4A' };
        return { label: 'Poor', bg: '#F0DEDE', color: '#8B4A4A' };
    }

    function getDescription(pct, sex) {
        if (isDe) {
            var groupDe = sex === 'female' ? 'Frauen' : 'Männer';
            if (pct >= 95) return 'Deine VO2 Max liegt in den oberen 5 % der ' + groupDe + ' deines Alters. Diese Cardiofitness ist typisch für trainierte Ausdauersportler.';
            if (pct >= 80) return 'Deine VO2 Max spricht für eine ausgezeichnete kardiovaskuläre Fitness. Du bist fitter als etwa ' + pct + ' % der ' + groupDe + ' deines Alters.';
            if (pct >= 60) return 'Deine VO2 Max liegt über dem Durchschnitt. Du bist fitter als etwa ' + pct + ' % der ' + groupDe + ' deines Alters. Regelmäßiges Training kann sie weiter steigern.';
            if (pct >= 40) return 'Deine VO2 Max liegt nahe der Mitte für ' + groupDe + ' deines Alters. Hochintensive Intervalle können weitere Verbesserungen bringen.';
            if (pct >= 20) return 'Deine VO2 Max liegt etwas unter der Mitte für ' + groupDe + ' deines Alters. Regelmäßiges aerobes Training kann sie in 6–12 Wochen verbessern.';
            if (pct >= 5)  return 'Deine VO2 Max ist unterdurchschnittlich für ' + groupDe + ' deines Alters. Eine konstante aerobe Routine 3–5 Mal pro Woche kann einen spürbaren Unterschied machen.';
            return 'Deine VO2 Max ist niedriger als bei den meisten ' + groupDe + ' deines Alters. Erwäge ein strukturiertes Trainingsprogramm und sprich mit deinem Arzt.';
        }
        var group = sex === 'female' ? 'women' : 'men';
        if (pct >= 95) return 'Your VO2 Max is in the top 5% of ' + group + ' your age. This level of cardio fitness is typical of trained endurance athletes.';
        if (pct >= 80) return 'Your VO2 Max indicates excellent cardiovascular fitness. You are fitter than roughly ' + pct + '% of ' + group + ' your age.';
        if (pct >= 60) return 'Your VO2 Max is above average. You are fitter than roughly ' + pct + '% of ' + group + ' your age. Consistent training can push this higher.';
        if (pct >= 40) return 'Your VO2 Max is close to the midpoint for ' + group + ' your age. Adding high-intensity intervals to your routine can drive further improvement.';
        if (pct >= 20) return 'Your VO2 Max is slightly below the midpoint for ' + group + ' your age. Regular aerobic exercise can improve this over 6-12 weeks.';
        if (pct >= 5)  return 'Your VO2 Max is below average for ' + group + ' your age. A consistent aerobic exercise routine 3-5 times per week can make a meaningful difference.';
        return 'Your VO2 Max is lower than most ' + group + ' your age. Consider starting a structured exercise program and speaking with your doctor.';
    }

    function ordinal(n) {
        if (isDe) return n + '.';
        var s = ['th','st','nd','rd'];
        var v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    function scrollBehavior() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    }

    var sex = 'male';
    var currentTable = null;
    var currentVo2 = null;

    var toggleBtns = document.querySelectorAll('.toggle-btn');
    toggleBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            toggleBtns.forEach(function(b) {
                b.classList.remove('active');
                b.setAttribute('aria-checked', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-checked', 'true');
            sex = this.getAttribute('data-value');
        });
    });

    var slider = document.getElementById('whatif-slider');
    var whatifValue = document.getElementById('whatif-value');
    var whatifResult = document.getElementById('whatif-result');

    slider.addEventListener('input', function() {
        if (!currentTable) return;
        var val = parseFloat(this.value);
        whatifValue.textContent = val.toFixed(1) + ' ml/kg/min';
        var newPct = interpolate(val, currentTable);
        var diff = val - currentVo2;
        var sign = diff > 0 ? '+' : '';
        whatifResult.innerHTML = isDe
            ? 'Bei <strong>' + val.toFixed(1) + '</strong> ml/kg/min (' + sign + diff.toFixed(1) + ') lägst du im <strong>' + ordinal(newPct) + '</strong> Perzentil.'
            : 'At <strong>' + val.toFixed(1) + '</strong> ml/kg/min (' + sign + diff.toFixed(1) + '), you would be in the <strong>' + ordinal(newPct) + '</strong> percentile.';
    });

    function parseRoundedInt(id) {
        var raw = document.getElementById(id).value;
        if (raw === '' || raw === null) return NaN;
        var num = Number(raw);
        if (!isFinite(num)) return NaN;
        return Math.round(num);
    }

    function parseRoundedTenth(id) {
        var raw = document.getElementById(id).value;
        if (raw === '' || raw === null) return NaN;
        var num = Number(raw);
        if (!isFinite(num)) return NaN;
        return Math.round(num * 10) / 10;
    }

    function currentInputsValid() {
        var age = parseRoundedInt('age-input');
        var vo2 = parseRoundedTenth('vo2-input');
        return age >= 20 && age <= 99 && vo2 >= 10 && vo2 <= 90;
    }

    function clearResult() {
        var resultEl = document.getElementById('result');
        resultEl.classList.remove('visible');
        document.getElementById('result-percentile').textContent = '--';
        document.getElementById('result-vo2').textContent = '--';
        document.getElementById('result-median').textContent = '--';
        document.getElementById('result-description').textContent = '';
        document.getElementById('result-category').textContent = '--';
        document.getElementById('result-bar-fill').style.width = '0%';
        currentTable = null;
        currentVo2 = null;
        if (whatifValue) whatifValue.textContent = '';
        if (whatifResult) whatifResult.textContent = '';
    }

    document.getElementById('calc-submit').addEventListener('click', function() {
        var age = parseRoundedInt('age-input');
        var vo2 = parseRoundedTenth('vo2-input');

        if (!age || age < 20 || age > 99) {
            clearResult();
            document.getElementById('age-input').focus();
            return;
        }
        if (!vo2 || vo2 < 10 || vo2 > 90) {
            clearResult();
            document.getElementById('vo2-input').focus();
            return;
        }

        var ageGroup = getAgeGroup(age);
        var table = DATA[sex][ageGroup];
        currentTable = table;
        currentVo2 = vo2;

        var percentile = interpolate(vo2, table);
        var median = getMedian(table);
        var category = getCategory(percentile);
        var description = getDescription(percentile, sex);

        document.getElementById('result-percentile').textContent = ordinal(percentile);
        document.getElementById('result-vo2').textContent = vo2.toFixed(1) + ' ml/kg/min';
        document.getElementById('result-median').textContent = median.toFixed(1) + ' ml/kg/min';
        document.getElementById('result-description').textContent = description;

        var catEl = document.getElementById('result-category');
        catEl.textContent = category.label;
        catEl.style.background = category.bg;
        catEl.style.color = category.color;

        var barFill = document.getElementById('result-bar-fill');
        barFill.style.width = '0%';
        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                barFill.style.width = Math.max(2, percentile) + '%';
            });
        });

        var sliderMin = Math.max(10, Math.floor(vo2 - 10));
        var sliderMax = Math.min(70, Math.ceil(vo2 + 15));
        slider.min = sliderMin;
        slider.max = sliderMax;
        slider.value = vo2;
        whatifValue.textContent = vo2.toFixed(1) + ' ml/kg/min';
        whatifResult.innerHTML = isDe
            ? 'Ziehe den Schieberegler, um zu sehen, wie eine Änderung der VO2 Max dein Perzentil beeinflussen würde.'
            : 'Drag the slider to explore how a change in VO2 Max would affect your percentile.';

        var resultEl = document.getElementById('result');
        resultEl.classList.add('visible');
        resultEl.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });

        if (window.luenTrack) {
            window.luenTrack('calculator_complete', {
                calculator: 'vo2_percentile',
                lang: document.documentElement.lang || 'en'
            });
        }
    });

    ['age-input', 'vo2-input'].forEach(function(id) {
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
