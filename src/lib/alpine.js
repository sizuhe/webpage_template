// All interactivity on the site, written as small Alpine.js components.
// Loaded once from layouts/BaseLayout.astro.
import Alpine from 'alpinejs';

// Light/dark switch. Bulma reads `data-theme` on <html>; without it, Bulma follows the OS.
// The saved choice is applied before paint by the inline script in BaseLayout.astro.
Alpine.data('themeToggle', () => ({
  toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    const next = isDark ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage blocked: still works for this visit */
    }
  },
}));

// Copy-to-clipboard button.
// Usage: <button x-data="copy" data-text="hello" x-on:click="copy()"><span x-text="label">Copy</span></button>
Alpine.data('copy', () => ({
  label: 'Copy',
  async copy() {
    try {
      await navigator.clipboard.writeText(this.$el.dataset.text ?? '');
      this.label = 'Copied';
    } catch {
      this.label = 'Copy failed';
    }
    setTimeout(() => {
      this.label = 'Copy';
    }, 2000);
  },
}));

Alpine.start();
