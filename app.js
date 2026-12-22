(() => {
  const ORDER = ['onboarding', 'home', 'scan', 'result', 'breakdown', 'quiz', 'community', 'profile'];

  const HINTS = {
    onboarding: 'Clean first-impression screen explaining VeriPause in 3 seconds. Tap "Get Started" to enter the dashboard.',
    home: 'Shows Maya’s Digital Resilience Score ring, quick scan tiles, trending scam alert, and recent checks.',
    scan: 'Pick any realistic sample (Bank SMS, Fake News, or Safe Notice) and tap "Analyze Safely" to watch the check.',
    result: 'Color-coded verdict with inline phrase highlights, expandable red-flag clues, and clear safety actions.',
    breakdown: 'Teaches users *why* something is risky: lookalike domain comparison, emotional trigger bars, and 3 safe habits.',
    quiz: 'Duolingo-style daily micro-challenge. Tap "Scam / Fake" or "Looks Safe" to earn XP and boost the score.',
    community: 'Local trending scam feed with one-tap "Warn Family Circle" so one pause protects the whole household.',
    profile: 'Tracks streaks, accuracy, badges, and transparent on-device privacy toggles.'
  };

  const SCENARIOS = {
    phishing: {
      level: 'danger',
      eyebrow: 'High Risk Detected',
      title: 'Likely Phishing Scam',
      sub: 'Do not tap the link or share your OTP. 3 major red flags found.',
      score: 92,
      flagBadge: '3 red flags',
      domainBadge: 'Lookalike URL',
      raw: 'URGENT: Your bank account is SUSPENDED due to unusual activity! Verify your OTP and password in 10 minutes or lose access: http://secure-bank-kyc.xyz/login',
      annotated: '<span class="hl-red">URGENT</span>: Your bank account is <span class="hl-red">SUSPENDED</span> due to unusual activity! Verify your <span class="hl-amber">OTP and password</span> in <span class="hl-red">10 minutes</span> or lose access: <span class="hl-red">http://secure-bank-kyc.xyz/login</span>',
      flags: [
        { color: '#dc2626', title: 'Spoofed .xyz Domain', body: 'Real banks rarely use random domains like "secure-bank-kyc.xyz" or unencrypted HTTP links.' },
        { color: '#dc2626', title: 'Extreme Urgency Trap', body: 'Demanding action in "10 minutes" tries to make you panic and click before thinking.' },
        { color: '#d97706', title: 'Sensitive Credential Request', body: 'Official banks never ask for your OTP, PIN, or password through a text message link.' }
      ],
      fakeDomain: 'secure-bank-kyc.xyz',
      realDomain: 'officialbank.com',
      urgency: 94, fear: 86, cred: 12,
      why: 'Countdown warnings (“in 10 minutes!”) trigger stress so your brain skips logical checking. Legitimate banks never ask for OTPs or passwords through text links.'
    },
    fakenews: {
      level: 'warn',
      eyebrow: 'Caution Recommended',
      title: 'Unverified Viral Claim',
      sub: 'High chance of misinformation. Confirm with an official source before forwarding.',
      score: 74,
      flagBadge: '2 warning signs',
      domainBadge: 'Unverified Source',
      raw: 'BREAKING!! Government secretly closing ALL schools nationwide from tomorrow! Forward this to 10 groups right now so parents are warned!! No link needed just trust me.',
      annotated: '<span class="hl-amber">BREAKING!!</span> Government <span class="hl-amber">secretly closing ALL schools</span> nationwide from tomorrow! <span class="hl-red">Forward this to 10 groups</span> right now so parents are warned!! <span class="hl-amber">No link needed</span> just trust me.',
      flags: [
        { color: '#d97706', title: 'No Official Source Cited', body: 'Major announcements always appear on official ministry websites and established news outlets.' },
        { color: '#dc2626', title: 'Viral Chain Trigger', body: 'Asking you to "forward to 10 groups" is a classic tactic to spread panic rapidly.' }
      ],
      fakeDomain: 'no-source-cited',
      realDomain: 'education.gov.in',
      urgency: 78, fear: 71, cred: 24,
      why: 'Misinformation spreads through emotional shock and social pressure. Checking one official newsroom or government portal stops a false rumor in its tracks.'
    },
    safe: {
      level: 'safe',
      eyebrow: 'Low Risk • Verified',
      title: 'Looks Legitimate & Safe',
      sub: 'No pressure tactics, suspicious links, or credential requests were detected.',
      score: 8,
      flagBadge: '0 red flags',
      domainBadge: 'Verified .edu',
      raw: 'Friendly reminder from Oakwood Library: Your book "Digital Habits" is due this Friday. You can renew anytime via library.oakwood.edu.',
      annotated: 'Friendly reminder from <span class="hl-green">Oakwood Library</span>: Your book "Digital Habits" is due this Friday. You can renew anytime via <span class="hl-green">library.oakwood.edu</span>.',
      flags: [
        { color: '#059669', title: 'Recognized Official Domain', body: 'The link points to an authentic school library domain (.edu) with no lookalike characters.' },
        { color: '#059669', title: 'Calm, Neutral Tone', body: 'There are no threats, countdowns, or requests for passwords, OTPs, or money.' }
      ],
      fakeDomain: 'library.oakwood.edu (Checked)',
      realDomain: 'library.oakwood.edu (Match)',
      urgency: 10, fear: 5, cred: 96,
      why: 'Legitimate reminders are calm, clearly identify the sender, use verified domains, and never demand urgent secret info like OTPs or gift cards.'
    }
  };

  const QUIZ_CASES = [
    {
      avatar: '📦',
      sender: 'Delivery-Update',
      channel: 'SMS • Unknown number',
      html: 'Your parcel could not be delivered (wrong address). Pay ₹45 re-delivery fee today to avoid return: <a href="#">http://track-pkg-help.top/pay</a>',
      answer: 'scam',
      explain: '<strong>Spot on!</strong> Real couriers never use ".top" domains or demand tiny fees over random SMS links to steal card details.'
    },
    {
      avatar: '🎓',
      sender: 'Oakwood High Portal',
      channel: 'Verified school email • @oakwood.edu',
      html: 'Science Fair submissions close this Friday at 5:00 PM. Upload your slides directly inside the usual student portal. No external link required.',
      answer: 'safe',
      explain: '<strong>Nice eye!</strong> Verified .edu sender, calm tone, no pressure tactics, and directs you to the official portal you already use.'
    },
    {
      avatar: '🎁',
      sender: 'PrizeClaim Bot',
      channel: 'WhatsApp Forward • Many times forwarded',
      html: 'CONGRATS! You won a FREE iPhone 16! Share this message to 5 groups in 3 minutes and enter your UPI PIN to receive shipping cashback!',
      answer: 'scam',
      explain: '<strong>Red flags everywhere!</strong> "Share to 5 groups", countdown pressure, and asking for a UPI PIN to <em>receive</em> money are textbook scams.'
    }
  ];

  let currentScreen = 'onboarding';
  let currentScenario = 'phishing';
  let quizIndex = 0;
  let score = 78;
  let xp = 420;
  let blocked = 14;
  let answeredCorrect = 0;
  let toastTimer = null;

  const screens = document.querySelectorAll('.screen');
  const tabBar = document.getElementById('tabBar');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const sidebarBtns = document.querySelectorAll('.screen-nav-btn');
  const screenHint = document.getElementById('screenHint');

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function updateScoreUI() {
    document.getElementById('homeScore').textContent = score;
    document.getElementById('homeXP').textContent = xp;
    document.getElementById('homeBlocked').textContent = blocked;
    document.getElementById('profXP').textContent = xp;
    document.getElementById('profCaught').textContent = blocked;
    const arc = document.getElementById('scoreRingArc');
    const circumference = 220;
    arc.style.strokeDashoffset = Math.max(0, circumference - (circumference * score) / 100);
  }

  function navigate(target) {
    if (!ORDER.includes(target)) return;
    currentScreen = target;
    screens.forEach(s => s.classList.toggle('active', s.dataset.screen === target));
    const showTabs = target !== 'onboarding';
    tabBar.classList.toggle('show', showTabs);
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.goto === target));
    sidebarBtns.forEach(b => b.classList.toggle('active', b.dataset.goto === target));
    if (screenHint && HINTS[target]) {
      screenHint.innerHTML = `<strong>Screen ${ORDER.indexOf(target) + 1} of 8</strong>${HINTS[target]}`;
    }
    const activeEl = document.getElementById(`screen-${target}`);
    if (activeEl) activeEl.scrollTop = 0;
  }

  function renderScenario(key) {
    currentScenario = key;
    const s = SCENARIOS[key];
    document.getElementById('scanInput').value = s.raw;
    document.querySelectorAll('.sample-chip').forEach(c => c.classList.toggle('selected', c.dataset.sample === key));

    const vCard = document.getElementById('verdictCard');
    vCard.className = `verdict-card ${s.level}`;
    document.getElementById('verdictEyebrow').textContent = s.eyebrow;
    document.getElementById('verdictTitle').textContent = s.title;
    document.getElementById('verdictSub').textContent = s.sub;
    document.getElementById('verdictScore').textContent = String(s.score).padStart(2, '0');
    document.getElementById('flagCountBadge').textContent = s.flagBadge;
    document.getElementById('annotatedPreview').innerHTML = s.annotated;

    const flagList = document.getElementById('flagList');
    flagList.innerHTML = s.flags.map((f, idx) => `
      <div class="flag-item ${idx === 0 ? 'open' : ''}">
        <button class="flag-head" type="button">
          <span class="flag-head-left">
            <span class="flag-dot" style="background:${f.color};"></span>
            <strong>${f.title}</strong>
          </span>
          <span style="color:#94a3b8;font-size:12px;">▾</span>
        </button>
        <div class="flag-body">${f.body}</div>
      </div>
    `).join('');

    flagList.querySelectorAll('.flag-head').forEach(btn => {
      btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
    });

    document.getElementById('domainStatusBadge').textContent = s.domainBadge;
    document.getElementById('domainStatusBadge').className = `badge ${s.level === 'safe' ? 'badge-safe' : s.level === 'warn' ? 'badge-warn' : 'badge-danger'}`;
    document.getElementById('domainCompareBox').innerHTML = `
      <div class="domain-row ${s.level === 'safe' ? 'real' : 'fake'}">
        <div>
          <div style="font-size:10px;font-weight:700;opacity:0.8;text-transform:uppercase;">In this message</div>
          <code>${s.fakeDomain}</code>
        </div>
        <span class="badge ${s.level === 'safe' ? 'badge-safe' : 'badge-danger'}">${s.level === 'safe' ? '✓ Safe' : '✕ Risky'}</span>
      </div>
      <div class="domain-row real">
        <div>
          <div style="font-size:10px;font-weight:700;color:#065f46;text-transform:uppercase;">Official reference</div>
          <code>${s.realDomain}</code>
        </div>
        <span class="badge badge-safe">✓ Official</span>
      </div>
    `;

    document.getElementById('mUrgencyVal').textContent = `${s.urgency}%`;
    document.getElementById('mUrgencyBar').style.width = `${s.urgency}%`;
    document.getElementById('mFearVal').textContent = `${s.fear}%`;
    document.getElementById('mFearBar').style.width = `${s.fear}%`;
    document.getElementById('mCredVal').textContent = `${s.cred}%`;
    document.getElementById('mCredBar').style.width = `${s.cred}%`;
    document.getElementById('whyInsightText').textContent = s.why;
  }

  function renderQuiz() {
    const q = QUIZ_CASES[quizIndex];
    document.getElementById('quizStepText').textContent = `Case ${quizIndex + 1} of ${QUIZ_CASES.length}`;
    document.getElementById('quizProgressFill').style.width = `${((quizIndex + 1) / QUIZ_CASES.length) * 100}%`;
    document.getElementById('quizAvatar').textContent = q.avatar;
    document.getElementById('quizSender').textContent = q.sender;
    document.getElementById('quizChannel').textContent = q.channel;
    document.getElementById('quizMessage').innerHTML = q.html;
    const fb = document.getElementById('quizFeedback');
    fb.className = 'quiz-feedback';
    fb.innerHTML = '';
    document.getElementById('quizNextBtn').style.display = 'none';
  }

  // Global navigation clicks
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => {
      if (el.dataset.scantab) {
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === el.dataset.scantab));
      }
      navigate(el.dataset.goto);
    });
  });

  document.querySelectorAll('[data-load-scenario]').forEach(el => {
    el.addEventListener('click', () => {
      renderScenario(el.dataset.loadScenario);
      navigate('result');
    });
  });

  // Segmented tabs in Quick Scan
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.tab === 'link') {
        document.getElementById('scanInput').value = 'http://secure-bank-kyc.xyz/login?verify=urgent';
      } else if (btn.dataset.tab === 'image') {
        document.getElementById('scanInput').value = '[Screenshot detected] OCR extracted: "Claim your free scholarship refund by entering your UPI PIN at gov-refund-claim.xyz"';
      } else {
        renderScenario(currentScenario);
      }
    });
  });

  document.querySelectorAll('[data-sample]').forEach(el => {
    el.addEventListener('click', () => renderScenario(el.dataset.sample));
  });

  document.getElementById('clearScanBtn').addEventListener('click', () => {
    document.getElementById('scanInput').value = '';
    showToast('Scanner cleared');
  });

  document.getElementById('pasteBtn').addEventListener('click', () => {
    renderScenario('fakenews');
    showToast('Sample forward pasted');
  });

  document.getElementById('analyzeBtn').addEventListener('click', () => {
    const overlay = document.getElementById('analyzingOverlay');
    const fill = document.getElementById('analyzingFill');
    const step = document.getElementById('analyzingStep');
    overlay.classList.add('show');
    fill.style.width = '18%';
    step.textContent = 'Checking URL reputation safely offline…';
    setTimeout(() => { fill.style.width = '64%'; step.textContent = 'Detecting urgency & social-engineering cues…'; }, 420);
    setTimeout(() => { fill.style.width = '100%'; step.textContent = 'Preparing plain-language verdict…'; }, 850);
    setTimeout(() => {
      overlay.classList.remove('show');
      fill.style.width = '0%';
      navigate('result');
    }, 1150);
  });

  document.getElementById('blockBtn').addEventListener('click', () => {
    blocked += 1;
    score = Math.min(100, score + 1);
    updateScoreUI();
    showToast('Blocked & added to local scam shield ✓');
  });

  document.getElementById('warnFamilyFromResult').addEventListener('click', () => {
    showToast('Safe warning sent to Mom, Dad & Grandma ✓');
  });

  document.getElementById('shareVerdictBtn').addEventListener('click', () => {
    showToast('Safe screenshot summary copied');
  });

  document.querySelectorAll('[data-warn]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`Alerted Family Circle about ${btn.dataset.warn} ✓`);
    });
  });

  document.getElementById('inviteCircleBtn').addEventListener('click', () => {
    showToast('Invite link copied for trusted contact');
  });

  // Quiz interactions
  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = QUIZ_CASES[quizIndex];
      const fb = document.getElementById('quizFeedback');
      const isRight = btn.dataset.answer === q.answer;
      fb.className = `quiz-feedback show ${isRight ? 'correct' : 'wrong'}`;
      fb.innerHTML = isRight
        ? `${q.explain}`
        : `<strong>Good try!</strong> ${q.explain}`;
      if (isRight) {
        xp += 25;
        answeredCorrect += 1;
        score = Math.min(100, score + 1);
        updateScoreUI();
        showToast('+25 XP! Resilience score increased');
      }
      document.getElementById('quizNextBtn').style.display = 'inline-flex';
      document.getElementById('quizNextBtn').textContent = quizIndex < QUIZ_CASES.length - 1 ? 'Next Challenge →' : 'Finish & View Progress →';
    });
  });

  document.getElementById('quizNextBtn').addEventListener('click', () => {
    if (quizIndex < QUIZ_CASES.length - 1) {
      quizIndex += 1;
      renderQuiz();
    } else {
      quizIndex = 0;
      renderQuiz();
      navigate('profile');
      showToast('Daily Scam Lab complete! 🎉');
    }
  });

  // Settings toggles
  document.querySelectorAll('.toggle').forEach(t => {
    t.addEventListener('click', () => {
      t.classList.toggle('on');
      showToast(t.classList.contains('on') ? 'Protection enabled' : 'Setting turned off');
    });
  });

  // Prev / Next + Keyboard shortcuts
  document.getElementById('prevBtn').addEventListener('click', () => {
    const i = ORDER.indexOf(currentScreen);
    navigate(ORDER[(i - 1 + ORDER.length) % ORDER.length]);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    const i = ORDER.indexOf(currentScreen);
    navigate(ORDER[(i + 1) % ORDER.length]);
  });
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') document.getElementById('nextBtn').click();
    if (e.key === 'ArrowLeft') document.getElementById('prevBtn').click();
  });

  // URL query support for screenshot capture (?screen=home&capture=1)
  renderScenario('phishing');
  renderQuiz();
  updateScoreUI();

  const params = new URLSearchParams(window.location.search);
  if (params.get('capture') === '1') {
    document.body.classList.add('capture-mode');
  }
  const initialScreen = params.get('screen');
  if (initialScreen && ORDER.includes(initialScreen)) {
    navigate(initialScreen);
  }
})();
