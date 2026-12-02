function getCards() {
    return Array.from(document.querySelectorAll('.PeoplePics'));
} // all it does it GET the CARDS and stuff
function getVisibleCards() {
    return getCards().filter(card => !card.classList.contains('is-filtered-out'));
} // the same but ONLY visible

