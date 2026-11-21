(function($){
    var toTop = ($('#sidebar').height() - $(window).height()) + 60;

    // Profile card
    $(document).on('click', function () {
        $('#profile').removeClass('card');
    }).on('click', '#profile-anchor', function (e) {
        e.stopPropagation();
        $('#profile').toggleClass('card');
    }).on('click', '.profile-inner', function (e) {
        e.stopPropagation();
    });

    // Menu mobile : le bouton ☰ ouvre et ferme le panneau (menu + recherche)
    function setNav(open) {
        $('#header').toggleClass('nav-open', open);
        $('#nav-toggle').attr('aria-expanded', open ? 'true' : 'false');
    }
    $(document).on('click', '#nav-toggle', function (e) {
        e.stopPropagation();
        setNav(!$('#header').hasClass('nav-open'));
    }).on('click', '#main-nav-mobile', function (e) {
        e.stopPropagation();
    }).on('click', function () {
        setNav(false);
    }).on('keydown', function (e) {
        if (e.key === 'Escape') { setNav(false); }
    });

    // Recherche : la loupe ouvre le champ de l'en-tête
    function setSearch(open) {
        $('#header').toggleClass('search-open', open);
        $('#search-toggle').attr('aria-expanded', open ? 'true' : 'false');
        if (open) { $('#header-search .header-search-input').trigger('focus'); }
    }
    $(document).on('click', '#search-toggle', function (e) {
        e.stopPropagation();
        setSearch(!$('#header').hasClass('search-open'));
    }).on('click', '#header-search', function (e) {
        e.stopPropagation();
    }).on('click', function () {
        setSearch(false);
    }).on('keydown', function (e) {
        if (e.key === 'Escape') { setSearch(false); }
    });

    // Thème clair / sombre : par défaut, le réglage de l'appareil ;
    // le bouton force l'autre thème et le mémorise (localStorage).
    var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function currentTheme() {
        var t = document.documentElement.getAttribute('data-theme');
        if (t === 'dark' || t === 'light') { return t; }
        return (darkQuery && darkQuery.matches) ? 'dark' : 'light';
    }
    function syncComments() {
        // Commentaires utterances : même thème que la page
        var frame = document.querySelector('.utterances-frame');
        if (frame && frame.contentWindow) {
            frame.contentWindow.postMessage(
                { type: 'set-theme', theme: currentTheme() === 'dark' ? 'github-dark' : 'github-light' },
                'https://utteranc.es');
        }
    }
    $(document).on('click', '#theme-toggle', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        syncComments();
    });
    window.addEventListener('message', function (e) {
        // l'iframe des commentaires a fini de charger : lui donner le bon thème
        if (e.origin === 'https://utteranc.es' && document.documentElement.getAttribute('data-theme')) {
            syncComments();
        }
    });

    // Bouton EN / FR : le choix est mémorisé et passe avant la langue du navigateur
    $(document).on('click', '.lang-switcher a[hreflang]', function () {
        try { localStorage.setItem('lang', $(this).attr('hreflang')); } catch (e) {}
    });

    // To Top
    if ($('#sidebar').length) {
        $(document).on('scroll', function () {
            if ($(document).width() >= 800) {
                if(($(this).scrollTop() > toTop) && ($(this).scrollTop() > 0)) {
                    $('#toTop').fadeIn();
                    $('#toTop').css('right', $('#sidebar').offset().right);
                } else {
                    $('#toTop').fadeOut();
                }
            } else {
                $('#toTop').fadeIn();
                $('#toTop').css('right', 20);
            }
        }).on('click', '#toTop', function () {
            $('body, html').animate({ scrollTop: 0 }, 600);
        });
    }

})(jQuery);
