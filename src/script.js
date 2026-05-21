/* ============================================================
   LEASEHUB OPERATIONS DASHBOARD — INTERACTIONS
   Handles: icon init, toggles, dropdowns, funnel tooltips,
            watchlist search, nav link states
============================================================ */

// ─── Initialize Lucide Icons ────────────────────────────────
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {

  // ─── RE-INIT icons after DOM ready (safety) ─────────────────
  lucide.createIcons();

  // ─── Toggle Groups (Snapshot WoW/MoM/YoY) ─────────────────
  document.querySelectorAll('.toggle-grp').forEach(grp => {
    grp.querySelectorAll('.tgl').forEach(btn => {
      btn.addEventListener('click', () => {
        grp.querySelectorAll('.tgl').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // ─── Funnel Node Hover Tooltips ─────────────────────────────
  const fnTip = document.getElementById('fn-tooltip');
  const funnelBody = document.querySelector('.funnel-body');

  if (fnTip && funnelBody) {
    document.querySelectorAll('.fn-node[data-tip]').forEach(node => {
      node.addEventListener('mouseenter', e => {
        const text = node.getAttribute('data-tip');
        fnTip.innerText = text;
        fnTip.classList.remove('hidden');

        // Position: above the node relative to funnel-body
        const nodeRect = node.getBoundingClientRect();
        const bodyRect = funnelBody.getBoundingClientRect();

        const tipTop = nodeRect.top - bodyRect.top - fnTip.offsetHeight - 8;
        const tipLeft = nodeRect.left - bodyRect.left + nodeRect.width / 2 - fnTip.offsetWidth / 2;

        fnTip.style.top = `${Math.max(4, tipTop)}px`;
        fnTip.style.left = `${Math.max(4, tipLeft)}px`;
      });

      node.addEventListener('mouseleave', () => {
        fnTip.classList.add('hidden');
      });
    });
  }

  // ─── Dropdown Menus ─────────────────────────────────────────
  // Funnel dropdown
  registerDropdown('funnel-dd-btn', 'funnel-dd-menu');

  // Close all dropdowns on outside click
  document.addEventListener('click', e => {
    document.querySelectorAll('.dd-menu.open').forEach(m => m.classList.remove('open'));
    document.querySelectorAll('.tb-portfolio-menu.open').forEach(m => m.classList.remove('open'));
  });

  function registerDropdown(btnId, menuId) {
    const btn  = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (!btn || !menu) return;

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = menu.classList.contains('open');
      document.querySelectorAll('.dd-menu.open').forEach(m => m.classList.remove('open'));
      if (!isOpen) menu.classList.add('open');
    });

    menu.querySelectorAll('.dd-opt').forEach(opt => {
      opt.addEventListener('click', e => {
        e.stopPropagation();
        menu.querySelectorAll('.dd-opt').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        // Update button label (preserve icon)
        const icon = btn.querySelector('i');
        const label = opt.textContent.trim();
        btn.childNodes.forEach(n => { if (n.nodeType === 3) n.textContent = label + ' '; });
        menu.classList.remove('open');
      });
    });
  }

  // ─── Portfolio Dropdown ──────────────────────────────────────
  const portfolioBtn  = document.getElementById('portfolio-btn');
  const portfolioMenu = document.getElementById('portfolio-menu');

  if (portfolioBtn && portfolioMenu) {
    portfolioBtn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = portfolioMenu.classList.contains('open');
      portfolioMenu.classList.toggle('open', !isOpen);
    });

    portfolioMenu.querySelectorAll('.pm-item').forEach(item => {
      item.addEventListener('click', e => {
        e.stopPropagation();
        portfolioMenu.querySelectorAll('.pm-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        // Update button text
        const span = portfolioBtn.querySelector('span');
        if (span) span.textContent = item.textContent;
        portfolioMenu.classList.remove('open');
      });
    });
  }

  // ─── Watchlist Live Search ───────────────────────────────────
  const searchInput = document.getElementById('watchlist-search');
  const tableRows   = document.querySelectorAll('#watchlist-table tbody tr');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      tableRows.forEach(row => {
        const name = row.querySelector('.td-name')?.textContent.toLowerCase() || '';
        const sub  = row.querySelector('.td-sub')?.textContent.toLowerCase()  || '';
        row.style.display = (!q || name.includes(q) || sub.includes(q)) ? '' : 'none';
      });
    });
  }

  // ─── Sidenav link states ─────────────────────────────────────
  document.querySelectorAll('.sn-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.sn-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // ─── Global search keyboard shortcut (⌘K) ────────────────────
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('global-search-input')?.focus();
    }
  });

});


  // --- Sidebar Toggle ---
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }



  // --- Tab Switching ---
  const tabs = document.querySelectorAll('.sn-tab');
  const panes = document.querySelectorAll('.tab-pane');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.getAttribute('data-tab')).classList.add('active');
    });
  });

