/**
 * TeamX Gallery Script (Multilingual ES6+)
 * Manages category filtering with URL query parameter support,
 * badge counters, and mobile-friendly touch & keyboard accessible lightbox.
 */
(function () {
  'use strict';

  function tr(key, fallback) {
    if (window.TeamXI18n && typeof window.TeamXI18n.t === 'function') {
      return window.TeamXI18n.t(key, fallback);
    }
    return fallback;
  }

  function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryGrid = document.querySelector('.gallery-page .container') || document.querySelector('.gallery .container');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (!galleryItems.length) return;

    let currentIndex = 0;
    let previouslyFocusedElement = null;
    let clearImageTimer = null;

    // 1. Calculate & Render Dynamic Badges on Filter Buttons
    function updateFilterBadges() {
      const counts = {
        all: galleryItems.length,
        '3d': 0,
        web: 0,
        graphic: 0,
        branding: 0,
        video: 0,
        automation: 0,
      };

      galleryItems.forEach(function (item) {
        const cat = item.getAttribute('data-category');
        if (counts[cat] !== undefined) {
          counts[cat]++;
        }
      });

      filterBtns.forEach(function (btn) {
        const filter = btn.getAttribute('data-filter');
        if (filter && counts[filter] !== undefined) {
          let badge = btn.querySelector('.count-badge');
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'count-badge';
            btn.appendChild(badge);
          }
          badge.textContent = String(counts[filter]);
        }
      });
    }

    updateFilterBadges();

    // 2. Setup Live Search Toolbar & Results Counter
    let currentCategoryFilter = 'all';
    let currentSearchQuery = '';

    const filtersContainer = document.querySelector('.gallery-filters .container');
    if (filtersContainer) {
      let searchToolbar = filtersContainer.querySelector('.gallery-search-toolbar');
      if (!searchToolbar) {
        searchToolbar = document.createElement('div');
        searchToolbar.className = 'gallery-search-toolbar';
        searchToolbar.setAttribute('role', 'search');
        searchToolbar.setAttribute('aria-label', tr('searchPlaceholder', 'Search projects'));
        searchToolbar.innerHTML = `
          <div class="gallery-search-box">
            <i class="fas fa-search gallery-search-icon" aria-hidden="true"></i>
            <input
              type="search"
              id="gallerySearchInput"
              class="gallery-search-input"
              placeholder="${tr('searchPlaceholder', 'Search projects by title, category, or tag...')}"
              autocomplete="off"
              aria-label="${tr('searchPlaceholder', 'Search projects')}"
            />
            <button type="button" id="gallerySearchClear" class="gallery-search-clear" aria-label="${tr('searchClear', 'Clear search')}" style="display: none;">
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
            <span class="gallery-search-kbd" aria-hidden="true"><kbd>/</kbd></span>
          </div>
          <div class="gallery-results-count" id="galleryResultsCount" aria-live="polite">
            <i class="fas fa-layer-group" aria-hidden="true"></i>
            <span class="count-text"></span>
          </div>
        `;

        // Wrap filter buttons in container if not wrapped
        let btnWrapper = filtersContainer.querySelector('.gallery-filters__buttons');
        if (!btnWrapper) {
          btnWrapper = document.createElement('div');
          btnWrapper.className = 'gallery-filters__buttons';
          filterBtns.forEach(btn => btnWrapper.appendChild(btn));
        }

        filtersContainer.insertBefore(searchToolbar, filtersContainer.firstChild);
        filtersContainer.appendChild(btnWrapper);
      }

      const searchInput = document.getElementById('gallerySearchInput');
      const searchClear = document.getElementById('gallerySearchClear');

      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          currentSearchQuery = e.target.value.trim().toLowerCase();
          if (searchClear) {
            searchClear.style.display = currentSearchQuery.length > 0 ? 'inline-flex' : 'none';
          }
          applyCombinedFiltering();
        });

        // Global shortcut '/' to focus search
        document.addEventListener('keydown', function (e) {
          if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
          } else if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            currentSearchQuery = '';
            if (searchClear) searchClear.style.display = 'none';
            applyCombinedFiltering();
            searchInput.blur();
          }
        });
      }

      if (searchClear) {
        searchClear.addEventListener('click', function () {
          if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
          }
          currentSearchQuery = '';
          searchClear.style.display = 'none';
          applyCombinedFiltering();
        });
      }
    }

    // 3. Combined Filter Action (Category + Live Text Search)
    function applyCombinedFiltering() {
      let visibleCount = 0;
      const totalCount = galleryItems.length;

      filterBtns.forEach(function (b) {
        const isActive = b.getAttribute('data-filter') === currentCategoryFilter;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      galleryItems.forEach(function (item) {
        const category = item.getAttribute('data-category') || '';
        const title = item.querySelector('.gallery-item__info h3')?.textContent.toLowerCase() || '';
        const catLabel = item.querySelector('.gallery-item__info span')?.textContent.toLowerCase() || '';
        const altText = item.querySelector('img')?.alt.toLowerCase() || '';

        const matchesCategory = currentCategoryFilter === 'all' || category === currentCategoryFilter;
        const matchesQuery = !currentSearchQuery ||
          title.includes(currentSearchQuery) ||
          catLabel.includes(currentSearchQuery) ||
          altText.includes(currentSearchQuery) ||
          category.includes(currentSearchQuery);

        if (matchesCategory && matchesQuery) {
          item.classList.remove('hidden');
          visibleCount++;
        } else {
          item.classList.add('hidden');
        }
      });

      // Update Results Count Indicator
      const resultsCountEl = document.getElementById('galleryResultsCount');
      if (resultsCountEl) {
        const countTextEl = resultsCountEl.querySelector('.count-text') || resultsCountEl;
        const template = tr('showingResults', 'Showing {count} of {total} projects');
        countTextEl.textContent = template
          .replace('{count}', String(visibleCount))
          .replace('{total}', String(totalCount));
      }

      // Check for empty state
      let emptyState = document.querySelector('.gallery-empty-state');
      if (visibleCount === 0) {
        if (!emptyState && galleryGrid) {
          emptyState = document.createElement('div');
          emptyState.className = 'gallery-empty-state';
          emptyState.innerHTML = `
            <i class="fas fa-search-minus" aria-hidden="true" style="font-size: 42px; margin-bottom: 12px; color: var(--main-color);"></i>
            <h3>${tr('noSearchResults', 'No matching projects found')}</h3>
            <p>${tr('noSearchDesc', 'Try adjusting your search terms or clearing category filters.')}</p>
            <button class="filter-btn active" style="margin: 0 auto;" id="empty-state-reset">
              <i class="fas fa-rotate-left" aria-hidden="true"></i> ${tr('resetFilters', 'Reset all filters')}
            </button>
          `;
          galleryGrid.appendChild(emptyState);
          const resetBtn = document.getElementById('empty-state-reset');
          if (resetBtn) {
            resetBtn.addEventListener('click', function () {
              const searchInput = document.getElementById('gallerySearchInput');
              const searchClear = document.getElementById('gallerySearchClear');
              if (searchInput) searchInput.value = '';
              if (searchClear) searchClear.style.display = 'none';
              currentSearchQuery = '';
              currentCategoryFilter = 'all';
              applyCombinedFiltering();
            });
          }
        }
      } else if (emptyState) {
        emptyState.remove();
      }
    }

    function applyFilter(filter) {
      currentCategoryFilter = filter;
      applyCombinedFiltering();
    }

    window.setTeamXFilter = applyFilter;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter') || 'all';
        applyFilter(filter);

        // Update URL query param without full page reload
        try {
          const url = new URL(window.location.href);
          if (filter === 'all') {
            url.searchParams.delete('filter');
          } else {
            url.searchParams.set('filter', filter);
          }
          window.history.replaceState({}, '', url.toString());
        } catch (e) {
          // Fallback
        }
      });
    });

    // Support URL Query Parameter on page load (e.g. ?filter=3d)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const initialFilter = urlParams.get('filter');
      if (initialFilter && ['3d', 'web', 'graphic', 'branding', 'video', 'automation'].includes(initialFilter)) {
        currentCategoryFilter = initialFilter;
      }
    } catch (e) {
      // Ignore URL parse error
    }

    // Connect any article links with data-gallery-filter
    document.querySelectorAll('[data-gallery-filter]').forEach(function (link) {
      link.addEventListener('click', function () {
        const targetFilter = link.getAttribute('data-gallery-filter');
        if (targetFilter) {
          applyFilter(targetFilter);
          const gallerySection = document.getElementById('gallery');
          if (gallerySection) {
            gallerySection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    // Run initial filtering
    applyCombinedFiltering();

    // 4. Lightbox Implementation
    if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose || !lightboxPrev || !lightboxNext) {
      return;
    }

    function getVisibleItems() {
      return Array.from(galleryItems).filter(function (item) {
        return !item.classList.contains('hidden');
      });
    }

    function openLightbox(index) {
      const visible = getVisibleItems();
      if (!visible.length) return;

      if (!lightbox.classList.contains('active')) {
        previouslyFocusedElement = document.activeElement;
      }
      window.clearTimeout(clearImageTimer);

      currentIndex = (index + visible.length) % visible.length;
      const item = visible[currentIndex];
      const img = item.querySelector('img');
      const titleEl = item.querySelector('.gallery-item__info h3');
      const catEl = item.querySelector('.gallery-item__info span');
      const descEl = item.querySelector('.gallery-item__desc');
      const statusText = item.getAttribute('data-status') || '';
      const toolsText = item.getAttribute('data-tools') || '';
      const ctaUrl = item.getAttribute('data-service-url') || '';

      const titleText = titleEl ? titleEl.textContent : 'Project Preview';
      const catText = catEl ? catEl.textContent : '';
      const descText = descEl ? descEl.textContent : '';
      const ofWord = tr('lightboxOf', 'of');
      const needSimilarText = tr('needSomethingSimilar', 'Need something similar?');

      lightboxImg.src = img ? img.src : '';
      lightboxImg.alt = img ? img.alt : titleText;

      let extraMeta = '';
      if (statusText) {
        const isClient = statusText.toLowerCase().includes('client') || statusText.toLowerCase().includes('kunden') || statusText.toLowerCase().includes('عميل');
        const badgeClass = isClient ? 'status-client' : 'status-concept';
        extraMeta += `<span class="gallery-lb-status ${badgeClass}">${statusText}</span>`;
      }
      if (toolsText) {
        extraMeta += `<span class="gallery-lb-tools"><i class="fas fa-wrench" aria-hidden="true"></i> ${toolsText}</span>`;
      }

      let ctaHtml = '';
      if (ctaUrl) {
        ctaHtml = `
          <div class="gallery-lb-cta">
            <a href="${ctaUrl}" class="gallery-lb-btn">
              <span>${needSimilarText}</span>
              <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        `;
      }

      lightboxCaption.innerHTML = `
        <div class="gallery-lb-header">
          <div class="gallery-lb-titles">
            <strong>${titleText}</strong>
            <span class="gallery-lb-dot">•</span>
            <span class="gallery-lb-cat">${catText}</span>
            <span class="gallery-lb-dot">•</span>
            <span class="gallery-lb-count">${currentIndex + 1} ${ofWord} ${visible.length}</span>
          </div>
          ${extraMeta ? `<div class="gallery-lb-meta">${extraMeta}</div>` : ''}
        </div>
        ${descText ? `<p class="gallery-lb-desc">${descText}</p>` : ''}
        ${ctaHtml}
      `;

      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      clearImageTimer = window.setTimeout(function () {
        lightboxImg.src = '';
      }, 350);
      if (previouslyFocusedElement instanceof HTMLElement) {
        previouslyFocusedElement.focus();
      }
    }

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function (e) {
        if (e.target && (e.target.closest('.gallery-item__service-link') || e.target.closest('.gallery-item__card-footer a'))) {
          return; // Allow native navigation to the service page
        }
        const visible = getVisibleItems();
        const visibleIndex = visible.indexOf(item);
        if (visibleIndex !== -1) {
          openLightbox(visibleIndex);
        }
      });

      item.addEventListener('keydown', function (e) {
        if (e.target !== item || (e.key !== 'Enter' && e.key !== ' ')) return;
        if (document.activeElement && document.activeElement.classList.contains('gallery-item__service-link')) return;
        e.preventDefault();
        const visible = getVisibleItems();
        const visibleIndex = visible.indexOf(item);
        if (visibleIndex !== -1) {
          openLightbox(visibleIndex);
        }
      });

      const serviceLink = item.querySelector('.gallery-item__service-link');
      if (serviceLink) {
        serviceLink.addEventListener('click', function (e) {
          e.stopPropagation();
        });
      }

      const zoomBtn = item.querySelector('.gallery-item__zoom');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          const visible = getVisibleItems();
          const visibleIndex = visible.indexOf(item);
          if (visibleIndex !== -1) {
            openLightbox(visibleIndex);
          }
        });
      }
    });

    lightboxClose.addEventListener('click', closeLightbox);

    lightboxPrev.addEventListener('click', function (e) {
      e.stopPropagation();
      openLightbox(currentIndex - 1);
    });

    lightboxNext.addEventListener('click', function (e) {
      e.stopPropagation();
      openLightbox(currentIndex + 1);
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    // Touch swipe for mobile devices
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          openLightbox(isRTL ? currentIndex + 1 : currentIndex - 1);
        } else {
          openLightbox(isRTL ? currentIndex - 1 : currentIndex + 1);
        }
      }
    }, { passive: true });

    // Keyboard navigation & focus trap
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;

      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        openLightbox(isRTL ? currentIndex + 1 : currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        openLightbox(isRTL ? currentIndex - 1 : currentIndex + 1);
      } else if (e.key === 'Tab') {
        const controls = [lightboxClose, lightboxPrev, lightboxNext];
        const currentControlIndex = controls.indexOf(document.activeElement);
        if (e.shiftKey && currentControlIndex === 0) {
          e.preventDefault();
          lightboxNext.focus();
        } else if (!e.shiftKey && currentControlIndex === controls.length - 1) {
          e.preventDefault();
          lightboxClose.focus();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
