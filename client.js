// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Client half: one action row at the sidebar foot, above Settings, that opens
 * the DSH admin console of the site currently open, in the same tab.
 */
window.__ModuleLoader__.load({
  id: 'dsh-admin-link',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'adminLink';
    const DICTS = {
      zh: { label: '管理后台', tooltip: '打开当前站点的 DSH 管理后台' },
      en: { label: 'Admin console', tooltip: 'Open the DSH admin console of this site' },
      ja: { label: '管理コンソール', tooltip: 'このサイトの DSH 管理コンソールを開く' },
      es: { label: 'Consola de administración', tooltip: 'Abrir la consola de administración de DSH de este sitio' },
      fr: { label: 'Console d’administration', tooltip: 'Ouvrir la console d’administration DSH de ce site' },
      de: { label: 'Admin-Konsole', tooltip: 'Die DSH-Admin-Konsole dieser Seite öffnen' },
      ru: { label: 'Панель администратора', tooltip: 'Открыть панель администратора DSH этого сайта' },
      pt: { label: 'Console de administração', tooltip: 'Abrir o console de administração do DSH deste site' },
    };
    // Component-local styles: rendered as an element so unmounting removes them.
    const STYLE = `
.dsh-admin-link-row { flex: none; display: flex; width: 100%; }
.dsh-admin-link {
  flex: 1; min-width: 0; display: flex; align-items: center;
  gap: var(--dsh-sidebar-label-gap, 8px);
  height: 42px; margin: 0;
  padding: 0 calc(var(--dsh-sidebar-row-padding, 10px) - var(--dsh-sidebar-paint-inset, 0px));
  box-sizing: border-box; border: none; border-radius: var(--dsw-radius-md, 8px);
  background: transparent; cursor: pointer; overflow: hidden;
  color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 14px; line-height: 22px;
}
.dsh-admin-link-rail { flex: none; width: 36px; height: 36px; justify-content: center; gap: 0; padding: 0; }
.dsh-admin-link-label { overflow: hidden; white-space: nowrap; }
@media (hover: hover) {
  .dsh-admin-link:hover { background-color: var(--dsw-alias-interactive-bg-hover); }
}
`;
    /** The admin console lives at /admin of the origin currently open. */
    function adminConsoleUrl() {
      return new URL('/admin', window.location.origin).href;
    }
    function AdminLink({ wide, t }) {
      const openAdminConsole = () => { window.location.assign(adminConsoleUrl()); };
      const glyph = h('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      },
        h('rect', { x: 2.25, y: 2.25, width: 11.5, height: 11.5, rx: 2.75 }),
        h('path', { d: 'M6.2 9.8 9.9 6.1M7.3 6.1h2.6v2.6' }));
      return h('div', { className: 'dsh-admin-link-row' },
        h('style', null, STYLE),
        h('button', {
          type: 'button',
          className: wide ? 'dsh-admin-link' : 'dsh-admin-link dsh-admin-link-rail',
          onClick: openAdminConsole,
          title: t('tooltip'),
          'aria-label': t('tooltip'),
        }, glyph, wide ? h('span', { className: 'dsh-admin-link-label' }, t('label')) : null));
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTS), 'dsh-admin-link: dictionaries');
        ctx.effect(() => ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'admin-link', order: 10, locale: NS,
        }, AdminLink)), 'dsh-admin-link: sidebar footer action');
      },
    };
  },
});
