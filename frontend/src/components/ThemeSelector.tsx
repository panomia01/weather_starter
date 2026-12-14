import { useEffect, useState } from 'react';

const themes = [
  { id: 'apple', name: 'apple' },
  { id: 'cloudglass', name: 'Cloudglass' },
  { id: 'tropical-modern', name: 'Tropical Modern' },
  { id: 'meteorology-lab', name: 'Meteorology Lab' },
  { id: 'midnight-observatory', name: 'Midnight Observatory' },
] as const;
type Theme = (typeof themes)[number]['id'];
const storageKey = 'weather-starter.theme';

function savedTheme(): Theme {
  try {
    const saved = localStorage.getItem(storageKey);
    return themes.find((theme) => theme.id === saved)?.id ?? 'apple';
  } catch {
    return 'apple';
  }
}

export function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>(savedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  }, [theme]);

  return (
    <div className="theme-toolbar flex shrink-0 justify-end px-6 pt-4 lg:px-8">
      <label className="flex items-center gap-2 text-xs text-white/70">
        <span>Theme</span>
        <select
          value={theme}
          onChange={(event) => {
            const selected = themes.find((item) => item.id === event.target.value);
            if (selected) setTheme(selected.id);
          }}
          className="rounded-lg border border-white/20 bg-white/[0.08] px-3 py-2 text-sm text-white backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          {themes.map((item) => (
            <option key={item.id} value={item.id} className="bg-slate-700 text-white">
              {item.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
