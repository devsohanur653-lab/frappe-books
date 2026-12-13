import { t } from 'fyo';
import type { DropdownOptions } from 'frappe-ui';
import { fyo } from 'src/initFyo';
import { call } from 'src/web/api';
import { docsPathRef } from './refs';
import { deskTheme, setDeskTheme, type DeskTheme } from './theme';
import { SHOW_APPS_SCREEN, SHOW_UPSTREAM_DOCS } from 'src/branding/brand';

/** Phones have no keyboard shortcuts, so they pass no `openShortcuts`. */
export function getAppMenuItems(openShortcuts?: () => void): DropdownOptions {
  const shortcuts = openShortcuts
    ? [
        {
          label: t`Keyboard shortcuts`,
          icon: 'lucide-command',
          onClick: openShortcuts,
        },
      ]
    : [];

  // The help group's heading names the Books version, for support.
  const version = fyo.store.appVersion;
  return [
    {
      group: version ? t`Frappe Books ${version}` : t`Help`,
      hideLabel: !version,
      options: [
        ...(SHOW_UPSTREAM_DOCS
          ? [
              {
                label: t`Documentation`,
                icon: 'lucide-circle-help',
                onClick: openDocumentation,
              },
            ]
          : []),
        ...shortcuts,
      ],
    },
    {
      group: t`Account`,
      hideLabel: true,
      options: [
        {
          label: t`Theme`,
          icon: 'lucide-sun-moon',
          submenu: getThemeItems(),
        },
        ...(SHOW_APPS_SCREEN
          ? [
              {
                label: t`Apps`,
                icon: 'lucide-layout-grid',
                onClick: () => window.location.assign('/apps'),
              },
            ]
          : []),
        { label: t`Log out`, icon: 'lucide-log-out', onClick: logOut },
      ],
    },
  ];
}

function getThemeItems(): DropdownOptions {
  const themes: [DeskTheme, string][] = [
    ['Light', t`Light`],
    ['Dark', t`Dark`],
    ['Automatic', t`Automatic`],
  ];
  return themes.map(([theme, label]) => ({
    label,
    selected: deskTheme.value === theme,
    onClick: () => setDeskTheme(theme),
  }));
}

export function openDocumentation() {
  if (!SHOW_UPSTREAM_DOCS) return;
  window.open(
    'https://docs.frappe.io/' + (docsPathRef.value || 'books'),
    '_blank',
    'noopener,noreferrer'
  );
}

async function logOut() {
  await call('logout');
  window.location.assign('/login');
}
