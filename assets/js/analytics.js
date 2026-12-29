(function () {
    'use strict';

    function track(name, data) {
        if (window.umami && typeof window.umami.track === 'function') {
            window.umami.track(name, data);
        }
    }

    window.luenTrack = track;

    document.addEventListener('click', function (event) {
        var link = event.target.closest('a[href*="apps.apple.com"]');
        if (!link) return;
        if (link.getAttribute('data-umami-event')) return;
        track('app_store_click', {
            placement: link.getAttribute('data-placement') || 'unknown',
            lang: document.documentElement.lang || 'en',
            page: location.pathname
        });
    });
})();
