(function () {
    'use strict';

    function track(name, data) {
        try {
            if (window.umami && typeof window.umami.track === 'function') {
                return Promise.resolve(window.umami.track(name, data)).catch(function () {});
            }
        } catch (error) {
            // Analytics must never prevent navigation.
        }
        return Promise.resolve();
    }

    window.luenTrack = track;

    var handled = new WeakSet();
    var pending = false;
    var generation = 0;

    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            pending = false;
            generation++;
        }
    });

    function appStoreLink(event) {
        var node = event.target;
        if (node && node.nodeType !== 1) node = node.parentElement;
        if (!node || typeof node.closest !== 'function') return null;
        var link = node.closest('a[href]');
        if (!link) return null;
        try {
            return new URL(link.href, location.href).hostname === 'apps.apple.com' ? link : null;
        } catch (error) {
            return null;
        }
    }

    function handle(event) {
        var link = appStoreLink(event);
        if (!link) return;

        var middle = event.type === 'auxclick' && event.button === 1;
        var primary = event.type === 'click' && event.button === 0;
        if (!primary && !middle) return;

        // This handler owns App Store tracking. Remove Umami's declarative trigger
        // before its document listener runs, including for previously cached pages.
        if (link.getAttribute('data-umami-event') === 'app-store-click') {
            link.removeAttribute('data-umami-event');
        }
        if (handled.has(event)) return;
        handled.add(event);

        var url = new URL(link.href, location.href);
        var base = document.querySelector('base[target]');
        var target = link.hasAttribute('target') ? link.getAttribute('target') : (base ? base.getAttribute('target') : '');
        var normalizedTarget = (target || '').toLowerCase();
        var newContext = middle || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            link.hasAttribute('download') ||
            (normalizedTarget && normalizedTarget !== '_self' && normalizedTarget !== '_top' && normalizedTarget !== '_parent');

        // Ignore repeated clicks while the same page is already leaving for the App Store.
        if (!newContext && pending) {
            event.preventDefault();
            return;
        }

        var sent = track('app-store-click', {
            placement: link.getAttribute('data-umami-event-placement') || link.getAttribute('data-placement') || 'unknown',
            lang: link.getAttribute('data-umami-event-lang') || document.documentElement.lang || 'en',
            page: link.getAttribute('data-umami-event-page') || location.pathname,
            campaign: url.searchParams.get('ct') || link.getAttribute('data-umami-event-campaign') || ''
        });

        if (newContext || event.defaultPrevented) return;

        event.preventDefault();
        pending = true;
        var current = ++generation;
        var timer;

        function navigate() {
            if (!pending || current !== generation) return;
            clearTimeout(timer);
            pending = false;
            generation++;
            if (normalizedTarget === '_top') window.top.location.href = url.href;
            else if (normalizedTarget === '_parent') window.parent.location.href = url.href;
            else window.location.assign(url.href);
        }

        // Umami sends with fetch keepalive, so the request can finish after navigation.
        timer = setTimeout(navigate, 200);
        sent.then(navigate, navigate);
    }

    // Capture first so every placement, including dynamically inserted links, is covered.
    window.addEventListener('click', handle, true);
    window.addEventListener('auxclick', handle, true);
})();
