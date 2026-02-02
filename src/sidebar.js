// Attach this file to your app entry (import './sidebar') or include via script tag.

document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.sidebar-item[data-color]'));
  const root = document.documentElement;

  if (!items.length) return;

  function applyColor(color, el) {
    root.style.setProperty('--selected-color', color);
    items.forEach(i => i.classList.toggle('selected', i === el));
  }

  items.forEach(it => {
    it.addEventListener('click', () => {
      const color = it.getAttribute('data-color') || getComputedStyle(it).backgroundColor || '#0a0a0a';
      applyColor(color, it);
    });
  });

  // initialize from an already-selected item or the first item
  const initial = document.querySelector('.sidebar-item.selected') || items[0];
  applyColor(initial.getAttribute('data-color'), initial);
});