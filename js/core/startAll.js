function startFormalPortal() {
  if (!DOM.searchInput) return;

  STATE.onSearchInput.push((val) => {
    if (val === 'formal' || val === 'main') {
      DOM.searchInput.value = '';
      const toast = document.createElement('div');
      toast.style.cssText = 'position:fixed;top:28px;left:50%;transform:translateX(-50%);padding:12px 24px;border-radius:999px;background:rgba(5,10,35,0.96);border:2px solid #facc15;color:#fef08a;font-weight:800;font-size:13px;letter-spacing:0.6px;z-index:999999;box-shadow:0 12px 32px rgba(0,0,0,0.85),0 0 24px rgba(250,204,21,0.6);';
      toast.textContent = '🏛️ Returning to Beyond The Manger: Official Showcase...';
      document.body.appendChild(toast);

      playBeep(587.33, 0.08, 'sine', 0.04);
      setTimeout(() => playBeep(783.99, 0.14, 'sine', 0.045), 75);

      setTimeout(() => {
        window.location.href = 'https://voxxiethelamb.github.io/beyondthemanger/';
      }, 650);
      return true;
    }
    return false;
  });
}
const MAINTENANCE_MODE = true;

function initMaintenanceScreen() {
  if (!MAINTENANCE_MODE) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get('dev') === 'psalms' || sessionStorage.getItem('afcs_maint_bypass') === 'true') {
    sessionStorage.setItem('afcs_maint_bypass', 'true');
    return;
  }

  const overlay = document.createElement('div');
  overlay.id = 'afcs-maintenance-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at top,#0c1e3e 0%,#030712 85%);color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;';

  overlay.innerHTML = `
    <div style="max-width:520px;width:100%;background:rgba(15,23,42,0.92);border:2px solid #38bdf8;border-radius:20px;padding:32px 24px;box-shadow:0 24px 60px rgba(0,0,0,0.85),0 0 36px rgba(56,189,248,0.28);">
      <div style="display:inline-block;padding:5px 14px;border-radius:999px;background:rgba(250,204,21,0.15);border:1px solid #facc15;color:#fde047;font-size:11.5px;font-weight:800;letter-spacing:1px;margin-bottom:14px;">
        🛠️ PASKONG AFCS 2026 • GRADE 7 – PSALMS
      </div>
      <h1 style="margin:0 0 10px 0;font-size:clamp(1.7rem,4vw,2.2rem);font-weight:900;color:#ffffff;">
        Under Maintenance!
      </h1>
      <p style="margin:0 0 18px 0;font-size:0.98rem;line-height:1.55;color:#cbd5e1;">
        We're polishing up <strong style="color:#38bdf8;">Beyond The Manger</strong> and squashing a few bugs behind the scenes. Check back soon for the full showcase!
      </p>
      <div style="padding:12px 16px;border-radius:12px;background:rgba(2,132,199,0.14);border:1px solid rgba(56,189,248,0.35);font-size:0.85rem;color:#bae6fd;">
        📅 <strong>Live Showtime:</strong> December 17, 2026 • AFCS Covered Court
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'm') {
      sessionStorage.setItem('afcs_maint_bypass', 'true');
      overlay.remove();
      document.body.style.overflow = '';
    }
  });
}
function startAll() {
  initMaintenanceScreen();
  createPeople();
  startSupabaseBackend();
  startAfcsCoinGuard();
  startFormalPortal();
  startAudioControls();
  startAfcsShopData();
  startAfcsShopEffects();
  if (typeof window.shopHookAudioPlay === 'function') window.shopHookAudioPlay();
  startPraiseBGM();
  startDoomsdayRift();
  startNGuest();
  startTheArchives();
  startDynamicTabPanel();
  startUziAlterEgo();
  startSolverOverhaul();
  startSolverCursor();
  startSolverContextMenu();
  startEpicStorm();
  bdayParty();
  startCynDesktopPet();
  startWhackACyn();
  startTradingCardData();
  startTradingCardBinderUI();
  startPortraitBadges();
  startCompareBattleData();
  startCompareBattleUI();
  startOnlineBattleNet();
  startOnlineBattleUI();
  startPjskData();
  startPjskUI();
  startBadgeLegend();
  startSimonLightboardGame();
  startChessBotsData();
  startChessBotsUI();
  alphaBetaThing();
  startConsoleSignature();
  navBarThing();
  startImageFallback();
  startDecorativeWaves();
  startHamiltonCursor();
  startHamiltonContextMenu();
  startParticleCanvas();
  startCursorGlow();
  startPortraitPhysics();
  startFaqSection();
  startFeedbackSection();
  startScrollEffects();
  startTimeOfDayTheme();
  startNightSkyStars();
  searchThings();
  filterCards();
  startSidePanel();
  startCompareModal();
  startPlaybillModal();
  startDoomsdayCursor();
  startDoggieWaveCursor();
  startGriefContextMenu();
  startFaithianCursorAndRally();
  startFaithianContextMenu();
  startDoomsdayContextMenu();
  startTourGuide();
  startScriptureCard();
  startWeatherWidget();
  startCalendarExport();
  startVenueFloorPlan();
  startVenueFacts();
  startTimeline();
  startCountdown();
  startModalsAndShortcuts();
  startSearchSecrets();
  lebronJames();
  startLeonhardEuler();
  startNewtonAlterEgo();
  startCurryGuest();
  startJordanAlterEgo();
  startHamiltonGuest();
  startBurrAlterEgo();
  startEinsteinGuest();
  startGalileoAlterEgo();
  startMusicalScale();
  startCharacterInteractions();
  startCornerstoneShimmer();
  startPersonRecognitionProtocol();
  startTrailerControls();
  startHiddenBugBSOD();
  startEpicCursorAndStorm();
  startEpicContextMenu();
  startMischievousLightCursor();
  startMischievousLightContextMenu();
  startCuriousLightCursor();
  startCuriousLightContextMenu();
  spawnNullSphere();
  startPartyHackerCursor();
  startPartyHackerContextMenu();
  startGuidingLightCursor();
  startGuidingLightContextMenu();
  startDoorsGameData();
  startDoorsCore();
  startDoorsCorridor();
  startDoorsEntities();
  startDoorsLibrary();
  startDoorsKeyRoom();
  startDoorsFinaleAndRun();
  startBurjElevatorData();
  startBurjElevatorPuzzlesA();
  startBurjElevatorPuzzlesB();
  startBurjElevatorModal();
  startBurjElevatorController();
  startGdDeadlockedData();
  startGdDeadlockedLevel();
  startGdDeadlockedEngine();
  startGdDeadlockedUI();
  startBuckshotData();
  startBuckshotAI();
  startBuckshotModal();
  startBuckshotController();
  startArcadeHubData();
  startArcadeHubUI();
  startArcadeHubHook();
  startArcadeCompareEntry();
  startWordleData();
  startWordleUI();
  startHangmanData();
  startHangmanUI();
  startMinesweeperData();
  startMinesweeperEngine();
  startMinesweeperUI();
  startAfcsShopUI();
  start2048Data();
  start2048Engine();
  start2048UI();
  startHideUiToggle();
  startBlackjackData();
  startBlackjackEngine();
  startBlackjackUI();
  startSurviveSolverData();
  startSurviveSolverEngine();
  startSurviveSolverUI();
  startDoggieGuest();
  startTeslaGuest();
  handleDoubleClick();
  startArchivesCursor();
  startArchivesContextMenu();

}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAll);
} else {
  startAll();
}

