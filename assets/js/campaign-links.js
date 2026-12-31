(function() {
    'use strict';
    var script = document.currentScript;
    if (!script) return;
    var pt = (script.getAttribute('data-pt') || '').trim();
    var ct = (script.getAttribute('data-ct') || '').trim();
    if (!pt && !ct) return;

    document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function(link) {
        try {
            var url = new URL(link.href);
            if (pt) url.searchParams.set('pt', pt);
            // Keep each button's own campaign token (page + placement); only fill in a missing one.
            if (ct && !url.searchParams.get('ct')) url.searchParams.set('ct', ct);
            url.searchParams.set('mt', '8');
            link.href = url.toString();
        } catch (e) {}
    });
})();
