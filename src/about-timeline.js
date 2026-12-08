const timeline = document.querySelector('.about-timeline');
const yearNav = timeline.querySelector('.about-year-nav');
const milestones = Array.from(yearNav.querySelectorAll('a'), tab => ({
  tab,
  panel: document.getElementById(tab.hash.slice(1)),
}));
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const previewDelay = 220;
let committed;
let displayed;
let previewTimer;

yearNav.setAttribute('role', 'tablist');

for (const { tab, panel } of milestones) {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
}

function showMilestone(milestone) {
  displayed = milestone;
  for (const { tab, panel } of milestones) {
    const selected = tab === milestone.tab;
    tab.setAttribute('aria-selected', String(selected));
    tab.toggleAttribute('data-committed', tab === committed.tab);
    tab.tabIndex = selected ? 0 : -1;
    panel.inert = !selected;
    panel.toggleAttribute('data-current', selected);
  }
}

function selectFromUrl() {
  clearTimeout(previewTimer);
  committed = milestones.find(({ tab }) => tab.hash === location.hash) ?? milestones[0];
  showMilestone(committed);
}

function activateMilestone(milestone) {
  clearTimeout(previewTimer);
  committed = milestone;
  showMilestone(committed);
  if (location.hash !== milestone.tab.hash) {
    history.pushState(history.state, '', milestone.tab.hash);
  }
}

function restoreCommitted(focused = document.activeElement) {
  clearTimeout(previewTimer);
  if (displayed !== committed && !displayed.panel.contains(focused)) {
    showMilestone(committed);
  }
}

for (const [index, milestone] of milestones.entries()) {
  milestone.tab.addEventListener('pointerenter', event => {
    if (!canHover.matches || event.pointerType !== 'mouse' || milestone === displayed) return;
    previewTimer = setTimeout(() => {
      const focused = document.activeElement;
      const hasFocusedContent = focused !== displayed.panel && displayed.panel.contains(focused);
      if (!hasFocusedContent) showMilestone(milestone);
    }, previewDelay);
  });
  milestone.tab.addEventListener('pointerleave', () => clearTimeout(previewTimer));
  milestone.tab.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    activateMilestone(milestone);
  });
  milestone.tab.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = milestones.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      case ' ': next = index; break;
      default: return;
    }
    event.preventDefault();
    activateMilestone(milestones[next]);
    milestones[next].tab.focus();
  });
}

timeline.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') restoreCommitted();
});
timeline.addEventListener('focusout', event => {
  if (!timeline.contains(event.relatedTarget) && !timeline.matches(':hover')) restoreCommitted(event.relatedTarget);
});
canHover.addEventListener('change', () => {
  if (!canHover.matches) restoreCommitted();
});

selectFromUrl();
timeline.setAttribute('data-timeline-ready', '');
window.addEventListener('hashchange', selectFromUrl);
