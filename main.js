/**
 * TeamX Main Script (Vanilla JavaScript ES6+)
 * Handles theme initialization & toggling, megamenu navigation,
 * services accordions, interactive video playlist, stats counter,
 * and accessible multilingual contact form validation.
 */
(function () {
  'use strict';

  function tr(key, fallback) {
    if (window.TeamXI18n && typeof window.TeamXI18n.t === 'function') {
      return window.TeamXI18n.t(key, fallback);
    }
    return fallback;
  }

  /* ==========================================================================
     1. Theme Management (Runs immediately to prevent FOUT)
     ========================================================================== */
  const THEME_STORAGE_KEY = 'teamx-theme';

  function getSystemTheme() {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {
      // Storage access may be blocked in private browsing
    }
    return null;
  }

  function getResolvedTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    return getSystemTheme();
  }

  function getNextTheme(currentTheme) {
    return currentTheme === 'dark' ? 'light' : 'dark';
  }

  function applyThemeToDocument(theme) {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', theme);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // Ignore private storage restrictions
    }
  }

  function updateThemeToggleUI(theme, toggleBtn) {
    const btns = toggleBtn ? [toggleBtn] : document.querySelectorAll('.theme-toggle');
    if (!btns || !btns.length) return;

    const isDark = theme === 'dark';
    const currentLang = (window.TeamXI18n && window.TeamXI18n.getCurrentLang()) || 'en';
    let label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    if (currentLang === 'de') {
      label = isDark ? 'Zum hellen Design wechseln' : 'Zum dunklen Design wechseln';
    } else if (currentLang === 'ar') {
      label = isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي';
    }

    btns.forEach(function (btn) {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-checked', isDark ? 'true' : 'false');
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || getResolvedTheme();
    const next = getNextTheme(current);
    applyThemeToDocument(next);
    updateThemeToggleUI(next);

    window.dispatchEvent(
      new CustomEvent('teamx-theme-change', { detail: { theme: next } })
    );
    return next;
  }

  // Apply theme immediately as script loads
  const immediateTheme = getResolvedTheme();
  applyThemeToDocument(immediateTheme);

  function initTheme() {
    const toggleBtns = document.querySelectorAll('.theme-toggle');
    const activeTheme = document.documentElement.getAttribute('data-theme') || getResolvedTheme();

    applyThemeToDocument(activeTheme);
    updateThemeToggleUI(activeTheme);

    toggleBtns.forEach(function (toggleBtn) {
      if (toggleBtn && !toggleBtn.dataset.themeBound) {
        toggleBtn.dataset.themeBound = 'true';
        toggleBtn.addEventListener('click', function (e) {
          e.preventDefault();
          toggleTheme();
        });
      }
    });

    // Cross-tab synchronization
    window.addEventListener('storage', function (e) {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyThemeToDocument(e.newValue);
        updateThemeToggleUI(e.newValue);
        window.dispatchEvent(
          new CustomEvent('teamx-theme-change', { detail: { theme: e.newValue } })
        );
      }
    });

    // OS theme preference change listener
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleMediaChange = function (e) {
        if (!getSavedTheme()) {
          const newTheme = e.matches ? 'dark' : 'light';
          applyThemeToDocument(newTheme);
          updateThemeToggleUI(newTheme);
          window.dispatchEvent(
            new CustomEvent('teamx-theme-change', { detail: { theme: newTheme } })
          );
        }
      };
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMediaChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleMediaChange);
      }
    }
  }

  /* ==========================================================================
     2. Megamenu Navigation & Accessibility (Services & Quick Links)
     ========================================================================== */
  function initMegamenu() {
    const menuToggles = document.querySelectorAll('.menu-toggle');
    const megaMenus = document.querySelectorAll('.mega-menu, .services-mega-menu');

    function closeAllMenus() {
      menuToggles.forEach(function (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
      });
      megaMenus.forEach(function (menu) {
        menu.classList.remove('active');
      });
    }

    menuToggles.forEach(function (toggle) {
      const controlsId = toggle.getAttribute('aria-controls');
      const targetMenu = controlsId ? document.getElementById(controlsId) : toggle.parentElement.querySelector('.mega-menu');

      if (!targetMenu) return;

      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const isCurrentlyOpen = toggle.getAttribute('aria-expanded') === 'true';

        // Close other open menus
        menuToggles.forEach(function (otherToggle) {
          if (otherToggle !== toggle) {
            otherToggle.setAttribute('aria-expanded', 'false');
          }
        });
        megaMenus.forEach(function (otherMenu) {
          if (otherMenu !== targetMenu) {
            otherMenu.classList.remove('active');
          }
        });

        const nextState = !isCurrentlyOpen;
        toggle.setAttribute('aria-expanded', String(nextState));
        targetMenu.classList.toggle('active', nextState);
      });

      targetMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          closeAllMenus();
          const nav = document.getElementById('mainNavigation') || document.querySelector('.header-nav');
          const toggleBtn = document.getElementById('mobileNavToggle');
          if (nav && toggleBtn) {
            nav.classList.remove('nav-open');
            toggleBtn.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('mobile-nav-open');
            const label = tr('menuToggle', 'Navigation Menu');
            toggleBtn.setAttribute('aria-label', label);
            toggleBtn.setAttribute('title', label);
          }
        });
      });

      targetMenu.addEventListener('focusin', function () {
        toggle.setAttribute('aria-expanded', 'true');
        targetMenu.classList.add('active');
      });

      const parentItem = toggle.closest('li');
      if (parentItem) {
        parentItem.addEventListener('focusout', function (event) {
          if (!parentItem.contains(event.relatedTarget)) {
            toggle.setAttribute('aria-expanded', 'false');
            targetMenu.classList.remove('active');
          }
        });
      }
    });

    // Close on click outside
    document.addEventListener('click', function (event) {
      let isInsideMenu = false;
      megaMenus.forEach(function (m) {
        if (m.contains(event.target)) isInsideMenu = true;
      });
      menuToggles.forEach(function (t) {
        if (t.contains(event.target)) isInsideMenu = true;
      });

      if (!isInsideMenu) {
        closeAllMenus();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        let wasOpen = false;
        menuToggles.forEach(function (toggle) {
          if (toggle.getAttribute('aria-expanded') === 'true') {
            wasOpen = true;
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
          }
        });
        megaMenus.forEach(function (menu) {
          menu.classList.remove('active');
        });
      }
    });
  }

  /* ==========================================================================
     2b. Mobile Navigation Drawer & Hamburger Toggle
     ========================================================================== */
  function initMobileNavigation() {
    const toggleBtn = document.getElementById('mobileNavToggle') || document.querySelector('.mobile-nav-toggle');
    const nav = document.getElementById('mainNavigation') || document.querySelector('.header-nav');
    if (!toggleBtn || !nav) return;

    function closeMenu() {
      toggleBtn.setAttribute('aria-expanded', 'false');
      nav.classList.remove('nav-open');
      document.body.classList.remove('mobile-nav-open');
      const label = tr('menuToggle', 'Navigation Menu');
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }

    function openMenu() {
      toggleBtn.setAttribute('aria-expanded', 'true');
      nav.classList.add('nav-open');
      document.body.classList.add('mobile-nav-open');
      const label = tr('menuClose', 'Close Navigation');
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }

    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close when tapping any link inside mobile navigation
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close on click outside header and nav
    document.addEventListener('click', function (e) {
      if (toggleBtn.getAttribute('aria-expanded') === 'true') {
        if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
          closeMenu();
        }
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggleBtn.focus();
      }
    });

    // Auto-close on resize to desktop breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth > 767 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        closeMenu();
      }
    });
  }

  /* ==========================================================================
     3. Services Details Expand / Collapse
     ========================================================================== */
  function initServices() {
    const detailButtons = document.querySelectorAll('.details-btn');
    detailButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const box = button.closest('.box');
        const description = box ? box.querySelector('.description') : null;
        if (!description) return;

        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        if (!description.textContent.trim()) {
          description.textContent = button.dataset.description || '';
        }

        description.classList.toggle('show', nextState);
        description.setAttribute('aria-hidden', String(!nextState));
        button.setAttribute('aria-expanded', String(nextState));
        button.textContent = nextState ? tr('showLess', 'Show Less') : tr('details', 'Details');
      });
    });
  }

  /* ==========================================================================
     4. Interactive Video Showcase & Lightbox Player
     ========================================================================== */
  function initVideoPlaylist() {
    const videoItems = document.querySelectorAll('.videos .holder .list ul li');
    const videoPreviewImg = document.querySelector('.videos .holder .preview img');
    const videoPreviewTitle = document.querySelector('.videos .holder .preview .info');
    const playOverlay = document.querySelector('.videos .play-overlay');

    const playlistData = [
      { id: 'subdomain', title: 'How To Create Sub Domain', duration: '05:18', durationSec: 318, poster: './assets/Articles/website.webp', tag: 'Web & DevOps' },
      { id: 'dns', title: 'Playing With The DNS', duration: '03:18', durationSec: 198, poster: './assets/Articles/uipath.webp', tag: 'Networking' },
      { id: 'vhosts', title: 'Everything About The Virtual Hosts', duration: '05:25', durationSec: 325, poster: './assets/Articles/video.webp', tag: 'Server Architecture' },
      { id: 'monitoring', title: 'How To Monitor Your Website', duration: '04:16', durationSec: 256, poster: './assets/Articles/figma.webp', tag: 'Telemetry' },
      { id: 'uncharted', title: 'Uncharted Beating The Last Boss', duration: '07:48', durationSec: 468, poster: './assets/Articles/Blender scenes.webp', tag: '3D Animation' },
      { id: 'ys-oath', title: 'Ys Oath In Felghana Overview', duration: '03:12', durationSec: 192, poster: './assets/Articles/Product animation.webp', tag: 'Motion Design' },
      { id: 'ys-series', title: 'Ys Series All Games Ending', duration: '08:10', durationSec: 490, poster: './assets/Articles/branding.webp', tag: 'Brand Media' },
    ];

    let currentVideoIdx = 2; // Default to 'Everything About The Virtual Hosts'
    let isPlaying = false;
    let playbackSeconds = 0;
    let playbackTimer = null;
    let animationFrameId = null;
    let isMuted = false;
    let videoModalEl = null;

    function formatTime(totalSec) {
      const mins = Math.floor(totalSec / 60);
      const secs = Math.floor(totalSec % 60);
      return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Create or retrieve Video Modal Dialog
    function getOrCreateVideoModal() {
      let modal = document.getElementById('videoModal');
      if (modal) return modal;

      modal = document.createElement('div');
      modal.id = 'videoModal';
      modal.className = 'video-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', tr('videoShowcase', 'TeamX Video Showcase'));
      modal.innerHTML = `
        <div class="video-modal__window">
          <div class="video-modal__header">
            <div class="video-modal__header-left">
              <span class="video-modal__now-playing">
                <span class="live-dot" aria-hidden="true"></span>
                <span class="video-modal__status">${tr('videoPlaying', 'Playing')}</span>
              </span>
              <h3 class="video-modal__title" id="videoModalTitle"></h3>
            </div>
            <button type="button" class="video-modal__close" id="videoModalClose" aria-label="${tr('videoClose', 'Close player')}">
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>

          <div class="video-modal__player-stage">
            <img class="video-modal__screen" id="videoModalScreen" src="" alt="Video presentation" />
            <canvas class="video-modal__canvas-overlay" id="videoModalCanvas"></canvas>
            <button type="button" class="video-modal__big-play" id="videoModalBigPlay" aria-label="Play or pause video">
              <i class="fas fa-play" aria-hidden="true"></i>
            </button>
          </div>

          <div class="video-modal__controls">
            <!-- Timeline Scrubber -->
            <div class="video-modal__timeline-wrapper" id="videoTimelineWrapper" role="slider" aria-label="Video timeline scrubber" tabindex="0">
              <div class="video-modal__timeline-track">
                <div class="video-modal__timeline-progress" id="videoTimelineProgress"></div>
                <div class="video-modal__timeline-thumb" id="videoTimelineThumb"></div>
              </div>
            </div>

            <!-- Actions Row -->
            <div class="video-modal__actions">
              <div class="video-modal__actions-left">
                <button type="button" class="video-modal__btn" id="videoPrevBtn" aria-label="${tr('prevVideo', 'Previous video')}">
                  <i class="fas fa-backward-step" aria-hidden="true"></i>
                </button>
                <button type="button" class="video-modal__btn" id="videoPlayPauseBtn" aria-label="Play/Pause">
                  <i class="fas fa-play" aria-hidden="true"></i>
                </button>
                <button type="button" class="video-modal__btn" id="videoNextBtn" aria-label="${tr('nextVideo', 'Next video')}">
                  <i class="fas fa-forward-step" aria-hidden="true"></i>
                </button>
                <button type="button" class="video-modal__btn" id="videoMuteBtn" aria-label="Mute or unmute">
                  <i class="fas fa-volume-high" aria-hidden="true"></i>
                </button>
                <div class="video-modal__time-display">
                  <span class="current-time" id="videoCurrentTime">00:00</span> / <span id="videoTotalTime">05:25</span>
                </div>
              </div>
              <div class="video-modal__actions-right">
                <button type="button" class="video-modal__btn" id="videoFullscreenBtn" aria-label="Fullscreen toggle">
                  <i class="fas fa-expand" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- Bottom playlist chips -->
          <div class="video-modal__playlist" id="videoModalPlaylist"></div>
        </div>
      `;

      document.body.appendChild(modal);

      // Render playlist pills inside modal
      const playlistEl = modal.querySelector('#videoModalPlaylist');
      playlistData.forEach((v, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `video-modal__playlist-item ${idx === currentVideoIdx ? 'active' : ''}`;
        item.innerHTML = `<i class="fas fa-play" aria-hidden="true"></i> ${v.title} (${v.duration})`;
        item.addEventListener('click', () => {
          loadVideo(idx);
          startPlaying();
        });
        playlistEl.appendChild(item);
      });

      // Bind Modal UI controls
      const closeBtn = modal.querySelector('#videoModalClose');
      const bigPlayBtn = modal.querySelector('#videoModalBigPlay');
      const playPauseBtn = modal.querySelector('#videoPlayPauseBtn');
      const prevBtn = modal.querySelector('#videoPrevBtn');
      const nextBtn = modal.querySelector('#videoNextBtn');
      const muteBtn = modal.querySelector('#videoMuteBtn');
      const fsBtn = modal.querySelector('#videoFullscreenBtn');
      const timelineWrapper = modal.querySelector('#videoTimelineWrapper');

      closeBtn.addEventListener('click', closeVideoModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeVideoModal();
      });

      bigPlayBtn.addEventListener('click', togglePlayback);
      playPauseBtn.addEventListener('click', togglePlayback);

      prevBtn.addEventListener('click', () => {
        const next = (currentVideoIdx - 1 + playlistData.length) % playlistData.length;
        loadVideo(next);
        startPlaying();
      });

      nextBtn.addEventListener('click', () => {
        const next = (currentVideoIdx + 1) % playlistData.length;
        loadVideo(next);
        startPlaying();
      });

      muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.innerHTML = isMuted
          ? '<i class="fas fa-volume-xmark" aria-hidden="true"></i>'
          : '<i class="fas fa-volume-high" aria-hidden="true"></i>';
      });

      fsBtn.addEventListener('click', () => {
        const stage = modal.querySelector('.video-modal__window');
        if (!document.fullscreenElement) {
          if (stage.requestFullscreen) stage.requestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
        }
      });

      // Seek Scrubber
      timelineWrapper.addEventListener('click', (e) => {
        const rect = timelineWrapper.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const ratio = Math.max(0, Math.min(1, clickX / rect.width));
        const activeVideo = playlistData[currentVideoIdx];
        playbackSeconds = ratio * activeVideo.durationSec;
        updatePlayerUI();
      });

      // Keyboard Controls
      document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;

        if (e.key === 'Escape') {
          closeVideoModal();
        } else if (e.key === ' ' || e.key === 'k') {
          e.preventDefault();
          togglePlayback();
        } else if (e.key === 'ArrowLeft' || e.key === 'j') {
          e.preventDefault();
          playbackSeconds = Math.max(0, playbackSeconds - 5);
          updatePlayerUI();
        } else if (e.key === 'ArrowRight' || e.key === 'l') {
          e.preventDefault();
          const activeVideo = playlistData[currentVideoIdx];
          playbackSeconds = Math.min(activeVideo.durationSec, playbackSeconds + 5);
          updatePlayerUI();
        } else if (e.key === 'm') {
          muteBtn.click();
        } else if (e.key === 'n') {
          nextBtn.click();
        } else if (e.key === 'p') {
          prevBtn.click();
        }
      });

      return modal;
    }

    function drawAudioVisualizer(canvas) {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = (canvas.width = canvas.offsetWidth);
      const height = (canvas.height = canvas.offsetHeight);

      ctx.clearRect(0, 0, width, height);
      if (!isPlaying) return;

      const numBars = 36;
      const barWidth = width / numBars - 4;
      const now = performance.now() * 0.005;

      for (let i = 0; i < numBars; i++) {
        const freq = Math.sin(now + i * 0.4) * 0.5 + 0.5;
        const barHeight = 20 + freq * (height * 0.45);
        const x = i * (barWidth + 4);
        const y = height - barHeight;

        const grad = ctx.createLinearGradient(0, y, 0, height);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.85)');
        grad.addColorStop(1, 'rgba(88, 85, 212, 0.4)');

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barHeight);
      }

      animationFrameId = requestAnimationFrame(() => drawAudioVisualizer(canvas));
    }

    function updatePlayerUI() {
      const modal = getOrCreateVideoModal();
      const activeVideo = playlistData[currentVideoIdx];
      const prog = (playbackSeconds / activeVideo.durationSec) * 100;

      const progressEl = modal.querySelector('#videoTimelineProgress');
      const thumbEl = modal.querySelector('#videoTimelineThumb');
      const curTimeEl = modal.querySelector('#videoCurrentTime');

      if (progressEl) progressEl.style.width = `${prog}%`;
      if (thumbEl) thumbEl.style.left = `${prog}%`;
      if (curTimeEl) curTimeEl.textContent = formatTime(playbackSeconds);

      const playPauseBtn = modal.querySelector('#videoPlayPauseBtn');
      const statusEl = modal.querySelector('.video-modal__status');
      if (playPauseBtn) {
        playPauseBtn.innerHTML = isPlaying
          ? '<i class="fas fa-pause" aria-hidden="true"></i>'
          : '<i class="fas fa-play" aria-hidden="true"></i>';
      }
      if (statusEl) {
        statusEl.textContent = isPlaying ? tr('videoPlaying', 'Playing') : tr('videoPaused', 'Paused');
      }
      modal.classList.toggle('is-playing', isPlaying);
    }

    function startPlaying() {
      isPlaying = true;
      clearInterval(playbackTimer);
      playbackTimer = setInterval(() => {
        const activeVideo = playlistData[currentVideoIdx];
        if (playbackSeconds < activeVideo.durationSec) {
          playbackSeconds += 1;
          updatePlayerUI();
        } else {
          // Auto advance to next video
          loadVideo((currentVideoIdx + 1) % playlistData.length);
          startPlaying();
        }
      }, 1000);

      const modal = getOrCreateVideoModal();
      const canvas = modal.querySelector('#videoModalCanvas');
      cancelAnimationFrame(animationFrameId);
      drawAudioVisualizer(canvas);
      updatePlayerUI();
    }

    function pausePlaying() {
      isPlaying = false;
      clearInterval(playbackTimer);
      cancelAnimationFrame(animationFrameId);
      updatePlayerUI();
    }

    function togglePlayback() {
      if (isPlaying) {
        pausePlaying();
      } else {
        startPlaying();
      }
    }

    function loadVideo(idx) {
      currentVideoIdx = (idx + playlistData.length) % playlistData.length;
      playbackSeconds = 0;
      const activeVideo = playlistData[currentVideoIdx];

      const modal = getOrCreateVideoModal();
      const titleEl = modal.querySelector('#videoModalTitle');
      const screenEl = modal.querySelector('#videoModalScreen');
      const totalTimeEl = modal.querySelector('#videoTotalTime');

      if (titleEl) titleEl.textContent = activeVideo.title;
      if (screenEl) screenEl.src = activeVideo.poster;
      if (totalTimeEl) totalTimeEl.textContent = activeVideo.duration;

      // Update bottom chips
      const chips = modal.querySelectorAll('.video-modal__playlist-item');
      chips.forEach((c, i) => {
        c.classList.toggle('active', i === currentVideoIdx);
      });

      // Sync section list
      syncSectionPlaylist(currentVideoIdx);
      updatePlayerUI();
    }

    function syncSectionPlaylist(idx) {
      videoItems.forEach((item, i) => {
        const isActive = i === idx;
        item.classList.toggle('active', isActive);

        // Remove old sound wave
        const oldInd = item.querySelector('.video-playing-indicator');
        if (oldInd) oldInd.remove();

        if (isActive) {
          const wave = document.createElement('span');
          wave.className = 'video-playing-indicator';
          wave.setAttribute('aria-hidden', 'true');
          wave.innerHTML = '<span></span><span></span><span></span>';
          item.appendChild(wave);
        }
      });

      const video = playlistData[idx];
      if (videoPreviewImg && video) videoPreviewImg.src = video.poster;
      if (videoPreviewTitle && video) {
        videoPreviewTitle.textContent = `${video.title} (${video.duration})`;
      }
    }

    function openVideoModal(idx) {
      const modal = getOrCreateVideoModal();
      loadVideo(idx !== undefined ? idx : currentVideoIdx);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      startPlaying();

      const closeBtn = modal.querySelector('#videoModalClose');
      if (closeBtn) closeBtn.focus();
    }

    function closeVideoModal() {
      const modal = getOrCreateVideoModal();
      pausePlaying();
      modal.classList.remove('active');
      document.body.style.overflow = '';
      cancelAnimationFrame(animationFrameId);

      // Return focus to play overlay
      if (playOverlay) {
        playOverlay.focus();
      }
    }

    // Attach listeners to playlist in page
    if (videoItems.length) {
      videoItems.forEach((item, index) => {
        item.addEventListener('click', () => {
          syncSectionPlaylist(index);
          currentVideoIdx = index;
        });

        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            syncSectionPlaylist(index);
            currentVideoIdx = index;
            openVideoModal(index);
          }
        });
      });

      if (playOverlay) {
        playOverlay.setAttribute('tabindex', '0');
        playOverlay.addEventListener('click', () => {
          openVideoModal(currentVideoIdx);
        });
        playOverlay.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openVideoModal(currentVideoIdx);
          }
        });
      }

      // Initialize initial video state
      syncSectionPlaylist(currentVideoIdx);
    }
  }

  /* ==========================================================================
     5. Animated Stats Counter
     ========================================================================== */
  function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stats .box .number');
    if (!statNumbers.length) return;

    if ('IntersectionObserver' in window) {
      let hasAnimated = false;
      const observer = new IntersectionObserver(
        function (entries) {
          if (entries.some(function (entry) { return entry.isIntersecting; }) && !hasAnimated) {
            hasAnimated = true;
            statNumbers.forEach(function (el) {
              const target = parseInt(el.textContent.trim(), 10);
              if (isNaN(target)) return;

              const duration = 1200;
              const startTime = performance.now();

              function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = 1 - (1 - progress) * (1 - progress);
                const current = Math.floor(easeProgress * target);
                el.textContent = String(current);

                if (progress < 1) {
                  requestAnimationFrame(updateCounter);
                } else {
                  el.textContent = String(target);
                }
              }
              requestAnimationFrame(updateCounter);
            });
          }
        },
        { threshold: 0.2 }
      );

      const statsSection = document.querySelector('.stats');
      if (statsSection) {
        observer.observe(statsSection);
      }
    }
  }

  /* ==========================================================================
     6. Accessible Contact Form, Real-Time Validation & Floating Toast Alert
     ========================================================================== */
  function showToastNotification(title, message) {
    let container = document.querySelector('.teamx-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'teamx-toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'teamx-toast';
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');

    toast.innerHTML = `
      <div class="teamx-toast__icon">
        <i class="fas fa-check-circle" aria-hidden="true"></i>
      </div>
      <div class="teamx-toast__body">
        <h4 class="teamx-toast__title">${title}</h4>
        <p class="teamx-toast__msg">${message}</p>
      </div>
      <button type="button" class="teamx-toast__close" aria-label="Close notification">
        <i class="fas fa-times" aria-hidden="true"></i>
      </button>
      <div class="teamx-toast__progress"></div>
    `;

    container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.add('show');
      const progress = toast.querySelector('.teamx-toast__progress');
      if (progress) {
        progress.style.transition = 'width 5000ms linear';
        progress.style.width = '0%';
      }
    });

    function dismiss() {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
        if (container.children.length === 0) {
          container.remove();
        }
      }, 350);
    }

    const closeBtn = toast.querySelector('.teamx-toast__close');
    closeBtn.addEventListener('click', dismiss);

    const timer = setTimeout(dismiss, 5000);
    toast.addEventListener('mouseenter', () => clearTimeout(timer));
  }

  function initContactForm() {
    const contactForm = document.querySelector('.questions .form form');
    if (!contactForm) return;

    const deliveryEndpoint = (contactForm.dataset.endpoint || '').trim();
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const phoneInput = document.getElementById('contact-phone');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = contactForm.querySelector('input[type="submit"]');

    // 1. Character Counter for Project Description
    if (messageInput) {
      messageInput.maxLength = 500;
      let charCounter = contactForm.querySelector('.char-counter');
      if (!charCounter) {
        charCounter = document.createElement('div');
        charCounter.className = 'char-counter';
        charCounter.innerHTML = `
          <span class="count-text">0 / 500</span>
          <span class="min-badge">(min 10)</span>
        `;
        messageInput.insertAdjacentElement('afterend', charCounter);
      }

      function updateCharCount() {
        const len = messageInput.value.trim().length;
        const countText = charCounter.querySelector('.count-text');
        if (countText) countText.textContent = `${len} / 500`;

        if (len >= 10 && len <= 500) {
          charCounter.className = 'char-counter valid';
        } else if (len > 0 && len < 10) {
          charCounter.className = 'char-counter invalid';
        } else {
          charCounter.className = 'char-counter';
        }
      }

      messageInput.addEventListener('input', updateCharCount);
      updateCharCount();
    }

    // 2. Interactive Project Pill Selection
    const projectPills = contactForm.querySelectorAll('.project-pill');
    projectPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pill.classList.toggle('active');
        const isSelected = pill.classList.contains('active');
        pill.setAttribute('aria-pressed', String(isSelected));
      });
    });

    // 3. Service-Specific Inquiry Prefilling & Validation
    const serviceSelect = document.getElementById('contact-service');
    const SUPPORTED_SERVICES = {
      '3d-scene-creation': {
        en: '3D Scene Creation',
        de: '3D-Szenenerstellung',
        ar: 'إنشاء المشاهد ثلاثية الأبعاد',
      },
      'product-animation': {
        en: 'Product Animation',
        de: 'Produktanimation',
        ar: 'تحريك المنتجات',
      },
      'website-design-development': {
        en: 'Website Design & Development',
        de: 'Webdesign & -entwicklung',
        ar: 'تصميم وتطوير المواقع',
      },
      'ui-ux-design': {
        en: 'UI/UX Design',
        de: 'UI/UX-Design',
        ar: 'تصميم UI/UX',
      },
      'graphic-design-print': {
        en: 'Graphic Design & Print',
        de: 'Grafikdesign & Print',
        ar: 'التصميم الجرافيكي والمطبوعات',
      },
      'video-editing-content-creation': {
        en: 'Video Editing & Content Creation',
        de: 'Videoschnitt & Content-Erstellung',
        ar: 'مونتاج الفيديو وصناعة المحتوى',
      },
      'branding-identity': {
        en: 'Branding & Identity',
        de: 'Branding & Markenidentität',
        ar: 'الهوية والعلامة التجارية',
      },
      'uipath-process-automation': {
        en: 'UiPath Process Automation',
        de: 'UiPath-Prozessautomatisierung',
        ar: 'أتمتة العمليات مع UiPath',
      },
    };

    const SERVICE_ALIASES = {
      '3d-scene': '3d-scene-creation',
      '3d': '3d-scene-creation',
      'product': 'product-animation',
      'animation': 'product-animation',
      'web': 'website-design-development',
      'website': 'website-design-development',
      'web-design': 'website-design-development',
      'ui-ux': 'ui-ux-design',
      'uiux': 'ui-ux-design',
      'graphic': 'graphic-design-print',
      'print': 'graphic-design-print',
      'video': 'video-editing-content-creation',
      'video-editing': 'video-editing-content-creation',
      'branding': 'branding-identity',
      'brand': 'branding-identity',
      'automation': 'uipath-process-automation',
      'uipath': 'uipath-process-automation',
      'rpa': 'uipath-process-automation',
      'process-automation': 'uipath-process-automation',
      'business-automation': 'uipath-process-automation',
    };

    if (serviceSelect) {
      let prefillBadge = contactForm.querySelector('.service-prefill-badge');

      function removeBadge() {
        if (prefillBadge) {
          prefillBadge.remove();
          prefillBadge = null;
        }
      }

      function renderPrefillBadge(slug) {
        removeBadge();
        const curLang = (window.TeamXI18n && window.TeamXI18n.getCurrentLang()) || 'en';
        const info = SUPPORTED_SERVICES[slug];
        const labelText = (info && info[curLang]) || (info && info.en) || slug;

        prefillBadge = document.createElement('div');
        prefillBadge.className = 'service-prefill-badge';
        prefillBadge.setAttribute('role', 'status');
        prefillBadge.innerHTML = `
          <div class="service-prefill-badge__inner">
            <i class="fas fa-check-circle" aria-hidden="true"></i>
            <span>${tr('servicePreselected', 'Selected service')}: <strong>${escapeHtml(labelText)}</strong></span>
            <button type="button" class="service-prefill-badge__clear" aria-label="${tr('clearService', 'Change service')}">
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>
        `;

        const formGroup = serviceSelect.closest('.form-group');
        if (formGroup) {
          formGroup.insertBefore(prefillBadge, serviceSelect);
        }

        const clearBtn = prefillBadge.querySelector('.service-prefill-badge__clear');
        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            serviceSelect.value = '';
            serviceSelect.selectedIndex = 0;
            removeBadge();
            serviceSelect.focus();
          });
        }
      }

      function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
      }

      function applyServicePrefill() {
        try {
          const urlParams = new URLSearchParams(window.location.search);
          let rawService = urlParams.get('service') || urlParams.get('service_id') || '';
          rawService = rawService.trim().toLowerCase();

          if (!rawService) return;

          const resolvedSlug = SERVICE_ALIASES[rawService] || rawService;
          if (!SUPPORTED_SERVICES[resolvedSlug]) {
            // Unrecognized service parameter: safely ignore
            return;
          }

          // Match option by value, data-service, or localized label
          let matched = false;
          const curLang = (window.TeamXI18n && window.TeamXI18n.getCurrentLang()) || 'en';
          const expectedName = SUPPORTED_SERVICES[resolvedSlug][curLang] || SUPPORTED_SERVICES[resolvedSlug].en;

          Array.from(serviceSelect.options).forEach((opt, idx) => {
            const optVal = (opt.value || '').trim().toLowerCase();
            const optText = opt.textContent.trim().toLowerCase();
            const optData = (opt.dataset.service || '').trim().toLowerCase();

            if (
              optVal === resolvedSlug ||
              optData === resolvedSlug ||
              optText.includes(expectedName.toLowerCase()) ||
              optText.includes(SUPPORTED_SERVICES[resolvedSlug].en.toLowerCase())
            ) {
              serviceSelect.selectedIndex = idx;
              opt.selected = true;
              matched = true;
            }
          });

          if (matched) {
            renderPrefillBadge(resolvedSlug);

            // Auto-scroll to questions form if preselected via query parameter
            setTimeout(() => {
              const questionsSection = document.getElementById('questions');
              if (questionsSection) {
                questionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 300);
          }
        } catch (e) {
          // Graceful fallback
        }
      }

      serviceSelect.addEventListener('change', function () {
        const selectedVal = serviceSelect.value || '';
        const selectedOpt = serviceSelect.options[serviceSelect.selectedIndex];
        const dataSlug = selectedOpt ? (selectedOpt.dataset.service || selectedOpt.value) : '';

        if (SUPPORTED_SERVICES[dataSlug]) {
          renderPrefillBadge(dataSlug);
        } else if (selectedVal) {
          // Find if selectedVal matches any supported service
          const matchedSlug = Object.keys(SUPPORTED_SERVICES).find(slug => {
            const curLang = (window.TeamXI18n && window.TeamXI18n.getCurrentLang()) || 'en';
            return SUPPORTED_SERVICES[slug][curLang] === selectedOpt.text;
          });
          if (matchedSlug) {
            renderPrefillBadge(matchedSlug);
          } else {
            removeBadge();
          }
        } else {
          removeBadge();
        }
      });

      applyServicePrefill();
    }

    let feedbackEl = contactForm.querySelector('.form-feedback');
    if (!feedbackEl) {
      feedbackEl = document.createElement('div');
      feedbackEl.className = 'form-feedback';
      feedbackEl.setAttribute('aria-live', 'polite');
      if (submitBtn) {
        contactForm.insertBefore(feedbackEl, submitBtn);
      } else {
        contactForm.appendChild(feedbackEl);
      }
    }

    function showError(input, errorId, message) {
      if (!input) return;
      input.classList.remove('input-valid');
      input.classList.add('input-error');
      input.setAttribute('aria-invalid', 'true');
      let err = document.getElementById(errorId);
      if (!err) {
        err = document.createElement('span');
        err.id = errorId;
        err.className = 'field-error active';
        input.insertAdjacentElement('afterend', err);
      }
      const describedBy = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (!describedBy.includes(errorId)) {
        describedBy.push(errorId);
        input.setAttribute('aria-describedby', describedBy.join(' '));
      }
      err.textContent = message;
      err.classList.add('active');
    }

    function showValid(input, errorId) {
      if (!input) return;
      input.classList.remove('input-error');
      input.classList.add('input-valid');
      input.removeAttribute('aria-invalid');
      const err = document.getElementById(errorId);
      if (err) {
        err.classList.remove('active');
        err.textContent = '';
      }
    }

    function clearError(input, errorId) {
      if (!input) return;
      input.classList.remove('input-error');
      input.removeAttribute('aria-invalid');
      const err = document.getElementById(errorId);
      if (err) {
        err.classList.remove('active');
        err.textContent = '';
      }
    }

    // Real-Time Validation on blur and input
    if (nameInput) {
      const validateName = () => {
        const val = nameInput.value.trim();
        if (val.length >= 2) {
          showValid(nameInput, 'contact-name-error');
          return true;
        } else if (val.length > 0) {
          showError(nameInput, 'contact-name-error', tr('nameError', 'Please enter your name (at least 2 letters).'));
          return false;
        } else {
          clearError(nameInput, 'contact-name-error');
          return false;
        }
      };
      nameInput.addEventListener('input', validateName);
      nameInput.addEventListener('blur', validateName);
    }

    if (emailInput) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const validateEmail = () => {
        const val = emailInput.value.trim();
        if (emailRegex.test(val)) {
          showValid(emailInput, 'contact-email-error');
          return true;
        } else if (val.length > 0) {
          showError(emailInput, 'contact-email-error', tr('emailError', 'Please provide a valid email (e.g. name@example.com).'));
          return false;
        } else {
          clearError(emailInput, 'contact-email-error');
          return false;
        }
      };
      emailInput.addEventListener('input', validateEmail);
      emailInput.addEventListener('blur', validateEmail);
    }

    if (phoneInput) {
      const phoneRegex = /^[0-9+\s\-().]{6,20}$/;
      const validatePhone = () => {
        const val = phoneInput.value.trim();
        if (!val) {
          clearError(phoneInput, 'contact-phone-error');
          return true;
        }
        if (phoneRegex.test(val)) {
          showValid(phoneInput, 'contact-phone-error');
          return true;
        } else {
          showError(phoneInput, 'contact-phone-error', tr('phoneError', 'Please provide a valid phone number.'));
          return false;
        }
      };
      phoneInput.addEventListener('input', validatePhone);
      phoneInput.addEventListener('blur', validatePhone);
    }

    if (messageInput) {
      const validateMessage = () => {
        const val = messageInput.value.trim();
        if (val.length >= 10) {
          showValid(messageInput, 'contact-message-error');
          return true;
        } else if (val.length > 0) {
          showError(messageInput, 'contact-message-error', tr('messageError', 'Please tell us a bit more about your project (at least 10 characters).'));
          return false;
        } else {
          clearError(messageInput, 'contact-message-error');
          return false;
        }
      };
      messageInput.addEventListener('input', validateMessage);
      messageInput.addEventListener('blur', validateMessage);
    }

    contactForm.addEventListener('submit', async function (e) {
      // If activation mode is set, skip AJAX and let the browser do a real POST
      // so FormSubmit sends the one-time activation email to eragon816111@gmail.com
      if (contactForm.dataset.activationMode === 'true') {
        return; // allow normal form submission
      }
      e.preventDefault();

      let hasErrors = false;

      // Validate Name
      if (!nameInput || !nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showError(nameInput, 'contact-name-error', tr('nameError', 'Please enter your name (at least 2 letters).'));
        hasErrors = true;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput || !emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'contact-email-error', tr('emailError', 'Please provide a valid email (e.g. name@example.com).'));
        hasErrors = true;
      }

      // Validate Phone (optional)
      if (phoneInput && phoneInput.value.trim()) {
        const phoneRegex = /^[0-9+\s\-().]{6,20}$/;
        if (!phoneRegex.test(phoneInput.value.trim())) {
          showError(phoneInput, 'contact-phone-error', tr('phoneError', 'Please provide a valid phone number.'));
          hasErrors = true;
        }
      }

      // Validate Message
      if (!messageInput || !messageInput.value.trim() || messageInput.value.trim().length < 10) {
        showError(messageInput, 'contact-message-error', tr('messageError', 'Please tell us a bit more about your project (at least 10 characters).'));
        hasErrors = true;
      }

      if (hasErrors) {
        feedbackEl.className = 'form-feedback error';
        feedbackEl.textContent = tr('formResolveError', 'Please resolve the highlighted fields above.');
        const firstErr = contactForm.querySelector('.input-error');
        if (firstErr) firstErr.focus();
        return;
      }

      // A success message must only appear after a configured delivery endpoint
      // confirms receipt. A static frontend cannot deliver an inquiry by itself.
      if (!deliveryEndpoint) {
        feedbackEl.className = 'form-feedback error';
        feedbackEl.textContent = tr(
          'formUnavailable',
          'Online inquiry delivery is not configured yet. Please use the contact method provided by TeamX.'
        );
        return;
      }

      const origBtnVal = submitBtn ? submitBtn.value : tr('sendRequest', 'Send Request');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.value = tr('sending', 'Sending...');
      }
      feedbackEl.className = 'form-feedback';
      feedbackEl.textContent = '';

      try {
        const formData = new FormData(contactForm);
        formData.set('_captcha', 'false');
        formData.set('submitted_at_utc', new Date().toISOString());
        formData.set('submission_url', window.location.href);
        formData.set('_replyto', String(formData.get('email') || ''));
        const response = await fetch(deliveryEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
        });

        const result = await response.json().catch(function () { return null; });
        if (!response.ok || (result && (result.success === false || result.success === 'false'))) {
          const detailMsg = (result && result.message) ? result.message : `HTTP status ${response.status}`;
          throw new Error(`Inquiry delivery failed: ${detailMsg}`);
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.value = origBtnVal;
        }
        feedbackEl.className = 'form-feedback success';
        feedbackEl.innerHTML = `<strong>${tr('thankYou', 'Thank you!')}</strong> ${tr('thankYouMsg', 'Your message has been sent to TeamX. We will reach out within 24 hours.')}`;

        // Trigger Floating Toast Alert
        showToastNotification(
          tr('toastSuccessTitle', 'Inquiry Received!'),
          tr('toastSuccessMsg', 'Thank you! TeamX will review your project and get back to you within 24 hours.')
        );

        contactForm.reset();
        [nameInput, emailInput, phoneInput, messageInput].forEach(inp => {
          if (inp) {
            inp.classList.remove('input-valid', 'input-error');
          }
        });
        projectPills.forEach(p => {
          p.classList.remove('active');
          p.setAttribute('aria-pressed', 'false');
        });
        const charCountText = contactForm.querySelector('.char-counter .count-text');
        if (charCountText) charCountText.textContent = '0 / 500';
      } catch (error) {
        console.error('Form submission failed:', error);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.value = origBtnVal;
        }
        feedbackEl.className = 'form-feedback error';

        if (window.location.protocol === 'file:') {
          feedbackEl.innerHTML = '<strong>Cannot send from file://</strong><br>'
            + '<small style="margin-top:6px;display:block;opacity:0.9;">'
            + 'You are opening this page as a local file. Browsers block requests due to CORS. '
            + 'Please use <b>VS Code Live Server</b> or upload the site to your hosting to test form submission.'
            + '</small>';
        } else {
          feedbackEl.innerHTML = '<strong>Submission failed.</strong><br>'
            + '<small style="margin-top:6px;display:block;opacity:0.9;">'
            + 'Error: ' + error.message + '. '
            + 'If this is your first submission, check your inbox for a FormSubmit activation email and click the confirmation link, then try again.'
            + '</small>';
        }
        // Preserve the visitor's entered details so they can retry.
      }
    });
  }

  /* ==========================================================================
     7. Back-to-Top Floating Progress Indicator
     ========================================================================== */
  function initBackToTop() {
    let btn = document.getElementById('backToTop');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'backToTop';
      btn.className = 'back-to-top';
      btn.setAttribute('type', 'button');
      btn.setAttribute('aria-label', tr('backToTop', 'Scroll to top'));
      btn.setAttribute('title', tr('backToTop', 'Scroll to top'));
      btn.innerHTML = `
        <svg class="progress-ring" width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">
          <circle class="progress-ring__bg" cx="25" cy="25" r="20" fill="none" />
          <circle class="progress-ring__circle" cx="25" cy="25" r="20" fill="none" stroke-dasharray="125.66" stroke-dashoffset="125.66" />
        </svg>
        <i class="fas fa-arrow-up" aria-hidden="true"></i>
      `;
      document.body.appendChild(btn);
    }

    const circle = btn.querySelector('.progress-ring__circle');
    const radius = 20;
    const circumference = 2 * Math.PI * radius; // ~125.66

    let ticking = false;
    function updateScrollProgress() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (circle) {
        const offset = circumference - (progress * circumference);
        circle.style.strokeDashoffset = `${offset}`;
      }

      if (scrollY > 280) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    updateScrollProgress();
  }

  /* ==========================================================================
     8. Homepage Portfolio Quick Preview & Lightbox Integration
     ========================================================================== */
  function initHomepagePortfolioPreview() {
    const articleCards = document.querySelectorAll('.articles .box');
    if (!articleCards.length) return;

    // Attach quick preview button to each card
    articleCards.forEach((card, idx) => {
      let previewBtn = card.querySelector('.quick-preview-btn');
      if (!previewBtn) {
        previewBtn = document.createElement('button');
        previewBtn.type = 'button';
        previewBtn.className = 'quick-preview-btn';
        previewBtn.setAttribute('aria-label', tr('quickPreview', 'Quick Preview'));
        previewBtn.setAttribute('title', tr('quickPreview', 'Quick Preview'));
        previewBtn.innerHTML = '<i class="fas fa-expand-alt" aria-hidden="true"></i>';
        card.appendChild(previewBtn);
      }

      const openCardLightbox = () => {
        openHomepageLightbox(idx);
      };

      previewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openCardLightbox();
      });

      const cardImg = card.querySelector('img');
      if (cardImg) {
        cardImg.style.cursor = 'pointer';
        cardImg.addEventListener('click', openCardLightbox);
      }
    });

    // Ensure lightbox markup exists on homepage
    function getOrCreateHomepageLightbox() {
      let lightbox = document.getElementById('lightbox');
      if (lightbox) return lightbox;

      lightbox = document.createElement('div');
      lightbox.id = 'lightbox';
      lightbox.className = 'lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.innerHTML = `
        <button class="lightbox__close" id="lightboxClose" aria-label="Close dialog">
          <i class="fas fa-times" aria-hidden="true"></i>
        </button>
        <button class="lightbox__prev" id="lightboxPrev" aria-label="Previous project image">
          <i class="fas fa-chevron-left" aria-hidden="true"></i>
        </button>
        <button class="lightbox__next" id="lightboxNext" aria-label="Next project image">
          <i class="fas fa-chevron-right" aria-hidden="true"></i>
        </button>
        <div class="lightbox__content">
          <img src="" alt="" id="lightboxImg" />
          <div class="lightbox__caption" id="lightboxCaption" aria-live="polite"></div>
        </div>
      `;
      document.body.appendChild(lightbox);

      const closeBtn = lightbox.querySelector('#lightboxClose');
      const prevBtn = lightbox.querySelector('#lightboxPrev');
      const nextBtn = lightbox.querySelector('#lightboxNext');

      closeBtn.addEventListener('click', closeHomepageLightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeHomepageLightbox();
      });

      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openHomepageLightbox(currentArticleIndex - 1);
      });

      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openHomepageLightbox(currentArticleIndex + 1);
      });

      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
        if (e.key === 'Escape') {
          closeHomepageLightbox();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          openHomepageLightbox(isRTL ? currentArticleIndex + 1 : currentArticleIndex - 1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          openHomepageLightbox(isRTL ? currentArticleIndex - 1 : currentArticleIndex + 1);
        }
      });

      return lightbox;
    }

    let currentArticleIndex = 0;
    let prevFocusedEl = null;

    function openHomepageLightbox(idx) {
      const lightbox = getOrCreateHomepageLightbox();
      const count = articleCards.length;
      currentArticleIndex = (idx + count) % count;
      const card = articleCards[currentArticleIndex];

      const img = card.querySelector('img');
      const title = card.querySelector('h3')?.textContent || 'Project Showcase';
      const desc = card.querySelector('p')?.textContent || '';
      const ofWord = tr('lightboxOf', 'of');

      const lbImg = lightbox.querySelector('#lightboxImg');
      const lbCaption = lightbox.querySelector('#lightboxCaption');

      if (lbImg && img) {
        lbImg.src = img.src;
        lbImg.alt = img.alt || title;
      }
      if (lbCaption) {
        lbCaption.innerHTML = `
          <strong>${title}</strong>
          <span style="opacity: 0.6; margin: 0 6px;">•</span>
          <span style="font-size: 13px; color: #a29bfe;">${currentArticleIndex + 1} ${ofWord} ${count}</span>
          <p style="margin: 6px 0 0; font-size: 13.5px; opacity: 0.9;">${desc}</p>
        `;
      }

      prevFocusedEl = document.activeElement;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const closeBtn = lightbox.querySelector('#lightboxClose');
      if (closeBtn) closeBtn.focus();
    }

    function closeHomepageLightbox() {
      const lightbox = document.getElementById('lightbox');
      if (!lightbox) return;
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (prevFocusedEl && typeof prevFocusedEl.focus === 'function') {
        prevFocusedEl.focus();
      }
    }
  }

  /* ==========================================================================
     Global Initialization
     ========================================================================== */
  function init() {
    initTheme();
    initMegamenu();
    initMobileNavigation();
    initServices();
    initVideoPlaylist();
    initStatsCounter();
    initContactForm();
    initBackToTop();
    initHomepagePortfolioPreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
