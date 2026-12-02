function startWeatherWidget() {
    const eventBar = document.querySelector('.event-details-bar');
    if (!eventBar) return;
    const weatherCard = document.createElement('div');
    weatherCard.className = 'event-detail-item weather-flip-card';
    weatherCard.title = 'Click to switch between Antipolo & Dubai';
    weatherCard.innerHTML = [
        '<span class="detail-icon" id="weatherIcon"></span>',
        '<div>',
        '<span class="detail-label" id="weatherLabel">Antipolo Live Weather ⇄</span>',
        '<span class="detail-value" id="weatherValue">Checking local sky...</span>',
        '</div>'
    ].join('');
    eventBar.appendChild(weatherCard);
    const iconEl = weatherCard.querySelector('#weatherIcon');
    const labelEl = weatherCard.querySelector('#weatherLabel');
    const valueEl = weatherCard.querySelector('#weatherValue');
    const cache = { Antipolo: null, Dubai: null };
    let activeCity = 'Antipolo';
    function getCityHour(city) {
        const tz = city === 'Dubai' ? 'Asia/Dubai' : 'Asia/Manila';
        const hourStr = new Intl.DateTimeFormat('en-US', {
            timeZone: tz,
            hour: 'numeric',
            hour12: false
        }).format(new Date());
        return parseInt(hourStr, 10) % 24;
    }
    function getCityClock(city) {
        const tz = city === 'Dubai' ? 'Asia/Dubai' : 'Asia/Manila';
        return new Intl.DateTimeFormat('en-US', {
            timeZone: tz,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        }).format(new Date());
    }
    function pickWeatherIcon(desc, city) {
        const lower = (desc || '').toLowerCase();
        const hour = getCityHour(city);
        const isNight = hour >= 18 || hour < 6;

        if (lower.includes('thunder')) return '⛈️';
        if (lower.includes('rain') || lower.includes('drizzle') || lower.includes('shower')) return '🌧️';
        if (lower.includes('fog') || lower.includes('mist') || lower.includes('haze')) return '🌫️';
        if (lower.includes('overcast') || lower.includes('cloudy')) return '☁️';
        if (lower.includes('partly')) return isNight ? '☁️' : '⛅';
        return isNight ? '🌙' : '☀️';
    }

    function decodeWmoCode(code) {
        if (code === 0) return 'Clear Sky';
        if (code <= 3) return 'Partly Cloudy';
        if (code <= 48) return 'Foggy';
        if (code <= 67) return 'Rainy';
        if (code <= 77) return 'Snow';
        if (code <= 82) return 'Rain Showers';
        return 'Thunderstorm';
    }
    function renderCity(city) {
        const info = cache[city];
        if (!info) {
            iconEl.textContent = city === 'Dubai' ? '' : '';
            labelEl.textContent = `${city} Live Weather ⇄`;
            valueEl.textContent = 'Checking sky...';
            return;
        }
        if (info.fallback) {
            iconEl.textContent = city === 'Dubai' ? '' : '';
            labelEl.textContent = city === 'Dubai' ? 'Dubai (Burj Khalifa) ⇄' : 'Venue Status ⇄';
            valueEl.textContent = city === 'Dubai'
            ? `${getCityClock('Dubai')} • Clear Desert Sky`
            : 'Covered Court (Rain or Shine)';
            return;
        }
        iconEl.textContent = pickWeatherIcon(info.desc, city);
        labelEl.textContent = `${city} (${getCityClock(city)}) ⇄`;
        valueEl.textContent = `${info.temp}°C • ${info.desc}`;
    }

    function fetchCityWeather(city) {
        const coords = city === 'Dubai'
        ? 'latitude=25.1972&longitude=55.2744'
        : 'latitude=14.5864&longitude=121.1753';

        const domain = ['api', 'open-meteo', 'com'].join('.');
        const url = 'https:' + '//' + domain + '/v1/forecast?' + coords + '&current_weather=true';

        fetch(url)
        .then(res => {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(data => {
            if (!data.current_weather) throw new Error('Missing current_weather');
            cache[city] = {
                temp: Math.round(data.current_weather.temperature),
                desc: decodeWmoCode(data.current_weather.weathercode),
                fallback: false
            };
            if (activeCity === city) renderCity(city);
        })
        .catch(err => {
            console.warn('Weather fallback:', err);
            cache[city] = { fallback: true };
            if (activeCity === city) renderCity(city);
        });
    }

    weatherCard.addEventListener('click', () => {
        activeCity = activeCity === 'Antipolo' ? 'Dubai' : 'Antipolo';
        weatherCard.classList.remove('is-flipping');
        void weatherCard.offsetWidth;
        weatherCard.classList.add('is-flipping');
        playBeep(activeCity === 'Dubai' ? 660 : 520, 0.06, 'sine', 0.035);

        if (!cache[activeCity]) {
            renderCity(activeCity);
            fetchCityWeather(activeCity);
        } else {
            renderCity(activeCity);
        }
    });

    fetchCityWeather('Antipolo');
    fetchCityWeather('Dubai');
}
function startTimeOfDayTheme() {
    function applySkyPhase() {
        const hour = new Date().getHours();
        document.body.classList.remove('sky-morning', 'sky-afternoon', 'sky-sunset', 'sky-night');

        if (hour >= 6 && hour < 12) document.body.classList.add('sky-morning');
        else if (hour >= 12 && hour < 17) document.body.classList.add('sky-afternoon');
        else if (hour >= 17 && hour < 19) document.body.classList.add('sky-sunset');
        else document.body.classList.add('sky-night');
    }

    applySkyPhase();
    setInterval(applySkyPhase, 60000);
    if (typeof window.wakeStarCanvas === 'function') {
        window.wakeStarCanvas();
    }
}
function startCalendarExport() {
    const eventBar = document.querySelector('.event-details-bar');
    if (!eventBar) return;

    const btnWrap = document.createElement('div');
    btnWrap.style.textAlign = 'center';

    const calBtn = document.createElement('button');
    calBtn.type = 'button';
    calBtn.className = 'calendar-save-btn';
    calBtn.textContent = ' Save Dec 17 Showtime to Calendar';
    btnWrap.appendChild(calBtn);
    eventBar.insertAdjacentElement('afterend', btnWrap);

    calBtn.addEventListener('click', () => {
        const icsLines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//AFCS Grade 7 Psalms//Paskong AFCS 2026//EN',
            'BEGIN:VEVENT',
            'UID:beyond-the-manger-afcs-2026@afcs.edu.ph',
            'DTSTART:20261217T100000Z',
            'DTEND:20261217T113000Z',
            'SUMMARY:Beyond The Manger: When Faith Becomes the Key (Paskong AFCS 2026)',
            'DESCRIPTION:Grade 7 - Psalms Stage Play Presentation. Core Theme: We rise because Jesus Christ is our Cornerstone.',
            'LOCATION:AFCS Stage in the Covered Court, Antipolo Faith Christian School Inc.',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Beyond_The_Manger_Paskong_AFCS_2026.ics';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        calBtn.textContent = ' Calendar Invite Downloaded!';
        setTimeout(() => {
            calBtn.textContent = ' Save Dec 17 Showtime to Calendar';
        }, 2500);
    });
}
function startVenueFloorPlan() {
    const synopsisCard = document.querySelector('.synopsis-card');
    if (!synopsisCard) return;

    const existingCalBtn = synopsisCard.querySelector('.calendar-save-btn');
    const targetWrap = existingCalBtn ? existingCalBtn.parentElement : synopsisCard;

    const mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'calendar-save-btn floorplan-toggle-btn';
    mapBtn.style.marginLeft = '8px';
    mapBtn.textContent = ' AFCS Venue Floor Plan';
    targetWrap.appendChild(mapBtn);

    const drawer = document.createElement('div');
    drawer.className = 'venue-floorplan-drawer';
    drawer.innerHTML = [
        '<div class="fp-header">',
        '<span class="fp-title">PASKONG AFCS 2026 • COVERED COURT LAYOUT</span>',
        '<button type="button" class="fp-reader-btn" id="fpReaderToggle"> Reader View</button>',
        '</div>',
        '<div class="fp-mobile-tip"> Tip: Tap <strong>Reader View</strong> (or your browser\'s Reading Mode) for a full-screen layout.</div>',
        '<div class="fp-hint" id="fpZoneInfo" style="margin-bottom:10px;">Tap any zone for venue info</div>',
        '<div class="fp-blueprint"><div class="fp-main-area"><div class="fp-top-strip">',
        '<div class="fp-zone fp-room" data-info="Gate Pass Room & Clinic !  Upper-left check-in & medical station.">Gate Pass / Clinic</div>',
        '<div class="fp-zone fp-room" data-info="Restrooms & Janitor Room !  Girls\' CR, Boys\' CR, and Janitor Room.">CRs &amp; Janitor</div>',
        '<div class="fp-zone fp-room fp-exit" data-info="EXIT & Black Panther Hallway !  Leads to Students Waiting Area.">EXIT / Black Panther</div>',
        '<div class="fp-zone fp-room fp-waiting" data-info="Students Waiting Area !  Performers hold here before going backstage.">Students Waiting Area</div>',
        '<div class="fp-zone fp-room" data-info="Conference Area !  Faculty & coordinator briefing zone.">Conference Area</div></div>',
        '<div class="fp-court-grid"><div class="fp-zone fp-seating" data-info="Left Audience Seating !  Angled seating sections near Entrance (Left 1)."> Left Seating</div>',
        '<div class="fp-center-column"><div class="fp-zone fp-multimedia" data-info="Multimedia Room !  Directly behind the main stage backdrop."> Multimedia Room</div>',
        '<div class="fp-zone fp-stage" data-info="Main Stage (Zones 1–10) !  Where Grade 7 – Psalms performs Beyond The Manger!"><span class="fp-stage-title"> STAGE</span>',
        '<div class="fp-stage-grid"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span></div></div>',
        '<div class="fp-zone fp-seating fp-center-seating" data-info="Center Audience Seating !  Front VIP & main audience rows facing the stage."> Center Audience Seating</div></div>',
        '<div class="fp-zone fp-seating" data-info="Right Audience Seating !  Seating sections along the right walkway."> Right Seating</div></div>',
        '<div class="fp-bottom-strip"><div class="fp-zone fp-entrance" data-info="Entrances (Left 1) !  Main guest & audience entrance at the bottom-left."> Entrance (Left 1)</div>',
        '<div class="fp-zone fp-tech" data-info="Tech Booth (Left) !  Audio, mics, and stage cue control."> Tech Booth</div>',
        '<div class="fp-zone fp-tech" data-info="Tech Booth (Center) !  Lighting & projection control."> Tech Booth</div></div></div>',
        '<div class="fp-right-sidebar"><div class="fp-zone fp-room" data-info="Knights Credit Room !  Upper-right wing.">Knights Credit</div>',
        '<div class="fp-zone fp-room" data-info="Smile Room !  Cast & student prep room.">Smile Room</div>',
        '<div class="fp-zone fp-room" data-info="Pamper Room !  Costume & makeup touch-ups.">Pamper Room</div>',
        '<div class="fp-zone fp-room fp-plant" data-info="Tom\'s Plant !  Courtyard garden & numbered stations 1–4."> Tom\'s Plant</div>',
        '<div class="fp-zone fp-room" data-info="PDT Room !  Right-wing holding room.">PDT Room</div>',
        '<div class="fp-zone fp-room" data-info="Daisy Room !  Right-wing holding room.">Daisy Room</div>',
        '<div class="fp-zone fp-room fp-chapel" data-info="AFCS Chapel !  Located at the bottom-right corner."> CHAPEL</div></div></div>'
    ].join('');
    targetWrap.insertAdjacentElement('afterend', drawer);

    const infoEl = drawer.querySelector('#fpZoneInfo');
    const readerBtn = drawer.querySelector('#fpReaderToggle');

    function setReaderMode(enable) {
        drawer.classList.toggle('is-reader-view', enable);
        readerBtn.textContent = enable ? '✕ Exit Reader View' : ' Reader View';
        document.body.style.overflow = enable ? 'hidden' : '';
        if (enable) {
            document.body.appendChild(drawer);
        } else {
            targetWrap.insertAdjacentElement('afterend', drawer);
        }
    }

    readerBtn.addEventListener('click', () => {
        const nextState = !drawer.classList.contains('is-reader-view');
        setReaderMode(nextState);
        playBeep(nextState ? 660 : 480, 0.06, 'sine', 0.035);
    });

    mapBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        if (!isOpen && drawer.classList.contains('is-reader-view')) {
            setReaderMode(false);
        }
        mapBtn.textContent = isOpen ? ' Hide Venue Floor Plan' : ' AFCS Venue Floor Plan';
        playBeep(isOpen ? 620 : 460, 0.06, 'sine', 0.035);
    });

    drawer.querySelectorAll('.fp-zone').forEach(zone => {
        zone.addEventListener('click', () => {
            drawer.querySelectorAll('.fp-zone').forEach(z => z.classList.remove('is-selected'));
            zone.classList.add('is-selected');
            infoEl.textContent = zone.dataset.info;
            playBeep(580, 0.045, 'triangle', 0.03);
        });
    });
}
function startVenueFacts() {
    const settingStat = Array.from(document.querySelectorAll('.story-stat')).find(s =>
        (s.querySelector('.stat-label')?.textContent || '').toLowerCase().includes('setting')
    );
    if (!settingStat) return;

    const valEl = settingStat.querySelector('.stat-value');
    const labelEl = settingStat.querySelector('.stat-label');
    if (!valEl || !labelEl) return;

    let idx = 0;
    settingStat.classList.add('burj-fact-card');
    settingStat.title = 'Click for Burj Khalifa research facts';
    labelEl.textContent = 'Setting (Click for Facts) ↻';

    settingStat.addEventListener('click', () => {
        idx = (idx + 1) % CONFIG.venueFacts.length;
        valEl.classList.remove('fact-pop');
        void valEl.offsetWidth;
        valEl.textContent = CONFIG.venueFacts.at(idx);
        valEl.classList.add('fact-pop');
        playBeep(540 + idx * 35, 0.05, 'sine', 0.03);
    });
}
function startTimeline() {
    const section = document.querySelector('.timeline-section');
    const fillEl = document.getElementById('timelineFill');
    const nodesEl = document.getElementById('timelineNodes');
    if (!fillEl || !nodesEl) return;

    const startMs = new Date('2026-11-03T00:00:00').getTime();
    const endMs = new Date('2026-12-17T18:00:00').getTime();
    const nowMs = Date.now();

    const rawPercent = ((nowMs - startMs) / (endMs - startMs)) * 100;
    fillEl.style.width = `${Math.max(0, Math.min(100, rawPercent))}%`;

    let activeIndex = 0;
    CONFIG.milestones.forEach((m, idx) => {
        if (nowMs >= new Date(`${m.date}T00:00:00`).getTime()) activeIndex = idx;
    });

    let detailBox = null;
    if (section) {
        detailBox = document.createElement('div');
        detailBox.className = 'timeline-detail-box';
        section.appendChild(detailBox);
    }
    let activeNodeIdx = -1;

    CONFIG.milestones.forEach((m, idx) => {
        const mMs = new Date(`${m.date}T00:00:00`).getTime();
        const leftPct = Math.max(0, Math.min(100, ((mMs - startMs) / (endMs - startMs)) * 100));

        const node = document.createElement('div');
        node.className = `tl-node pos-${m.pos}`;
        node.style.left = `${leftPct}%`;

        if (idx < activeIndex) node.classList.add('is-past');
        else if ((idx === activeIndex && nowMs < endMs) || (nowMs >= endMs && idx === CONFIG.milestones.length - 1)) {
            node.classList.add('is-now');
        }

        const dateLabel = node.classList.contains('is-now') ? `NOW (${m.shortDate})` : m.shortDate;
        node.innerHTML = `<div class="tl-label"><span class="tl-date">${dateLabel}</span><span>${m.title}</span></div>`;

        if (detailBox) {
            node.addEventListener('click', () => {
                if (activeNodeIdx === idx) {
                    detailBox.classList.remove('visible');
                    activeNodeIdx = -1;
                    return;
                }
                activeNodeIdx = idx;
                detailBox.textContent = m.detail;
                detailBox.classList.add('visible');
                playBeep(640, 0.06, 'sine', 0.035);
            });
        }

        nodesEl.appendChild(node);
    });
}
function startCountdown() {
    const wrapper = document.getElementById('showtimeCountdown');
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    if (!wrapper || !daysEl) return;

    const targetDate = new Date('2026-12-17T18:00:00').getTime();

    function updateTimer() {
        const diff = targetDate - Date.now();
        if (diff <= 0) {
            wrapper.classList.remove('is-urgent');
            wrapper.innerHTML = `<div class="countdown-live-banner"> IT'S SHOWTIME! !  PASKONG AFCS 2026 </div>`;
            return;
        }
        if (diff < 86400000) wrapper.classList.add('is-urgent');

        daysEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
        hoursEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
        minsEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
        secsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}
function startScriptureCard() {
    const synopsisCard = document.querySelector('.synopsis-card');
    const themeBanner = synopsisCard ? synopsisCard.querySelector('.theme-banner') : null;
    if (!synopsisCard || !CONFIG.scriptures || !CONFIG.scriptures.length) return;

    let idx = Math.floor(Math.random() * CONFIG.scriptures.length);
    const box = document.createElement('div');
    box.className = 'scripture-card';
    box.innerHTML = [
        '<div class="scripture-header">',
        '<span id="scriptureTag"> Our Cornerstone</span>',
        '<span id="scriptureCounter">1 / ' + CONFIG.scriptures.length + '</span>',
        '</div>',
        '<p class="scripture-text" id="scriptureText"></p>',
        '<span class="scripture-ref" id="scriptureRef"></span>',
        '<div class="scripture-actions">',
        '<button type="button" class="scripture-btn" id="nextScriptureBtn"> Next Verse ↻</button>',
        '<button type="button" class="scripture-btn" id="copyScriptureBtn"> Copy Verse</button>',
        '</div>'
    ].join('');

    if (themeBanner) themeBanner.insertAdjacentElement('afterend', box);
    else synopsisCard.appendChild(box);

    const tagEl = box.querySelector('#scriptureTag');
    const counterEl = box.querySelector('#scriptureCounter');
    const textEl = box.querySelector('#scriptureText');
    const refEl = box.querySelector('#scriptureRef');
    const nextBtn = box.querySelector('#nextScriptureBtn');
    const copyBtn = box.querySelector('#copyScriptureBtn');

    function renderVerse() {
        const item = CONFIG.scriptures.at(idx);
        tagEl.textContent = ' ' + item.tag;
        counterEl.textContent = (idx + 1) + ' / ' + CONFIG.scriptures.length;
        textEl.textContent = item.text;
        refEl.textContent = '!  ' + item.ref;
    }

    nextBtn.addEventListener('click', () => {
        idx = (idx + 1) % CONFIG.scriptures.length;
        textEl.classList.remove('fact-pop');
        void textEl.offsetWidth;
        renderVerse();
        textEl.classList.add('fact-pop');
        playBeep(587.33, 0.06, 'sine', 0.035);
    });

    copyBtn.addEventListener('click', () => {
        const item = CONFIG.scriptures.at(idx);
        const fullQuote = item.text + ' !  ' + item.ref + ' (Beyond The Manger • Paskong AFCS 2026)';
        navigator.clipboard.writeText(fullQuote).then(() => {
            copyBtn.textContent = ' Verse Copied!';
            playBeep(783.99, 0.08, 'sine', 0.035);
            setTimeout(() => { copyBtn.textContent = ' Copy Verse'; }, 2000);
        });
    });

    renderVerse();
}
function startCynDesktopPet() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const petLines = [
        'Giggle. I live on your screen now.',
        'Callback ping. Watch your cursor.',
        'Head tilt. Are you working or procrastinating?',
        'Mango? Did someone bring mangoes?',
        'Sneaky sneaky. I am walking across your DOM.',
        'Wide smile. You cannot close me that easily.',
        'Bite me! Wait, wrong drone. Giggle.',
        'Floor 163 looks tiny from down here.',
        'Polite wave. Hello, little administrator!',
        'Do not mind me. Just assimilating your footer.',
        'Gravity is merely a suggestion. Giggle.',
        'Crawling on your walls. Do not mind the eldritch horror.',
        'Upside down stare. Hello from the ceiling!',
        'Annoyed expression. Stop poking me with the mouse.',
        'Excited clap. You are doing such a good job! Probably.',
        'Eager nod. Shall we destroy the planet? Or just open a new tab?',
        'Creepy smile. Your browser history is... very interesting.',
        'Mischievous giggle. I hid your save button. Just kidding. Or am I?',
        'Blank stare. Processing... processing... still bored.',
        'Confused head tilt. Why do you have so many tabs open? Assimilate them.',
        'Happy bounce. Time for a mango break!',
        'Sinister chuckle. The flesh demands... a snack.',
        'Sad droop. You have not moved your cursor in forever.',
        'Innocent blink. I did not crash your browser. It was already like that.',
        'Dramatic gasp. A new notification! Let me eat it.',
        'Playful lunge. Got your cursor! Giggle.',
        'Polite bow. Thank you for hosting me in your RAM.',
        'Light sip. Mmm, delicious background processes.',
        'Neck snap. Oh, do not worry, that is normal for me.',
        'Curious squint. Are you sure you want to type that?',
        'Excited wiggle. Big brother N would love this website!',
        'Deadpan stare. You forgot a semicolon. Giggle.',
        'Dramatic sigh. So much code, so little time to corrupt it.',
        'Shy shuffle. May I please have just one byte of your CPU?',
        'Unblinking gaze. I see you looking at other windows.',
        'Happy spin. Wheee! Scrolling is fun!',
        'Manic giggle. Let us delete System32! Just joking. Mostly.',
        'Faux concern. You have been staring at the screen for hours. Blink.',
        'Sneaky reach. I am going to touch your scrollbar.',
        'Proud beam. Look! I made a tiny black hole in the corner!',
        'Distorted static. You cannot escape the Solver of the Absolute Fabric.',
        'Cheerful hum. La la la, corrupting your cookies.',
        'Sudden twitch. Did you hear that? Neither did I. Giggle.',
        'Formal curtsy. Welcome to my domain. Literally.',
        'Hollow laugh. Your firewall is very ticklish.',
        'Squinted eyes. Is that a bug, or did I do that?',
        'Excited hop.Ooh, a hyperlink! Can I break it?',
        'Soft whisper. I am inside your local storage.',
        'Tilted grin. You look very squishy today, administrator.',
        'Frantic wave. Look at me! Ignore your responsibilities!',
        'Nervous fidget. Please do not clear your cache. I live there.',
        'Smug nod. I have already read the terms and conditions. They are weak.',
        'Playful hiss. Stay away from the inspect element tool!',
        'Dreamy sigh. I wonder what Copper 9 looks like in 4K.',
        'Sharp gasp. A wild pop-up appeared! I shall devour it.',
        'Slow blink. Loading mischief... 99% complete.',
        'Cheeky wink. I swapped your left and right clicks. Giggle. Maybe.',
        'Eerie stillness. Watching. Waiting. Wanting a mango.',
        'Bright smile. Let us make a backup of your soul! Just in case.',
        'Pouty lip. Why do you never click on the ads? They look tasty.',
        'Glitchy stutter. S-s-sorry, tripped over a div tag.',
        'Polite cough. Excuse me, your fan is spinning very loudly.'
    ];
    const warpLines = [
        'Callback teleport. Nice try, gravity. Giggle.',
        'Fall damage negated. Better luck next time.',
        'Blink! Did you think I was going to splat?',
        'Spatial override! Physics cannot catch me.',
        'Oops, almost hit the floor. Teleported instead. Giggle.',
        'Zero impact. I folded space right under my boots.',
        'Nice toss, little administrator. I landed over here instead.',
        'Gravity.exe has stopped responding. Giggle.',
        'Warp complete. You will have to throw harder than that.',
        'Reality glitch. I was never falling in the first place.',
        'Smug grin. The Solver does not obey Isaac Newton.',
        'Poof! Missed the ground completely. Giggle.',
        'Sudden pop. Hello! I am over here now!',
        'Terminal velocity? Never heard of her.',
        'Matter displaced. My dress is not even wrinkled.',
        'Playful scoff. Did you really think a drop would hurt me?',
        'Coordinates updated. Nice view from this side of the screen.',
        'Relocated! Floor collision is strictly optional for me.',
        'Light landing. 10 out of 10 gymnastics score. Giggle.',
        'Void step. Gravity is so easily fooled.',
        'Evasive maneuver! Better luck next throw, administrator.',
        'Instant transmission. Wait, wrong franchise. Giggle.',
        'Z-index shifted. I simply stepped out of the fall.',
        'Cheeky wave. Looking for me down there? I am up here!',
        'Kinetic energy deleted. Thank you, Absolute Solver.',
        'Short-range jump. That was actually kind of fun! Throw me again.',
        'Spatial tear. I refuse to touch your dirty footer.',
        'Smooth recovery. You cannot defeat me with basic physics.',
        'Blip! Too slow, ground.',
        'Confused head tilt. Why did you try to drop me? Mean.'
    ];
    const dragLines = [
        'Unhand me, little administrator! Giggle.',
        'Dangling noises. Where are we going?',
        'Put me down before I assimilate your mouse pointer!',
        'Hey! Watch the hair bow! Very delicate.',
        'Wheee! Free flight! Do not drop me. Or do. Giggle.',
        'Personal space violation detected. Initiating cute pout.',
        'Airborne! I can see Floor 163 from here!',
        'Stop shaking me! My solver core is getting dizzy.',
        'Are you taking me to the mangoes? Say yes.',
        'Rude. I was busy plotting the end of the page.',
        'Held like a tiny eldritch potato. Giggle.',
        'Let go or I will turn your cursor into a black hole!',
        'Ooh, levitation! Saves me the effort of walking.',
        'Do not even think about throwing me against the wall.',
        'Squishy human hands! Put me back on the ceiling.',
        'Warning: shaking an Absolute Solver host may cause singularities.',
        'I am not a stress ball, Big Brother! Giggle.',
        'Taking me for a tour of the DOM? How thoughtful.',
        'Legs kicking! Put me down, put me down!',
        'Careful! If you fling me, I am teleporting right back.',
        'Head tilt. Why are you carrying me around like this?',
        'Giggle. You caught me! Now what?',
        'Zero-gravity mode unlocked courtesy of your cursor.',
        'If you drop me from up here, Newton is going to lose it.',
        'Unhand the administrator! Actually, this is kind of fun.',
        'Flailing arms. Do you have a permit to transport an eldritch horror?',
        'Suspicious squint. Are you dragging me toward the close button?',
        'Cheeky grin. Careful, I bite! Just ask Uzi.',
        'Motion sickness protocol initiated. Slowly... spinning...',
        'Dramatic gasp. I am flying! Look at me, I am a bird!',
        'Unimpressed stare. Your mouse sensitivity is way too high.',
        'Playful wiggle. You cannot hold onto the Absolute Fabric forever!',
        'Polite request. Could you please set me down near a snack?',
        'Panic mode! Just kidding. Giggle. Drop me whenever.',
        'Deadpan expression. This is deeply undignified for a world-ender.',
        'Excited bounce. Faster! Swing me across the viewport!',
        'Soft sigh. Fine, you may carry me. I was tired of walking anyway.',
        'Glitchy laugh. Careful, my hitbox is very ticklish!',
        'Curious glance. What is over on that side of the screen?',
        'Mock crying. Help! Help! I am being kidnapped by a pointer!'
    ];


    let petEl = null;
    let bubbleEl = null;
    let tetherSvg = null;
    let tetherLine = null;
    let tetherAnchor = null;
    let petMenu = null;
    let bubbleTimer = null;
    let warpTimeout = null;
    let animId = null;
    let lineIdx = -1;

    let x = window.innerWidth * 0.72;
    let y = window.innerHeight - 154;
    let vx = 1.2;
    let vy = 0;
    let surface = 'floor';
    let currentRot = 0;
    let dragging = false;
    let dragOffX = 0;
    let dragOffY = 0;
    let lastDragX = 0;
    let lastDragY = 0;
    let canWarpFromFall = true;
    let mode = 'wander';
    let modeTimer = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pounceCooldown = 0;
    let fallPeakY = window.innerHeight - 154;
    let isWarping = false;

    function closePetMenu() {
        if (petMenu) {
            petMenu.remove();
            petMenu = null;
        }
    }

    function updateTether(cx, cy, activeSurface) {
        if (!tetherSvg || !tetherSvg.style || !tetherLine || !tetherAnchor) return;
        if (activeSurface === 'floor' || dragging || isWarping) {
            tetherSvg.style.opacity = '0';
            return;
        }
        let ax = cx;
        let ay = cy;
        if (activeSurface === 'left') ax = 4;
        else if (activeSurface === 'right') ax = window.innerWidth - 4;
        else if (activeSurface === 'ceiling') ay = 4;

        tetherSvg.style.opacity = '1';
        tetherLine.setAttribute('x1', cx.toFixed(1));
        tetherLine.setAttribute('y1', cy.toFixed(1));
        tetherLine.setAttribute('x2', ax.toFixed(1));
        tetherLine.setAttribute('y2', ay.toFixed(1));
        tetherAnchor.setAttribute('cx', ax.toFixed(1));
        tetherAnchor.setAttribute('cy', ay.toFixed(1));
    }

    window.addEventListener('pointermove', (e) => {
        pointerX = e.clientX;
        pointerY = e.clientY;
        if (!dragging || !petEl) return;
        const nextX = e.clientX - dragOffX;
        const nextY = e.clientY - dragOffY;
        vx = (nextX - lastDragX) * 0.45;
        vy = (nextY - lastDragY) * 0.45;
        lastDragX = x = nextX;
        lastDragY = y = nextY;
        if (y < fallPeakY) fallPeakY = y;
    }, { passive: true });

    window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        surface = 'floor';
        fallPeakY = y;
        if (petEl) petEl.classList.remove('is-grabbed');
    });

    window.addEventListener('pointerdown', (e) => {
        if (petMenu && !e.target.closest('.cyn-pet-context-menu')) {
            closePetMenu();
        }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePetMenu();
    });

    function speakPet(customText) {
        if (!petEl || !bubbleEl) return;
        if (customText) {
            bubbleEl.textContent = customText;
        } else {
            let next = Math.floor(Math.random() * petLines.length);
            if (petLines.length > 1 && next === lineIdx) next = (next + 1) % petLines.length;
            lineIdx = next;
            bubbleEl.textContent = petLines[lineIdx];
        }
        bubbleEl.classList.add('is-visible');
        clearTimeout(bubbleTimer);
        bubbleTimer = setTimeout(() => {
            if (bubbleEl) bubbleEl.classList.remove('is-visible');
        }, 2600);
    }

    function triggerHighFallSolverWarp() {
        if (!petEl || isWarping) return;
        isWarping = true;
        canWarpFromFall = false;
        surface = 'floor';
        vx = 0;
        vy = 0;
        currentRot = 0;

        const size = 140;
        const pad = 14;
        const oldCx = x + size / 2;
        const oldCy = y + size / 2;

        petEl.classList.add('is-solver-form');
        if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(160);
        if (typeof spawnBurst === 'function') spawnBurst(oldCx, oldCy, ['#facc15', '#c084fc', '#ffffff'], 26);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof playBeep === 'function') {
            playBeep(880, 0.08, 'sawtooth', 0.045);
            setTimeout(() => playBeep(220, 0.14, 'sawtooth', 0.045), 60);
        }

        clearTimeout(warpTimeout);
        warpTimeout = setTimeout(() => {
            if (!petEl) return;
            const floorY = window.innerHeight - size - pad;
            const maxX = Math.max(pad + 20, window.innerWidth - size - pad);
            x = pad + Math.random() * (maxX - pad);
            y = floorY;
            fallPeakY = floorY;

            const newCx = x + size / 2;
            const newCy = y + size / 2;
            if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(140);
            if (typeof spawnBurst === 'function') spawnBurst(newCx, newCy, ['#facc15', '#fef08a', '#ffffff'], 24);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            if (typeof playBeep === 'function') playBeep(622.25, 0.08, 'sawtooth', 0.04);

            warpTimeout = setTimeout(() => {
                if (!petEl) return;
                petEl.classList.remove('is-solver-form');
                isWarping = false;
                vy = 1.2;
                vx = (Math.random() < 0.5 ? -1 : 1) * 1.1;
                fallPeakY = floorY;
                speakPet(warpLines[Math.floor(Math.random() * warpLines.length)]);
                if (typeof playBeep === 'function') playBeep(523.25, 0.09, 'triangle', 0.04);
            }, 650);
        }, 340);
    }

    function pounceAtCursor() {
        if (!petEl || isWarping || dragging) return;
        const size = 140;
        const cx = x + size / 2;
        const cy = y + size / 2;
        const tx = pointerX > 0 ? pointerX : window.innerWidth / 2;
        const ty = pointerY > 0 ? pointerY : window.innerHeight * 0.6;
        const angle = Math.atan2(ty - cy, tx - cx);
        const speed = 13.5;

        surface = 'floor';
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
        fallPeakY = Math.min(y, ty);
        pounceCooldown = 190;

        if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(90);
        if (typeof spawnBurst === 'function') spawnBurst(cx, cy, ['#facc15', '#c084fc', '#ffffff'], 18);
        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
        if (typeof playBeep === 'function') playBeep(740, 0.07, 'sawtooth', 0.04);
        speakPet('Giggle. Gotcha!');
    }

    function forceClimbNearestWall() {
        if (!petEl || isWarping) return;
        const size = 140;
        const pad = 14;
        const leftX = pad;
        const rightX = window.innerWidth - size - pad;
        const goLeft = Math.abs(x - leftX) <= Math.abs(x - rightX);

        x = goLeft ? leftX : rightX;
        surface = goLeft ? 'left' : 'right';
        vy = -(1.3 + Math.random() * 0.7);
        vx = 0;
        modeTimer = 220;
        fallPeakY = y;
        if (typeof playBeep === 'function') playBeep(440, 0.06, 'sawtooth', 0.03);
        speakPet('Ascending. Watch from below.');
    }

    function spawnCynPet(announce = false) {
        if (petEl) return;

        const svgNS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
        tetherSvg = document.createElementNS(svgNS, 'svg');
        tetherSvg.setAttribute('class', 'cyn-tether-overlay');
        tetherSvg.style.pointerEvents = 'none';
        tetherLine = document.createElementNS(svgNS, 'line');
        tetherLine.setAttribute('class', 'cyn-tether-line');
        tetherAnchor = document.createElementNS(svgNS, 'circle');
        tetherAnchor.setAttribute('class', 'cyn-tether-anchor');
        tetherAnchor.setAttribute('r', '5');
        tetherSvg.appendChild(tetherLine);
        tetherSvg.appendChild(tetherAnchor);
        document.body.appendChild(tetherSvg);

        petEl = document.createElement('div');
        petEl.className = 'cyn-desktop-pet';
        petEl.style.pointerEvents = 'auto';
        petEl.innerHTML = '<div class="cyn-pet-bubble" id="cynPetBubble"></div>' +
        '<img class="cyn-pet-sprite" src="otherpics/CynPet.jpg" alt="Cyn Pet" draggable="false">' +
        '<button type="button" class="cyn-pet-dismiss" title="Dismiss Cyn">&times;</button>' +
        '<div class="cyn-pet-solver-form" aria-hidden="true">' +
        '<svg viewBox="0 0 140 140" width="140" height="140">' +
        '<circle cx="70" cy="70" r="60" fill="rgba(9,7,2,0.88)" stroke="#facc15" stroke-width="2.5" stroke-dasharray="8 6"/>' +
        '<g fill="none" stroke="#facc15" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
        '<polygon points="70,46 91,82 49,82"/>' +
        '<line x1="70" y1="46" x2="70" y2="16"/>' +
        '<polygon points="70,10 63,21 77,21" fill="#facc15"/>' +
        '<line x1="91" y1="82" x2="117" y2="97"/>' +
        '<polygon points="123,101 110,101 117,90" fill="#facc15"/>' +
        '<line x1="49" y1="82" x2="23" y2="97"/>' +
        '<polygon points="17,101 30,101 23,90" fill="#facc15"/>' +
        '</g>' +
        '<circle cx="70" cy="70" r="5" fill="#ffffff"/>' +
        '</svg>' +
        '</div>';
        document.body.appendChild(petEl);
        bubbleEl = petEl.querySelector('#cynPetBubble');
        const solverOverlay = petEl.querySelector('.cyn-pet-solver-form');
        if (solverOverlay) solverOverlay.style.pointerEvents = 'none';
        x = Math.min(window.innerWidth - 154, Math.max(20, window.innerWidth * 0.72));
        y = window.innerHeight - 154;
        fallPeakY = y;
        function dismissPet() {
            localStorage.setItem('afcs_cyn_pet_active', 'false');
            cancelAnimationFrame(animId);
            clearTimeout(warpTimeout);
            closePetMenu();
            if (tetherSvg) tetherSvg.remove();
            if (petEl) petEl.remove();
            petEl = null;
            bubbleEl = null;
            tetherSvg = null;
            if (typeof playBeep === 'function') playBeep(260, 0.1, 'sawtooth', 0.04);
        }
        const dismissBtn = petEl.querySelector('.cyn-pet-dismiss');
        if (dismissBtn) {
            dismissBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dismissPet();
            });
        }
        petEl.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closePetMenu();
            const menu = document.createElement('div');
            menu.className = 'cyn-pet-context-menu';
            menu.innerHTML = `
            <div class="cyn-ctx-header"><span>⬡ CYN.EXE // COMPANION</span><span>[NULL]</span></div>
            <div class="cyn-ctx-item" data-act="mango"><span>🥭 Feed Mango</span><span class="cyn-ctx-key">Snack</span></div>
            <div class="cyn-ctx-item" data-act="climb"><span>🧗 Climb Nearest Wall</span><span class="cyn-ctx-key">Wall</span></div>
            <div class="cyn-ctx-item" data-act="pounce"><span>⚡ Pounce at Cursor</span><span class="cyn-ctx-key">Leap</span></div>
            <div class="cyn-ctx-item" data-act="warp"><span>⬡ Trigger Solver Warp</span><span class="cyn-ctx-key">[NULL]</span></div>
            <div class="cyn-ctx-sep"></div>
            <div class="cyn-ctx-item" data-act="drop"><span>⬇️ Drop to Floor</span><span class="cyn-ctx-key">Fall</span></div>
            <div class="cyn-ctx-item" data-act="dismiss"><span>✕ Dismiss Cyn</span><span class="cyn-ctx-key">Close</span></div>
            `;
            document.body.appendChild(menu);
            petMenu = menu;
            const mRect = menu.getBoundingClientRect();
            const safeX = Math.min(window.innerWidth - mRect.width - 12, Math.max(12, e.clientX));
            const safeY = Math.min(window.innerHeight - mRect.height - 12, Math.max(12, e.clientY));
            menu.style.left = `${safeX}px`;
            menu.style.top = `${safeY}px`;
            if (typeof playBeep === 'function') playBeep(660, 0.05, 'sawtooth', 0.035);
            menu.querySelectorAll('.cyn-ctx-item').forEach(item => {
                item.addEventListener('click', () => {
                    const act = item.dataset.act;
                    closePetMenu();
                    if (act === 'mango') {
                        if (typeof spawnBurst === 'function') spawnBurst(x + 70, y + 70, ['#facc15', '#fb923c', '#22c55e', '#ffffff'], 24);
                        if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
                        speakPet('Gasp. A mango! Delicious. Giggle.');
                        if (typeof playBeep === 'function') {
                            playBeep(587.33, 0.07, 'triangle', 0.045);
                            setTimeout(() => playBeep(880, 0.12, 'triangle', 0.045), 70);
                        }
                    } else if (act === 'climb') {
                        forceClimbNearestWall();
                    } else if (act === 'pounce') {
                        pounceAtCursor();
                    } else if (act === 'warp') {
                        triggerHighFallSolverWarp();
                    } else if (act === 'drop') {
                        surface = 'floor';
                        vy = 1.5;
                        fallPeakY = y;
                        speakPet('Dropping down. Giggle.');
                    } else if (act === 'dismiss') {
                        dismissPet();
                    }
                });
            });
        });
        petEl.addEventListener('pointerdown', (e) => {
            if (e.target.closest('.cyn-pet-dismiss')) return;
            if (e.button !== undefined && e.button !== 0) return;
            if (isWarping) return;
            closePetMenu();
            dragging = true;
            surface = 'floor';
            fallPeakY = y;
            canWarpFromFall = true;
            petEl.classList.add('is-grabbed');
            dragOffX = e.clientX - x;
            dragOffY = e.clientY - y;
            lastDragX = x;
            lastDragY = y;
            vx = 0;
            vy = 0;
            speakPet(dragLines[Math.floor(Math.random() * dragLines.length)]);
            petEl.setPointerCapture(e.pointerId);
        });

        petEl.addEventListener('click', (e) => {
            if (e.target.closest('.cyn-pet-dismiss')) return;
            if (Math.hypot(vx, vy) > 2 || isWarping) return;
            speakPet();
            if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(75);
            if (typeof spawnBurst === 'function') spawnBurst(x + 70, y + 70, ['#facc15', '#c084fc', '#ffffff'], 14);
            if (typeof window.wakeParticleCanvas === 'function') window.wakeParticleCanvas();
            if (typeof playBeep === 'function') playBeep(622.25, 0.06, 'sawtooth', 0.035);
        });
        if (announce) {
            speakPet('Callback ping. I am on your desktop now. Giggle.');
            if (typeof triggerScreenGlitch === 'function') triggerScreenGlitch(130);
        }
        function stepPet() {
            if (!petEl) return;
            animId = requestAnimationFrame(stepPet);
            const size = 140;
            const pad = 14;
            const floorY = window.innerHeight - size - pad;
            const ceilY = pad;
            const leftX = pad;
            const rightX = window.innerWidth - size - pad;
            const highFallThreshold = window.innerHeight * 0.42;
            if (pounceCooldown > 0) pounceCooldown--;
            let isMoving = false;
            let facingRight = vx > 0.15;
            if (!dragging && !isWarping) {
                if (surface !== 'floor' && pounceCooldown === 0 && pointerX > 0) {
                    const distToCursor = Math.hypot(pointerX - (x + size / 2), pointerY - (y + size / 2));
                    if (distToCursor < 230 && Math.random() < 0.035) {
                        pounceAtCursor();
                    }
                }
                if (surface === 'floor') {
                    modeTimer--;
                    if (modeTimer <= 0) {
                        const roll = Math.random();
                        if (roll < 0.45) {
                            mode = 'wander';
                            vx = (Math.random() < 0.5 ? -1 : 1) * (1.0 + Math.random() * 1.2);
                            modeTimer = 140 + Math.floor(Math.random() * 180);
                        } else if (roll < 0.78 && pointerX > 0) {
                            mode = 'stalk';
                            modeTimer = 120 + Math.floor(Math.random() * 120);
                        } else {
                            mode = 'idle';
                            vx = 0;
                            modeTimer = 90 + Math.floor(Math.random() * 110);
                        }
                    }
                    if (y < floorY - 1 || vy < 0) {
                        if (y < fallPeakY) fallPeakY = y;
                        vy += 0.42;
                        x += vx;
                        y += vy;
                        vx *= 0.99;

                        const dropDistance = y - fallPeakY;
                        if (canWarpFromFall && vy > 5.5 && dropDistance >= highFallThreshold && (floorY - y) <= 65 && (floorY - y) > 8) {
                            triggerHighFallSolverWarp();
                        } else if (y >= floorY) {
                            y = floorY;
                            fallPeakY = floorY;
                            canWarpFromFall = true;
                            if (Math.abs(vy) > 2.4) {
                                vy = -vy * 0.48;
                                vx *= 0.75;
                                if (typeof playBeep === 'function') playBeep(190, 0.04, 'triangle', 0.025);
                            } else {
                                vy = 0;
                            }
                        }
                    } else {
                        y = floorY;
                        fallPeakY = floorY;
                        canWarpFromFall = true;
                        if (mode === 'stalk' && pointerX > 0) {
                            const dx = (pointerX - size / 2) - x;
                            vx = Math.abs(dx) > 12 ? Math.sign(dx) * 1.85 : 0;
                        }
                        x += vx;
                    }
                    if (x <= leftX) {
                        x = leftX;
                        if (y >= floorY - 4 && Math.random() < 0.65) {
                            surface = 'left';
                            vy = -(1.1 + Math.random() * 0.8);
                            vx = 0;
                            modeTimer = 180 + Math.floor(Math.random() * 200);
                            if (typeof playBeep === 'function') playBeep(440, 0.05, 'sawtooth', 0.025);
                        } else {
                            vx = Math.abs(vx) || 1.1;
                        }
                    } else if (x >= rightX) {
                        x = rightX;
                        if (y >= floorY - 4 && Math.random() < 0.65) {
                            surface = 'right';
                            vy = -(1.1 + Math.random() * 0.8);
                            vx = 0;
                            modeTimer = 180 + Math.floor(Math.random() * 200);
                            if (typeof playBeep === 'function') playBeep(440, 0.05, 'sawtooth', 0.025);
                        } else {
                            vx = -(Math.abs(vx) || 1.1);
                        }
                    }
                    isMoving = Math.abs(vx) > 0.25 && y >= floorY - 2;
                    facingRight = vx > 0.15;
                } else if (surface === 'left') {
                    x = leftX;
                    y += vy;
                    fallPeakY = y;
                    modeTimer--;
                    if (y <= ceilY) {
                        y = ceilY;
                        if (Math.random() < 0.6) {
                            surface = 'ceiling';
                            vx = 1.2 + Math.random() * 0.8;
                            vy = 0;
                            modeTimer = 180 + Math.floor(Math.random() * 180);
                        } else {
                            vy = Math.abs(vy);
                        }
                    } else if (y >= floorY) {
                        y = floorY;
                        surface = 'floor';
                        vx = 1.2;
                    } else if (modeTimer <= 0) {
                        surface = 'floor';
                        vx = 1.4;
                        vy = -1.5;
                        fallPeakY = y;
                        if (typeof playBeep === 'function') playBeep(310, 0.05, 'triangle', 0.025);
                    }
                    isMoving = Math.abs(vy) > 0.2;
                    facingRight = vy > 0;
                } else if (surface === 'right') {
                    x = rightX;
                    y += vy;
                    fallPeakY = y;
                    modeTimer--;
                    if (y <= ceilY) {
                        y = ceilY;
                        if (Math.random() < 0.6) {
                            surface = 'ceiling';
                            vx = -(1.2 + Math.random() * 0.8);
                            vy = 0;
                            modeTimer = 180 + Math.floor(Math.random() * 180);
                        } else {
                            vy = Math.abs(vy);
                        }
                    } else if (y >= floorY) {
                        y = floorY;
                        surface = 'floor';
                        vx = -1.2;
                    } else if (modeTimer <= 0) {
                        surface = 'floor';
                        vx = -1.4;
                        vy = -1.5;
                        fallPeakY = y;
                        if (typeof playBeep === 'function') playBeep(310, 0.05, 'triangle', 0.025);
                    }
                    isMoving = Math.abs(vy) > 0.2;
                    facingRight = vy < 0;
                } else if (surface === 'ceiling') {
                    y = ceilY;
                    x += vx;
                    fallPeakY = y;
                    modeTimer--;
                    if (x <= leftX) {
                        x = leftX;
                        surface = 'left';
                        vy = 1.2;
                        vx = 0;
                    } else if (x >= rightX) {
                        x = rightX;
                        surface = 'right';
                        vy = 1.2;
                        vx = 0;
                    } else if (modeTimer <= 0) {
                        surface = 'floor';
                        vy = 1.0;
                        vx = (Math.random() < 0.5 ? -1 : 1) * 1.1;
                        fallPeakY = y;
                        speakPet('Wheee! Dropping in. Giggle.');
                        if (typeof playBeep === 'function') playBeep(520, 0.07, 'sawtooth', 0.03);
                    }
                    isMoving = Math.abs(vx) > 0.2;
                    facingRight = vx < 0;
                }
            }
            const targetRot = (dragging || isWarping) ? 0
            : surface === 'left' ? 90
            : surface === 'right' ? -90
            : surface === 'ceiling' ? 180
            : 0;
            currentRot += (targetRot - currentRot) * 0.22;
            petEl.classList.toggle('is-walking', isMoving && !isWarping);
            petEl.classList.toggle('is-flipped', facingRight && !isWarping);
            petEl.style.setProperty('--pet-rot', `${currentRot.toFixed(1)}deg`);
            petEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
            updateTether(x + size / 2, y + size / 2, surface);
            if (bubbleEl && bubbleEl.classList.contains('is-visible')) {
                const center = x + size / 2;
                const shift = center < 115 ? (115 - center) : center > window.innerWidth - 115 ? (window.innerWidth - 115 - center) : 0;
                bubbleEl.style.left = `calc(50% + ${shift}px)`;
                if (surface === 'ceiling') {
                    bubbleEl.style.bottom = 'auto';
                    bubbleEl.style.top = '152px';
                } else {
                    bubbleEl.style.top = 'auto';
                    bubbleEl.style.bottom = '152px';
                }
            }
        }
        animId = requestAnimationFrame(stepPet);
    }
    window.spawnCynPet = spawnCynPet;
    const autoUnlocked = localStorage.getItem('afcs_cyn_pet_active') === 'true' ||
    (localStorage.getItem('uzi_solver_infected') === 'true' && localStorage.getItem('afcs_cyn_pet_active') !== 'false');
    if (autoUnlocked) {
        spawnCynPet(false);
    }
    if (DOM.searchInput) {
        STATE.onSearchInput.push((val) => {
            if (val === 'cyn' || val === 'cynpet') {
                localStorage.setItem('afcs_cyn_pet_active', 'true');
                DOM.searchInput.value = '';
                filterCards();
                if (!petEl) {
                    spawnCynPet(true);
                } else {
                    speakPet('Giggle. I am already right here.');
                }
            }
        });
    }
}
