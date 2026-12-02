(function () {
    const scripts = [
        'js/core/configWork.js',
        'js/core/audioAndVisuals.js',
        'js/core/backEndSupabase.js',
        'js/core/afcsShop.js',

        'js/ui/searchSection.js',
        'js/ui/sidePanelRules.js',
        'js/ui/miscModals.js',
        'js/ui/faqSection.js',
        'js/ui/archivesLore.js',

        'js/roster/peopleQuirks.js',
        'js/roster/physicsRules.js',
        'js/roster/quirkRules.js',
        'js/roster/guestCalls.js',
        'js/roster/alternateUniverse.js',
        'js/roster/charInteractions.js',
        'js/roster/doubleClick.js',

        'js/themes/themingRules.js',
        'js/themes/cursorRules.js',
        'js/themes/contextMenus.js',
        'js/themes/specialNullWorks.js',
        'js/themes/doogieIcons.js',

        'js/social/easterEggs.js',
        'js/social/holdingArea.js',

        'js/games/arcadeUI.js',
        'js/games/tradingCards.js',
        'js/games/battlingRules.js',
        'js/games/pjskDataAndUI.js',
        'js/games/chessDataAndUI.js',
        'js/games/doorsDataAndUI.js',
        'js/games/burjDataAndUI.js',
        'js/games/gdDataAndUI.js',
        'js/games/buckshotDataAndUI.js',
        'js/games/wordGamesDataAndUI.js',
        'js/games/minesweeper.js',
        'js/games/2048DataAndUI.js',
        'js/games/gamblingDataAndUI.js',
        'js/games/undertaleDataAndUI.js',
        'js/games/whackAndSimon.js',

        'js/core/startAll.js'
    ];
    const target = document.head || document.documentElement;
    scripts.forEach((src) => {
        const s = document.createElement('script');
        s.onerror = () => {
            console.error(`Failed to load: ${src}`);
        };
        s.src = src;
        s.async = false;
        target.appendChild(s);
    });
})();
