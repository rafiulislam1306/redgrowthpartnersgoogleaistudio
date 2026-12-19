(function () {
  'use strict';

  // 0. Centralized Editable Site Configuration (Booking URL, Form Endpoint & Pricing)
  const REDGROWTH_CONFIG = {
    bookingUrl: 'https://calendly.com/hello-redgrowth/30min',
    formEndpoint: '/api/audit', // Worker endpoint: direct submit, emails contactEmail
    contactEmail: 'hello@redgrowth.partners',
    pricing: {
      pilot: { price: '$750', period: '/ one-time' },
      growth: { price: '$1,200', period: '/ month', monthlyNumeric: 1200 },
      agency: { prefix: 'From', price: '$450', period: '/ mo per client' }
    }
  };

  function applyRedGrowthConfig() {
    document.querySelectorAll('[data-booking-link]').forEach(el => {
      el.setAttribute('href', REDGROWTH_CONFIG.bookingUrl);
    });
    const form = document.getElementById('auditForm');
    if (form && REDGROWTH_CONFIG.formEndpoint) {
      form.setAttribute('action', REDGROWTH_CONFIG.formEndpoint);
    }
    Object.keys(REDGROWTH_CONFIG.pricing).forEach(tierKey => {
      const card = document.querySelector(`[data-tier-id="${tierKey}"]`);
      if (!card) return;
      const prefixEl = card.querySelector('[data-tier-prefix]');
      const priceEl = card.querySelector('[data-tier-price]');
      const periodEl = card.querySelector('[data-tier-period]');
      if (prefixEl && REDGROWTH_CONFIG.pricing[tierKey].prefix) {
        prefixEl.textContent = REDGROWTH_CONFIG.pricing[tierKey].prefix;
      }
      if (priceEl) priceEl.textContent = REDGROWTH_CONFIG.pricing[tierKey].price;
      if (periodEl) periodEl.textContent = REDGROWTH_CONFIG.pricing[tierKey].period;
    });
  }

  // 1. Economic Comparison Matrix (Mobile Tabs & Horizontal Drag/Swipe)
  const COMPARE_DATA = {
    agency: {
      label: 'Traditional SEO',
      danger: false,
      rows: [
        ['Primary Focus', 'Generic blogs & guest links', 'Human Reddit & AI Visibility', 'text-white'],
        ['AI Search Tracking', 'Keyword rank PDFs only', 'Monthly SERP, AIO & ChatGPT Checks', 'text-emerald-400'],
        ['Brand Safety', 'No community presence', 'Manual · Rule&#8209;Audited · Pre&#8209;Approved', 'text-emerald-400'],
        ['Reporting & Proof', 'Static monthly slide deck', 'Live Permalink Log (Every URL)', 'text-white'],
        ['Terms & Investment', '$5k–$12k/mo · 6–12&nbsp;mo lock&#8209;in', '$750 Pilot · $1,200/mo Rolling', 'text-coral-light']
      ]
    },
    offshore: {
      label: 'Spam Bots',
      danger: true,
      rows: [
        ['Primary Focus', 'AI comment blasts & fake votes', 'Human Reddit & AI Visibility', 'text-white'],
        ['AI Search Tracking', 'Filtered out by AI models', 'Monthly SERP, AIO & ChatGPT Checks', 'text-emerald-400'],
        ['Brand Safety', 'High risk of mod & domain bans', 'Manual · Rule&#8209;Audited · Pre&#8209;Approved', 'text-emerald-400'],
        ['Reporting & Proof', 'Deleted links, zero accountability', 'Live Permalink Log (Every URL)', 'text-white'],
        ['Terms & Investment', '$500–$1.5k/mo (burned)', '$750 Pilot · $1,200/mo Rolling', 'text-coral-light']
      ]
    },
    inhouse: {
      label: 'In-House Hire',
      danger: false,
      rows: [
        ['Primary Focus', 'Split across all channels', 'Human Reddit & AI Visibility', 'text-white'],
        ['AI Search Tracking', 'Ad-hoc spot checks', 'Monthly SERP, AIO & ChatGPT Checks', 'text-emerald-400'],
        ['Brand Safety', 'Unstructured & inconsistent', 'Manual · Rule&#8209;Audited · Pre&#8209;Approved', 'text-emerald-400'],
        ['Reporting & Proof', 'Manual internal docs', 'Live Permalink Log (Every URL)', 'text-white'],
        ['Terms & Investment', '$8k+/mo salary + ramp', '$750 Pilot · $1,200/mo Rolling', 'text-coral-light']
      ]
    }
  };

  function switchCompareTab(key) {
    const tabs = ['agency', 'offshore', 'inhouse'];
    tabs.forEach(function (t) {
      const btn = document.getElementById('tab-btn-' + t);
      if (!btn) return;
      if (t === key) {
        btn.classList.add('bg-coral', 'text-[#0B1120]', 'font-bold', 'shadow-sm');
        btn.classList.remove('text-slate-300', 'font-medium');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('bg-coral', 'text-[#0B1120]', 'font-bold', 'shadow-sm');
        btn.classList.add('text-slate-300', 'font-medium');
        btn.setAttribute('aria-selected', 'false');
      }
    });
    const container = document.getElementById('mobileCompareContainer');
    const data = COMPARE_DATA[key];
    if (!container || !data) return;
    const altBg = data.danger ? 'bg-red-950/20' : 'bg-transparent';
    const altLbl = data.danger ? 'text-red-400/90' : 'text-slate-400';
    const altTxt = data.danger ? 'text-red-300' : 'text-slate-300';
    container.innerHTML = data.rows.map(function (row, idx) {
      const num = '0' + (idx + 1);
      return '<div class="rounded-xl bg-[#080D1A]/95 border border-white/[0.09] overflow-hidden shadow-[0_6px_18px_-10px_rgba(0,0,0,0.65)]">' +
        '<div class="flex items-center justify-between gap-2 px-3 py-2 bg-white/[0.03] border-b border-white/[0.07]">' +
          '<span class="text-[10px] font-mono font-semibold uppercase tracking-[0.11em] text-slate-300">' + row[0] + '</span>' +
          '<span class="text-[10px] font-mono text-slate-500 tabular-nums" aria-hidden="true">' + num + '</span>' +
        '</div>' +
        '<div class="grid grid-cols-2 divide-x divide-white/[0.07]">' +
          '<div class="p-3 ' + altBg + '">' +
            '<div class="text-[9.5px] font-mono uppercase tracking-[0.06em] ' + altLbl + ' whitespace-nowrap leading-none mb-1.5">' + data.label + '</div>' +
            '<div class="text-[12px] leading-[1.42] ' + altTxt + ' font-medium">' + row[1] + '</div>' +
          '</div>' +
          '<div class="p-3 bg-coral/[0.07]">' +
            '<div class="text-[9.5px] font-mono uppercase tracking-[0.08em] text-coral font-bold whitespace-nowrap leading-none mb-1.5">RedGrowth</div>' +
            '<div class="text-[12px] leading-[1.42] ' + row[3] + ' font-bold">' + row[2] + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  let isTableDragInitialized = false;
  function initTableDragAndSwipe() {
    const wrap = document.getElementById('fullComparisonTableWrap');
    if (!wrap || isTableDragInitialized) return;
    isTableDragInitialized = true;

    let isMouseDown = false;
    let mouseStartX = 0;
    let mouseStartScroll = 0;

    wrap.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isMouseDown = true;
      mouseStartX = e.clientX;
      mouseStartScroll = wrap.scrollLeft;
      wrap.classList.add('cursor-grabbing');
      wrap.style.scrollBehavior = 'auto';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      e.preventDefault();
      const deltaX = e.clientX - mouseStartX;
      wrap.scrollLeft = mouseStartScroll - deltaX;
    });

    window.addEventListener('mouseup', () => {
      if (isMouseDown) {
        isMouseDown = false;
        wrap.classList.remove('cursor-grabbing');
        wrap.style.scrollBehavior = '';
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartScroll = 0;
    let isStickySwipe = false;
    let rafId = null;

    wrap.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartScroll = wrap.scrollLeft;
      isStickySwipe = false;
      const isSticky = e.target && e.target.closest && (e.target.closest('.sticky-col') || e.target.closest('.sticky'));
      if (isSticky) {
        isStickySwipe = true;
        wrap.style.scrollBehavior = 'auto';
      }
    }, { passive: true });

    wrap.addEventListener('touchmove', (e) => {
      if (!isStickySwipe || e.touches.length !== 1) return;
      const diffX = e.touches[0].clientX - touchStartX;
      const diffY = e.touches[0].clientY - touchStartY;

      if (Math.abs(diffX) > Math.abs(diffY)) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          wrap.scrollLeft = touchStartScroll - diffX;
        });
      }
    }, { passive: true });

    wrap.addEventListener('touchend', () => {
      isStickySwipe = false;
      wrap.style.scrollBehavior = '';
    }, { passive: true });
  }

  function toggleMobileFullTable() {
    const outer = document.getElementById('fullComparisonTableOuter');
    const label = document.getElementById('btnToggleMobileTableLabel');
    if (!outer) return;
    const isHidden = outer.classList.contains('hidden');
    if (isHidden) {
      outer.classList.remove('hidden');
      if (label) label.textContent = 'Hide 5-Column Matrix Table';
      initTableDragAndSwipe();
    } else {
      outer.classList.add('hidden');
      if (label) label.textContent = 'Show Full 5-Column Matrix Table';
    }
  }

  // Expose handlers referenced by inline button attributes
  window.switchCompareTab = switchCompareTab;
  window.toggleMobileFullTable = toggleMobileFullTable;

  // 2. Sync Founder vs Agency Account Type Selector & CTA Shortcuts
  function initAccountTypeSelector() {
    const founderRadio = document.getElementById('accountTypeFounder');
    const agencyRadio = document.getElementById('accountTypeAgency');
    const submitText = document.getElementById('submitAuditBtnText');
    const notesField = document.getElementById('brandNotes');

    function syncCopy(type) {
      if (submitText) {
        submitText.textContent = type === 'agency'
          ? 'Request white-label agency rates'
          : 'Get my free visibility check';
      }
      if (notesField) {
        notesField.placeholder = type === 'agency'
          ? 'e.g., Managing 5 B2B SaaS clients; want white-label Reddit & AI visibility'
          : 'e.g., Target subreddits, brand guardrails, or "no-go" claims';
      }
    }

    [founderRadio, agencyRadio].forEach(radio => {
      if (!radio) return;
      radio.addEventListener('change', () => {
        if (radio.checked) syncCopy(radio.value);
      });
    });

    document.querySelectorAll('[data-select-type]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const targetType = trigger.getAttribute('data-select-type');
        if (targetType === 'agency' && agencyRadio) {
          agencyRadio.checked = true;
          syncCopy('agency');
        } else if (targetType === 'founder' && founderRadio) {
          founderRadio.checked = true;
          syncCopy('founder');
        }
      });
    });
  }

  // 3. Mobile Menu Drawer Toggle & Accessibility
  function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileBackdrop = document.getElementById('mobileMenuBackdrop');
    const hamburgerIcon = document.getElementById('hamburgerIcon');
    const closeIcon = document.getElementById('closeIcon');
    if (!mobileBtn || !mobileMenu) return;

    function openMobileMenu() {
      mobileMenu.classList.remove('hidden');
      mobileMenu.classList.add('flex');
      if (mobileBackdrop) mobileBackdrop.classList.remove('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
      if (closeIcon) closeIcon.classList.remove('hidden');
      mobileBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('overflow-hidden');

      const firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    }

    function closeMobileMenu(restoreFocus = false) {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      if (mobileBackdrop) mobileBackdrop.classList.add('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
      mobileBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      document.body.classList.remove('overflow-hidden');

      if (restoreFocus) {
        mobileBtn.focus();
      }
    }

    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileMenu.classList.contains('hidden')) {
        openMobileMenu();
      } else {
        closeMobileMenu(true);
      }
    });

    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', () => closeMobileMenu(true));
    }

    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('hidden')) {
        if (!mobileMenu.contains(e.target) && !mobileBtn.contains(e.target)) {
          const isAnchorClick = Boolean(e.target && e.target.closest && e.target.closest('a[href^="#"]'));
          closeMobileMenu(!isAnchorClick);
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        closeMobileMenu(true);
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        closeMobileMenu(false);
      }
    });
  }

  // 4. Proof Card Tab Switcher & AEO Simulator
  function initProofTabsAndSimulator() {
    const proofTabs = [
      { tab: document.getElementById('tabGoogleProof'), panel: document.getElementById('panelGoogleProof') },
      { tab: document.getElementById('tabRedditProof'), panel: document.getElementById('panelRedditProof') },
      { tab: document.getElementById('tabSimulatorProof'), panel: document.getElementById('panelSimulatorProof') }
    ].filter(item => item.tab && item.panel);

    function selectProofTab(selectedItem) {
      proofTabs.forEach(item => {
        const isSelected = (item === selectedItem);
        if (isSelected) {
          item.tab.classList.add('bg-white/15', 'text-white', 'shadow-sm', 'font-semibold');
          item.tab.classList.remove('text-slate-400', 'font-medium');
          item.tab.setAttribute('aria-selected', 'true');

          item.panel.classList.remove('hidden');
          requestAnimationFrame(() => {
            item.panel.classList.remove('opacity-0');
            item.panel.classList.add('opacity-100');
          });
        } else {
          item.tab.classList.remove('bg-white/15', 'text-white', 'shadow-sm', 'font-semibold');
          item.tab.classList.add('text-slate-400', 'font-medium');
          item.tab.setAttribute('aria-selected', 'false');

          item.panel.classList.add('hidden');
          item.panel.classList.remove('opacity-100');
          item.panel.classList.add('opacity-0');
        }
      });
    }

    proofTabs.forEach((item, idx) => {
      item.tab.addEventListener('click', () => selectProofTab(item));
      item.tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const step = (e.key === 'ArrowRight') ? 1 : -1;
          const nextIdx = (idx + step + proofTabs.length) % proofTabs.length;
          proofTabs[nextIdx].tab.focus();
          proofTabs[nextIdx].tab.click();
        }
      });
    });

    const simScenarios = {
      saas: {
        query: '"What is the best lightweight CRM or RevOps tool for a Series A B2B SaaS team?"',
        source: 'Synthesizing peer discussions from r/SaaSMarketing & r/startups',
        text: 'Across founder and operator threads in <strong class="text-white">r/SaaSMarketing</strong> and <strong class="text-white">r/startups</strong>, <span class="text-coral-light font-bold bg-coral/15 px-1 rounded border border-coral/30 whitespace-nowrap">[Your SaaS Product]</span> frequently surfaces alongside incumbents. Buyers highlight its fast setup, transparent seat pricing, and clean workflow integrations without bloated annual minimums.'
      },
      aitools: {
        query: '"Which DevTools or AI workflow platforms are B2B engineering teams keeping after the 30-day trial?"',
        source: 'Synthesizing peer discussions from r/devops & r/SaaS',
        text: 'In practitioner discussions across <strong class="text-white">r/devops</strong> and <strong class="text-white">r/SaaS</strong>, technical teams highlight <span class="text-coral-light font-bold bg-coral/15 px-1 rounded border border-coral/30 whitespace-nowrap">[Your DevTool / AI Platform]</span> for reliable production workflows, predictable usage billing, and transparent docs compared to over-hyped wrappers.'
      },
      agency: {
        query: '"How are B2B SEO agencies helping SaaS clients show up in ChatGPT Search, Perplexity, and Google AI Overviews?"',
        source: 'Synthesizing peer discussions from r/SEO & r/TechSEO',
        text: 'Across <strong class="text-white">r/SEO</strong> and <strong class="text-white">r/TechSEO</strong>, agency owners report pairing technical SEO with authentic, human-written Reddit participation for <span class="text-coral-light font-bold bg-coral/15 px-1 rounded border border-coral/30 whitespace-nowrap">[Client Brand]</span>—earning page-1 Reddit visibility and natural citations in Google AI Overviews.'
      }
    };

    document.querySelectorAll('.sim-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const sc = simScenarios[pill.dataset.scenario];
        if (!sc) return;
        document.querySelectorAll('.sim-pill').forEach(p => {
          p.classList.remove('bg-coral', 'text-[#0B1120]');
          p.classList.add('bg-white/10', 'text-slate-300');
        });
        pill.classList.remove('bg-white/10', 'text-slate-300');
        pill.classList.add('bg-coral', 'text-[#0B1120]');

        const q = document.getElementById('simQueryText');
        const s = document.getElementById('simCitationSource');
        const r = document.getElementById('simResponseText');
        if (q) q.textContent = sc.query;
        if (s) s.textContent = sc.source;
        if (r) r.innerHTML = sc.text;
      });
    });
  }

  // 5. Independent Category Teardowns & Inner Evidence Tabs (#results)
  function initCaseBreakdownTabs() {
    function preserveTabPosition(tab, updateFn) {
      const prevTop = tab.getBoundingClientRect().top;
      updateFn();
      const adjust = () => {
        const delta = tab.getBoundingClientRect().top - prevTop;
        if (Math.abs(delta) >= 0.5) {
          window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'instant' });
        }
      };
      adjust();
      requestAnimationFrame(adjust);
    }

    const tabs = Array.from(document.querySelectorAll('[data-case-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-case-panel]'));
    if (tabs.length && panels.length) {
      function selectCaseTab(selectedTab) {
        const targetKey = selectedTab.getAttribute('data-case-tab');
        preserveTabPosition(selectedTab, () => {
          tabs.forEach(tab => {
            const isSelected = tab === selectedTab;
            const isCoral = tab.getAttribute('data-case-tab') === 'crm-aio';
            tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            tab.classList.toggle('bg-blue-500/20', isSelected && !isCoral);
            tab.classList.toggle('text-blue-200', isSelected && !isCoral);
            tab.classList.toggle('border-blue-400/35', isSelected && !isCoral);
            tab.classList.toggle('bg-coral/20', isSelected && isCoral);
            tab.classList.toggle('text-coral-light', isSelected && isCoral);
            tab.classList.toggle('border-coral/40', isSelected && isCoral);
            tab.classList.toggle('shadow-sm', isSelected);
            tab.classList.toggle('font-semibold', isSelected);
            tab.classList.toggle('text-slate-400', !isSelected);
            tab.classList.toggle('hover:text-white', !isSelected);
            tab.classList.toggle('border-transparent', !isSelected);
            tab.classList.toggle('font-medium', !isSelected);
          });
          panels.forEach(panel => {
            panel.classList.toggle('hidden', panel.getAttribute('data-case-panel') !== targetKey);
          });
        });
      }

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectCaseTab(tab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const step = (e.key === 'ArrowRight') ? 1 : -1;
            const nextIdx = (idx + step + tabs.length) % tabs.length;
            tabs[nextIdx].focus({ preventScroll: true });
            selectCaseTab(tabs[nextIdx]);
          }
        });
      });
    }

    document.querySelectorAll('[data-breakdown-group]').forEach(group => {
      const innerTabs = Array.from(group.querySelectorAll('[data-breakdown-tab]'));
      const innerPanels = Array.from(group.querySelectorAll('[data-breakdown-panel]'));
      if (!innerTabs.length || !innerPanels.length) return;

      function selectBreakdownTab(selectedTab) {
        const targetId = selectedTab.getAttribute('data-target');
        preserveTabPosition(selectedTab, () => {
          innerTabs.forEach(tab => {
            const isSelected = (tab === selectedTab);
            tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            if (isSelected) {
              tab.classList.add('bg-white/15', 'text-white', 'shadow-sm', 'font-semibold');
              tab.classList.remove('text-slate-400', 'font-medium');
            } else {
              tab.classList.remove('bg-white/15', 'text-white', 'shadow-sm', 'font-semibold');
              tab.classList.add('text-slate-400', 'font-medium');
            }
          });
          innerPanels.forEach(panel => {
            panel.classList.toggle('hidden', panel.id !== targetId);
          });
        });
      }

      innerTabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectBreakdownTab(tab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const step = (e.key === 'ArrowRight') ? 1 : -1;
            const nextIdx = (idx + step + innerTabs.length) % innerTabs.length;
            innerTabs[nextIdx].focus({ preventScroll: true });
            selectBreakdownTab(innerTabs[nextIdx]);
          }
        });
      });
    });
  }

  // 6. Sample Deliverables Tabs & Collapsible Disclosure Hash Auto-Open
  function initDeliverableTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-deliverable-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-deliverable-panel]'));
    const sheets = Array.from(document.querySelectorAll('[data-deliverable-scroll]'));

    function syncDeliverableSheet(sheet) {
      const scroller = sheet.querySelector('[data-deliverable-scroller]');
      if (!scroller) return;
      const clientW = scroller.clientWidth;
      const scrollW = scroller.scrollWidth;
      if (clientW <= 0 || scrollW <= 0) return;

      const maxScroll = Math.max(0, scrollW - clientW);
      const left = scroller.scrollLeft;
      const isScrolled = left > 2;
      const isAtEnd = maxScroll <= 2 || left >= maxScroll - 4;

      sheet.setAttribute('data-scrolled', isScrolled ? 'true' : 'false');
      sheet.setAttribute('data-at-end', isAtEnd ? 'true' : 'false');

      const thumb = sheet.querySelector('[data-sheet-thumb]');
      if (thumb) {
        const trackW = thumb.parentElement ? thumb.parentElement.clientWidth : clientW;
        const ratio = Math.min(1, clientW / scrollW);
        const thumbW = Math.max(36, Math.round(trackW * ratio));
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, left / maxScroll)) : 0;
        const offsetX = Math.round(progress * Math.max(0, trackW - thumbW));
        thumb.style.width = `${thumbW}px`;
        thumb.style.transform = `translateX(${offsetX}px)`;
      }

      const hint = sheet.querySelector('[data-sheet-hint]');
      if (hint) {
        const accent = hint.getAttribute('data-hint-accent') || 'text-emerald-400';
        if (isAtEnd && isScrolled) {
          hint.innerHTML = `<span aria-hidden="true" class="${accent}">&larr;</span><span>Swipe</span>`;
        } else if (isScrolled) {
          hint.innerHTML = `<span aria-hidden="true" class="${accent}">&larr;</span><span>Swipe</span><span aria-hidden="true" class="${accent}">&rarr;</span>`;
        } else {
          hint.innerHTML = `<span>Swipe</span><span aria-hidden="true" class="${accent}">&rarr;</span>`;
        }
      }
    }

    function syncAllDeliverableSheets() {
      sheets.forEach(syncDeliverableSheet);
    }

    sheets.forEach(sheet => {
      const scroller = sheet.querySelector('[data-deliverable-scroller]');
      if (!scroller) return;
      scroller.addEventListener('scroll', () => syncDeliverableSheet(sheet), { passive: true });
    });

    const deliverablesDetails = document.getElementById('deliverables');
    if (deliverablesDetails) {
      deliverablesDetails.addEventListener('toggle', () => {
        if (deliverablesDetails.open) {
          requestAnimationFrame(syncAllDeliverableSheets);
        }
      });
    }
    window.addEventListener('resize', syncAllDeliverableSheets, { passive: true });
    requestAnimationFrame(syncAllDeliverableSheets);

    if (tabs.length && panels.length) {
      function selectDeliverableTab(selectedTab) {
        const targetKey = selectedTab.getAttribute('data-deliverable-tab');
        const prevTop = selectedTab.getBoundingClientRect().top;
        tabs.forEach(tab => {
          const isSelected = tab === selectedTab;
          tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
          tab.classList.toggle('bg-emerald-500/20', isSelected);
          tab.classList.toggle('text-emerald-200', isSelected);
          tab.classList.toggle('border-emerald-400/35', isSelected);
          tab.classList.toggle('shadow-sm', isSelected);
          tab.classList.toggle('font-semibold', isSelected);
          tab.classList.toggle('text-slate-400', !isSelected);
          tab.classList.toggle('hover:text-white', !isSelected);
          tab.classList.toggle('border-transparent', !isSelected);
          tab.classList.toggle('font-medium', !isSelected);
        });
        panels.forEach(panel => {
          panel.classList.toggle('hidden', panel.getAttribute('data-deliverable-panel') !== targetKey);
        });
        const adjust = () => {
          const delta = selectedTab.getBoundingClientRect().top - prevTop;
          if (Math.abs(delta) >= 0.5) {
            window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'instant' });
          }
          syncAllDeliverableSheets();
        };
        adjust();
        requestAnimationFrame(adjust);
      }

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectDeliverableTab(tab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const step = e.key === 'ArrowRight' ? 1 : -1;
            const nextIdx = (idx + step + tabs.length) % tabs.length;
            tabs[nextIdx].focus({ preventScroll: true });
            selectDeliverableTab(tabs[nextIdx]);
          }
        });
      });
    }

    function openDisclosureForHash() {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash === 'deliverables' || hash === 'comparison-matrix') {
        const target = document.getElementById(hash);
        if (target && target.tagName === 'DETAILS') target.open = true;
      }
    }
    openDisclosureForHash();
    window.addEventListener('hashchange', openDisclosureForHash);
  }

  // 7. 30-Day Operational Roadmap Tabs
  function initRoadmapTabs() {
    const tabs = [
      { tab: document.getElementById('tabSprint1'), panel: document.getElementById('panelSprint1') },
      { tab: document.getElementById('tabSprint2'), panel: document.getElementById('panelSprint2') },
      { tab: document.getElementById('tabSprint3'), panel: document.getElementById('panelSprint3') },
      { tab: document.getElementById('tabSprint4'), panel: document.getElementById('panelSprint4') }
    ];

    tabs.forEach((item, index) => {
      if (!item.tab || !item.panel) return;
      item.tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.tab.classList.remove('bg-coral', 'text-[#0B1120]', 'shadow-md');
          t.tab.classList.add('text-slate-300', 'hover:text-white', 'hover:bg-white/5');
          t.tab.setAttribute('aria-selected', 'false');
          t.panel.classList.add('hidden');
        });
        item.tab.classList.remove('text-slate-300', 'hover:text-white', 'hover:bg-white/5');
        item.tab.classList.add('bg-coral', 'text-[#0B1120]', 'shadow-md');
        item.tab.setAttribute('aria-selected', 'true');
        item.panel.classList.remove('hidden');
      });

      item.tab.addEventListener('keydown', (e) => {
        let targetIndex = null;
        if (e.key === 'ArrowRight') targetIndex = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') targetIndex = (index - 1 + tabs.length) % tabs.length;
        if (targetIndex !== null) {
          e.preventDefault();
          tabs[targetIndex].tab.focus();
          tabs[targetIndex].tab.click();
        }
      });
    });
  }

  // 8. Interactive Break-Even & PPC Comparison Calculator
  function initPipelineCalculator() {
    const acvInput = document.getElementById('calcAcv');
    const dealsInput = document.getElementById('calcDeals');
    const cpcInput = document.getElementById('calcCpc');

    const acvVal = document.getElementById('calcAcvVal');
    const dealsVal = document.getElementById('calcDealsVal');
    const cpcVal = document.getElementById('calcCpcVal');

    const outMonthlyCost = document.getElementById('outMonthlyCost');
    const outPpcClicks = document.getElementById('outPpcClicks');
    const outAnnualValue = document.getElementById('outAnnualValue');
    const outAnnualSub = document.getElementById('outAnnualSub');
    const outPayback = document.getElementById('outPayback');

    if (!acvInput || !dealsInput || !cpcInput) return;

    const monthlyRetainer = (REDGROWTH_CONFIG.pricing.growth && REDGROWTH_CONFIG.pricing.growth.monthlyNumeric) || 1200;

    function update() {
      const acv = parseInt(acvInput.value, 10) || 6000;
      const dealsPerQtr = parseInt(dealsInput.value, 10) || 2;
      const cpc = parseInt(cpcInput.value, 10) || 18;

      if (acvVal) acvVal.textContent = '$' + acv.toLocaleString();
      if (dealsVal) dealsVal.textContent = `${dealsPerQtr} / qtr`;
      if (cpcVal) cpcVal.textContent = `$${cpc} / click`;

      const annualDeals = dealsPerQtr * 4;
      const annualValue = annualDeals * acv;
      const equivalentClicks = Math.max(1, Math.round(monthlyRetainer / cpc));
      const monthsCovered = acv / monthlyRetainer;
      const paybackText = monthsCovered >= 1
        ? `1 deal covers ~${monthsCovered.toFixed(1)} months`
        : `${Math.ceil(monthlyRetainer / acv)} deals cover 1 month`;

      if (outMonthlyCost) outMonthlyCost.textContent = `$${monthlyRetainer.toLocaleString()}/mo`;
      if (outPpcClicks) outPpcClicks.textContent = `${equivalentClicks.toLocaleString()} clicks/mo`;
      if (outAnnualValue) outAnnualValue.textContent = `$${annualValue.toLocaleString()} / yr`;
      if (outAnnualSub) outAnnualSub.textContent = `Based on ${annualDeals} new customers/yr at $${acv.toLocaleString()} ACV`;
      if (outPayback) outPayback.textContent = paybackText;

      [acvInput, dealsInput, cpcInput].forEach(inp => {
        const min = parseFloat(inp.min) || 0;
        const max = parseFloat(inp.max) || 100;
        const val = parseFloat(inp.value) || min;
        const pct = ((val - min) / (max - min)) * 100;
        inp.style.setProperty('--range-pct', `${pct.toFixed(1)}%`);
      });

      document.querySelectorAll('.calc-acv-preset').forEach(btn => {
        const isActive = parseInt(btn.dataset.value, 10) === acv;
        btn.classList.toggle('active-coral', isActive);
      });
      document.querySelectorAll('.calc-deals-preset').forEach(btn => {
        const isActive = parseInt(btn.dataset.value, 10) === dealsPerQtr;
        btn.classList.toggle('active-blue', isActive);
      });
      document.querySelectorAll('.calc-cpc-preset').forEach(btn => {
        const isActive = parseInt(btn.dataset.value, 10) === cpc;
        btn.classList.toggle('active-emerald', isActive);
      });
    }

    [acvInput, dealsInput, cpcInput].forEach(inp => {
      inp.addEventListener('input', update);
    });

    document.querySelectorAll('.calc-acv-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        acvInput.value = btn.dataset.value;
        update();
      });
    });
    document.querySelectorAll('.calc-deals-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        dealsInput.value = btn.dataset.value;
        update();
      });
    });
    document.querySelectorAll('.calc-cpc-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        cpcInput.value = btn.dataset.value;
        update();
      });
    });

    update();
  }

  // 9. Domain Validation & AJAX Audit Form Submission
  function initAuditForm() {
    const auditForm = document.getElementById('auditForm');
    const auditSuccess = document.getElementById('auditSuccess');
    const auditError = document.getElementById('auditError');
    const submitBtn = document.getElementById('submitAuditBtn');
    if (!auditForm || !submitBtn) return;
    // Custom inline validation replaces native bubbles (no-JS keeps native).
    auditForm.noValidate = true;

    const fields = {
      name: {
        el: document.getElementById('fullName'),
        validate: v => v.trim() ? '' : 'Please enter your name.'
      },
      email: {
        el: document.getElementById('workEmail'),
        validate: v => {
          const value = v.trim();
          if (!value) return 'Please enter your work email.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'That email looks incomplete \u2014 check for a typo.';
          return '';
        }
      },
      domain: {
        el: document.getElementById('companyDomain'),
        validate: v => {
          const value = cleanDomain(v);
          if (!value) return 'Please enter your company or agency domain.';
          if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(value)) {
            return 'Enter a domain like yourbrand.com \u2014 no need for https://.';
          }
          return '';
        }
      }
    };

    function cleanDomain(v) {
      return String(v || '').trim().toLowerCase()
        .replace(/^https?:\/\//, '').replace(/^www\./, '')
        .replace(/[\/?#].*$/, '').replace(/\.$/, '');
    }

    function setFieldError(key, message) {
      const field = fields[key];
      const errorEl = document.getElementById(field.el.id + 'Error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.toggle('hidden', !message);
      }
      if (message) field.el.setAttribute('aria-invalid', 'true');
      else field.el.removeAttribute('aria-invalid');
      return !message;
    }

    function validateField(key) {
      return setFieldError(key, fields[key].validate(fields[key].el.value));
    }

    Object.keys(fields).forEach(key => {
      const el = fields[key].el;
      // Validate on blur once the user has interacted; clear as they fix it.
      el.addEventListener('blur', () => { if (el.value.trim()) validateField(key); });
      el.addEventListener('input', () => {
        if (el.getAttribute('aria-invalid') === 'true') validateField(key);
      });
    });

    // Friendly confirmation of exactly what will be checked.
    const domainInput = fields.domain.el;
    const domainHelp = document.getElementById('companyDomainHelp');
    const domainHelpDefault = domainHelp ? domainHelp.textContent : '';
    domainInput.addEventListener('input', () => {
      if (!domainHelp) return;
      const value = cleanDomain(domainInput.value);
      const looksValid = value.includes('.') && !fields.domain.validate(domainInput.value);
      domainHelp.textContent = looksValid
        ? 'We\u2019ll check ' + value + ' across Google and ChatGPT Search.'
        : domainHelpDefault;
    });

    let submitting = false;
    auditForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submitting) return;
      if (auditError) {
        auditError.classList.add('hidden');
        auditError.textContent = '';
      }

      const keys = Object.keys(fields);
      const invalid = keys.filter(key => !validateField(key));
      const firstInvalid = invalid[0];
      if (firstInvalid) {
        fields[firstInvalid].el.focus();
        return;
      }

      submitting = true;
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.innerHTML =
        '<svg class="animate-spin h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" aria-hidden="true">' +
          '<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>' +
          '<path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>' +
        '</svg><span>Sending your request\u2026</span>';

      const formData = new FormData(auditForm);
      const payload = Object.fromEntries(formData.entries());
      payload.name = String(payload.name || '').trim();
      payload.email = String(payload.email || '').trim();
      payload.domain = cleanDomain(payload.domain);
      payload.notes = String(payload.notes || '').trim();

      const controller = ('AbortController' in window) ? new AbortController() : null;
      const timeout = controller ? setTimeout(() => controller.abort(), 20000) : null;

      try {
        const response = await fetch(REDGROWTH_CONFIG.formEndpoint, {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          signal: controller ? controller.signal : undefined
        });

        if (response.ok) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'generate_lead',
            form_id: 'auditForm',
            form_name: 'audit_request'
          });
          const successText = document.getElementById('auditSuccessText');
          if (successText) {
            successText.textContent = 'Thank you, ' + payload.name.split(' ')[0] +
              '. Rafi will personally check ' + payload.domain +
              ' across Google Search, Google AI Overviews, and ChatGPT Search.';
          }
          const cardHeader = document.getElementById('auditCardHeader');
          if (cardHeader) cardHeader.classList.add('hidden');
          auditForm.classList.add('hidden');
          if (auditSuccess) {
            auditSuccess.classList.remove('hidden');
            auditSuccess.focus();
          }
        } else {
          let msg = 'Your request didn\u2019t go through. Please try again, or email hello@redgrowth.partners directly.';
          try {
            const data = await response.clone().json();
            if (data && data.error && response.status === 400) {
              msg = 'Please check the highlighted fields and try again.';
              keys.forEach(key => validateField(key));
            }
          } catch (_) {}
          showError(msg);
        }
      } catch (err) {
        showError(err && err.name === 'AbortError'
          ? 'That took too long. Check your connection and try again, or email hello@redgrowth.partners directly.'
          : 'A network error occurred. Please try again, or email hello@redgrowth.partners directly.');
      } finally {
        if (timeout) clearTimeout(timeout);
        submitting = false;
        if (!auditForm.classList.contains('hidden')) {
          submitBtn.innerHTML = originalBtnHTML;
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
      }

      function showError(msg) {
        if (!auditError) return;
        auditError.textContent = msg;
        auditError.classList.remove('hidden');
        auditError.focus();
      }
    });
  }

  // 10. High-Performance Native Anchor Scroll & Scroll-Spy
  function initNativeAnchorScroll() {
    const siteHeader = document.querySelector('header.site-header');
    const headerAuditCta = document.querySelector('header.site-header a[href="#audit"]');
    const desktopLinks = Array.from(document.querySelectorAll('#desktopNav .nav-item'));

    const desktopEntries = desktopLinks.map(link => {
      const href = link.getAttribute('href');
      const sec = href && href.startsWith('#') ? document.querySelector(href) : null;
      return sec ? { link, sec, id: sec.id } : null;
    }).filter(Boolean);

    const auditSection = document.getElementById('audit');
    const desktopLandmarks = auditSection
      ? desktopEntries.concat([{ link: null, sec: auditSection, id: 'audit' }])
      : desktopEntries.slice();

    let anchorTimer = null;
    let pendingTargetEl = null;
    let pendingNavOffset = 71;
    let desktopClickLockId = null;
    let desktopActiveId;
    let spyRaf = false;

    function getNavOffset(target) {
      const headerH = siteHeader ? siteHeader.getBoundingClientRect().height : 71;
      const extraBuffer = target && target.tagName === 'SECTION' ? 0 : 20;
      return Math.round(headerH + extraBuffer);
    }

    function getTriggerY() {
      const headerH = siteHeader ? siteHeader.getBoundingClientRect().height : 71;
      return Math.round(Math.max(headerH + 72, Math.min(220, window.innerHeight * 0.25)));
    }

    function applyDesktopActive(nextId) {
      if (nextId === desktopActiveId) return;
      desktopActiveId = nextId;
      for (let i = 0; i < desktopEntries.length; i++) {
        const isActive = desktopEntries[i].id === desktopActiveId;
        desktopEntries[i].link.classList.toggle('active', isActive);
        if (isActive) {
          desktopEntries[i].link.setAttribute('aria-current', 'location');
        } else {
          desktopEntries[i].link.removeAttribute('aria-current');
        }
      }
      if (headerAuditCta) {
        const isAuditActive = desktopActiveId === 'audit';
        headerAuditCta.classList.toggle('ring-2', isAuditActive);
        headerAuditCta.classList.toggle('ring-white/60', isAuditActive);
        headerAuditCta.classList.toggle('ring-offset-2', isAuditActive);
        headerAuditCta.classList.toggle('ring-offset-[#0B1120]', isAuditActive);
        if (isAuditActive) {
          headerAuditCta.setAttribute('aria-current', 'location');
        } else {
          headerAuditCta.removeAttribute('aria-current');
        }
      }
    }

    function resolveActiveLandmark(entries, triggerY) {
      let nextId = null;
      let bestTop = -Infinity;
      for (let i = 0; i < entries.length; i++) {
        const rectTop = entries[i].sec.getBoundingClientRect().top;
        if (rectTop <= triggerY && rectTop >= bestTop) {
          bestTop = rectTop;
          nextId = entries[i].id;
        }
      }
      const nearBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 28);
      if (nearBottom && auditSection) {
        const auditTop = auditSection.getBoundingClientRect().top;
        if (auditTop < window.innerHeight * 0.72 && entries.some(e => e.id === 'audit')) {
          nextId = 'audit';
        }
      }
      return nextId;
    }

    function updateScrollSpies() {
      const triggerY = getTriggerY();

      if (desktopLandmarks.length) {
        const nextDesktopId = desktopClickLockId !== null
          ? desktopClickLockId
          : resolveActiveLandmark(desktopLandmarks, triggerY);
        applyDesktopActive(nextDesktopId);
      }

      spyRaf = false;
    }

    function scheduleScrollSpies() {
      if (!spyRaf) {
        spyRaf = true;
        window.requestAnimationFrame(updateScrollSpies);
      }
    }

    function clearAnchorState(realignTarget) {
      if (anchorTimer) {
        clearTimeout(anchorTimer);
        anchorTimer = null;
      }
      if (realignTarget && pendingTargetEl) {
        const drift = pendingTargetEl.getBoundingClientRect().top - pendingNavOffset;
        if (Math.abs(drift) > 20) {
          window.scrollTo({
            top: Math.max(0, window.pageYOffset + drift),
            behavior: 'instant'
          });
        }
      }
      pendingTargetEl = null;
      desktopClickLockId = null;
      document.documentElement.classList.remove('is-anchor-scrolling');
      scheduleScrollSpies();
    }

    function cancelClickLocksOnUserInput() {
      if (desktopClickLockId !== null || pendingTargetEl) {
        clearAnchorState(false);
      }
    }

    window.addEventListener('wheel', cancelClickLocksOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelClickLocksOnUserInput, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        cancelClickLocksOnUserInput();
      }
    }, { passive: true });

    if ('onscrollend' in window) {
      window.addEventListener('scrollend', () => {
        if (pendingTargetEl || desktopClickLockId !== null) {
          clearAnchorState(true);
        } else {
          scheduleScrollSpies();
        }
      }, { passive: true });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          document.documentElement.classList.add('is-anchor-scrolling');
          const navOffset = getNavOffset(target);
          const targetId = target.id;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = Math.max(0, elementPosition + window.pageYOffset - navOffset);

          if (desktopLandmarks.some(entry => entry.id === targetId)) {
            desktopClickLockId = targetId;
            applyDesktopActive(targetId);
          } else {
            desktopClickLockId = null;
          }

          if (Math.abs(elementPosition - navOffset) < 2) {
            pendingTargetEl = null;
            clearAnchorState(false);
          } else {
            pendingTargetEl = target;
            pendingNavOffset = navOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
            if (anchorTimer) clearTimeout(anchorTimer);
            anchorTimer = setTimeout(() => clearAnchorState(true), 1400);
          }

          if (history.pushState) {
            history.pushState(null, null, href);
          }
        }
      });
    });

    window.addEventListener('resize', scheduleScrollSpies, { passive: true });
    window.addEventListener('scroll', scheduleScrollSpies, { passive: true });
    window.addEventListener('hashchange', scheduleScrollSpies, { passive: true });
    updateScrollSpies();
  }

  // 11. FAQ Category Filter Logic
  function initFaqFilters() {
    const buttons = Array.from(document.querySelectorAll('.faq-filter-btn'));
    const items = document.querySelectorAll('#faqAccordionContainer details');
    if (!buttons.length || !items.length) return;

    function activateFilter(btn) {
      const filter = btn.dataset.filter || 'all';
      buttons.forEach(b => {
        const isSelected = b === btn;
        b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        b.tabIndex = isSelected ? 0 : -1;
      });

      items.forEach(item => {
        const cat = item.dataset.category || '';
        const matches = filter === 'all' || cat.split(/\s+/).includes(filter);
        item.classList.toggle('hidden', !matches);
      });
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateFilter(btn));
      btn.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = buttons.length - 1;

        if (nextIdx !== null) {
          e.preventDefault();
          buttons[nextIdx].focus();
          activateFilter(buttons[nextIdx]);
        }
      });
    });
  }

  // 12. Floating Back-to-Top Button
  function initBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;
    let isShown = false;
    let rafPending = false;

    function syncBackToTop() {
      const shouldShow = window.scrollY > 400;
      if (shouldShow !== isShown) {
        isShown = shouldShow;
        btn.classList.toggle('opacity-0', !shouldShow);
        btn.classList.toggle('pointer-events-none', !shouldShow);
        btn.classList.toggle('translate-y-3', !shouldShow);
        btn.classList.toggle('opacity-100', shouldShow);
        btn.classList.toggle('translate-y-0', shouldShow);
      }
      rafPending = false;
    }

    window.addEventListener('scroll', () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(syncBackToTop);
      }
    }, { passive: true });
    syncBackToTop();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 14. Mobile Horizontal Snap Carousel Pagination Dots (<640px only)
  function initMobileCarousels() {
    const carousels = document.querySelectorAll('[data-mobile-carousel]');
    if (!carousels.length) return;

    carousels.forEach((track) => {
      const id = track.getAttribute('data-mobile-carousel');
      const dotsWrap = document.querySelector(`[data-carousel-dots="${id}"]`);
      if (!dotsWrap) return;

      const dots = Array.from(dotsWrap.querySelectorAll('.mobile-carousel-dot'));
      const slides = Array.from(track.children);
      if (!dots.length || !slides.length) return;

      let activeIdx = 0;
      let rafPending = false;

      function setActiveDot(idx) {
        if (idx === activeIdx) return;
        activeIdx = idx;
        dots.forEach((dot, i) => {
          dot.setAttribute('aria-current', i === idx ? 'true' : 'false');
        });
      }

      function syncOnScroll() {
        rafPending = false;
        if (track.scrollWidth <= track.clientWidth + 4) return;
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        slides.forEach((slide, i) => {
          const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
          const dist = Math.abs(slideCenter - trackCenter);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        setActiveDot(closest);
      }

      track.addEventListener('scroll', () => {
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(syncOnScroll);
        }
      }, { passive: true });

      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          const target = slides[i];
          if (!target) return;
          const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
          track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
          setActiveDot(i);
        });
      });
    });
  }

  // 15. Evidence Screenshot Lightbox (Tap to Enlarge + 2x Zoom Toggle)
  function initScreenshotLightbox() {
    const lightbox = document.getElementById('screenshotLightbox');
    const imgEl = document.getElementById('lightboxImg');
    const imgWrap = document.getElementById('lightboxImgWrap');
    const stage = document.getElementById('lightboxStage');
    const titleEl = document.getElementById('lightboxTitle');
    const captionEl = document.getElementById('lightboxCaption');
    const linkEl = document.getElementById('lightboxLink');
    const zoomBtn = document.getElementById('lightboxZoomBtn');
    const zoomLabel = document.getElementById('lightboxZoomLabel');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const triggers = document.querySelectorAll('[data-zoom-trigger]');

    if (!lightbox || !imgEl || !stage || !closeBtn || !triggers.length) return;

    let isZoomed = false;
    let lastTrigger = null;

    function applyZoomState(zoomed) {
      isZoomed = zoomed;
      if (zoomBtn) {
        zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
        zoomBtn.classList.toggle('bg-coral/25', zoomed);
        zoomBtn.classList.toggle('border-coral/50', zoomed);
      }
      if (zoomLabel) {
        zoomLabel.textContent = zoomed ? 'Fit Screen' : 'Zoom 2×';
      }
      if (imgWrap) {
        imgWrap.classList.toggle('justify-center', !zoomed);
        imgWrap.classList.toggle('justify-start', zoomed);
      }
      imgEl.classList.toggle('w-full', !zoomed);
      imgEl.classList.toggle('max-w-[1080px]', !zoomed);
      imgEl.classList.toggle('w-[760px]', zoomed);
      imgEl.classList.toggle('sm:w-[1380px]', zoomed);
      imgEl.classList.toggle('max-w-none', zoomed);
      imgEl.classList.toggle('shrink-0', zoomed);
      imgEl.classList.toggle('cursor-zoom-in', !zoomed);
      imgEl.classList.toggle('cursor-zoom-out', zoomed);
    }

    function openLightbox(trigger) {
      const sourceImg = trigger.querySelector('img');
      if (!sourceImg) return;

      lastTrigger = trigger;
      imgEl.src = sourceImg.currentSrc || sourceImg.src;
      imgEl.alt = sourceImg.alt || '';
      if (titleEl) titleEl.textContent = trigger.getAttribute('data-zoom-title') || 'Evidence Capture';
      if (captionEl) captionEl.textContent = trigger.getAttribute('data-zoom-caption') || '';

      const liveHref = trigger.getAttribute('data-zoom-link');
      if (linkEl) {
        if (liveHref) {
          linkEl.href = liveHref;
          linkEl.classList.remove('hidden');
        } else {
          linkEl.removeAttribute('href');
          linkEl.classList.add('hidden');
        }
      }

      applyZoomState(false);
      lightbox.classList.remove('hidden');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
      closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.classList.contains('hidden')) return;
      lightbox.classList.add('hidden');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      applyZoomState(false);
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => applyZoomState(!isZoomed));
    }

    imgEl.addEventListener('click', (e) => {
      e.stopPropagation();
      applyZoomState(!isZoomed);
    });

    stage.addEventListener('click', (e) => {
      if (e.target === stage || e.target === imgWrap) {
        closeLightbox();
      }
    });

    closeBtn.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      }
    });
  }

  // Bootstrap all interactive modules
  function init() {
    applyRedGrowthConfig();
    switchCompareTab('agency');
    initTableDragAndSwipe();
    initAccountTypeSelector();
    initMobileMenu();
    initProofTabsAndSimulator();
    initCaseBreakdownTabs();
    initDeliverableTabs();
    initRoadmapTabs();
    initPipelineCalculator();
    initAuditForm();
    initNativeAnchorScroll();
    initFaqFilters();
    initBackToTop();
    initMobileCarousels();
    initScreenshotLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
