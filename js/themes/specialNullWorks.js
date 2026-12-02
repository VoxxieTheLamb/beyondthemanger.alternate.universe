let cynHistoryTrapped = false;
function lockCynHistory() {
    if (cynHistoryTrapped) return;
    cynHistoryTrapped = true;
    history.pushState({ cynSolverTrap: true }, '', window.location.href);
}
