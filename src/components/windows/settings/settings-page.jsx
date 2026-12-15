import React, { useEffect, useRef, useState } from 'react';
import { useClickOutside } from 'react-haiku';
import InputField from '../setup-workspace/input';
import Dropdown from '../setup-workspace/dropdown';
import PinnedSites from './pinnedSites';
import AddPinnedSites from './add-pinned-sites';

const TOGGLE_OPTIONS = [
  { value: 'on', label: 'On', tag: '' },
  { value: 'off', label: 'Off', tag: '' },
];

const SCREENSAVER_OPTIONS = [
  { value: false, label: 'Off', tag: '' },
  { value: 30, label: '30s', tag: '' },
  { value: 60, label: '60s', tag: '' },
  { value: 90, label: '90s', tag: '' },
  { value: 120, label: '120s', tag: '' },
  { value: 180, label: '180s', tag: '' },
]

const BACKGROUND_OPTIONS = [
  { value: "magic_rings", label: "Magic Rings", tag: "" },
  { value: "silk", label: "Silk", tag: "" },
  { value: "web_threads", label: "Web Threads", tag: "" },
  { value: "line_spiral", label: "Line Spiral", tag: "" },
  { value: "void", label: "Void", tag: "" },
];

function createDraft(scope) {
  return {
    preferences: {
      username: scope.preferences?.username ?? '',
      background: scope.preferences?.background ?? 'magic_rings',
      advancedVisuals: scope.preferences?.advancedVisuals ?? true,
      screenSaverMode: scope.preferences?.screenSaverMode ?? false,
    },
    widgets: {
      time_and_date: scope.widgets?.time_and_date ?? true,
      greeting: scope.widgets?.greeting ?? true,
      recently_visited: scope.widgets?.recently_visited ?? true,
    },
    pinnedSites: Array.isArray(scope.pinnedSites) ? scope.pinnedSites : [],
  };
}

export default function SettingsPage({ advancedVisuals, settings, setSettings }) {
  const clickOutsideRef = useRef(null);
  const [isOpen, setIsOpen] = useState(window.location.hash === '#settings');
  const [error, setError] = useState('');
  const [draft, setDraft] = useState(() => createDraft(settings));
  const activeWorkspace = settings.current_workspace
    ? settings.workspaces?.find(
        workspace =>
          workspace.workspace_name.toLowerCase() ===
          settings.current_workspace.toLowerCase()
      )
    : null;
  const settingsScope = activeWorkspace ?? settings;

  function closeModal() {
    if(isOpen) {
      setIsOpen(false);
      window.location.hash = ""
    }
  }

  useClickOutside(clickOutsideRef, closeModal);

  useEffect(() => {
    const handleHashChange = () => {
      const open = window.location.hash === '#settings';
      setIsOpen(open);
      if (open) setError('');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isOpen) setDraft(createDraft(settingsScope));
  }, [isOpen, settingsScope]);

  function updateDraft(category, name, value) {
    setDraft(previous => ({
      ...previous,
      [category]: { ...previous[category], [name]: value },
    }));
  }

  function addPinnedSite(site) {
    setDraft(previous => ({
      ...previous,
      pinnedSites: [...previous.pinnedSites, site],
    }));
  }

  function updatePinnedSite(index, updatedSite) {
    setDraft(previous => ({
      ...previous,
      pinnedSites: previous.pinnedSites.map((site, siteIndex) =>
        siteIndex === index ? { ...site, ...updatedSite } : site
      ),
    }));
  }

  function removePinnedSite(index) {
    setDraft(previous => ({
      ...previous,
      pinnedSites: previous.pinnedSites.filter((_, siteIndex) => siteIndex !== index),
    }));
  }

  async function saveSettings(event) {
    event.preventDefault();
    setError('');

    const updatedSettings = { ...settings };
    if (settings.current_workspace) {
      if (!activeWorkspace) {
        setError('Unable to find the active workspace.');
        return;
      }

      const workspaceIndex = settings.workspaces.findIndex(
        workspace => workspace.workspace_name === activeWorkspace.workspace_name
      );
      const workspaces = [...settings.workspaces];
      workspaces[workspaceIndex] = {
        ...activeWorkspace,
        preferences: { ...activeWorkspace.preferences, ...draft.preferences },
        widgets: { ...activeWorkspace.widgets, ...draft.widgets },
        pinnedSites: draft.pinnedSites,
      };
      updatedSettings.workspaces = workspaces;
    } else {
      updatedSettings.preferences = { ...settings.preferences, ...draft.preferences };
      updatedSettings.widgets = { ...settings.widgets, ...draft.widgets };
      updatedSettings.pinnedSites = draft.pinnedSites;
    }

    const storage = globalThis.chrome?.storage?.local;
    if (!storage) {
      setError('Unable to save: extension storage is unavailable.');
      return;
    }

    try {
      await storage.set({ settings: updatedSettings });
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? `Unable to save settings: ${saveError.message}`
          : 'Unable to save settings. Please try again.'
      );
      return;
    }

    setSettings(updatedSettings);
    closeModal();
  }

  return (
    <div className={`w-dvw h-dvh fixed top-0 left-0 bg-black/40 transition-window flex items-center justify-center ${isOpen ? advancedVisuals ? 'backdrop-blur-window z-60 opacity-100' : 'backdrop-blur-lg z-60 opacity-100' : '-z-1 pointer-events-none! opacity-0'}`}>
      <div
        className={`w-[calc(100%-80px)] max-w-180 h-max flex flex-col gap-6 p-has-heading transition-window bg-primary/60 rounded-outer smooth-radius outline-1 outline-border -outline-offset-2 shadow-default ${isOpen ? 'scale-100 opacity-100' : advancedVisuals ? 'scale-70 opacity-0 blur-default' : 'scale-75 opacity-0'}`}
        ref={clickOutsideRef}
      >
        <h1>{settings.current_workspace ? 'Workspace Settings' : 'Settings'}</h1>
        <form className="flex flex-col gap-8 h-max max-h-125 overflow-y-scroll scrollbar-none" onSubmit={saveSettings}>
          <section className="flex flex-col gap-3">
            <h2>Preferences</h2>
            <InputField
              label="Username"
              placeholder="Username"
              value={draft.preferences.username}
              advancedVisuals={advancedVisuals}
              onchange={value => updateDraft('preferences', 'username', value)}
            />
            <Dropdown
              label="Background"
              options={BACKGROUND_OPTIONS}
              value={draft.preferences.background}
              onchange={value => updateDraft('preferences', 'background', value)}
            />
            <Dropdown
              label="Advanced Visuals"
              options={TOGGLE_OPTIONS}
              description="Adding transparency and blur effects to create an immersive and premium looks."
              value={draft.preferences.advancedVisuals ? 'on' : 'off'}
              onchange={value =>
                updateDraft('preferences', 'advancedVisuals', value === 'on')
              }
            />
            <Dropdown
              label="Screen Saver Mode"
              options={SCREENSAVER_OPTIONS}
              description="Automatically hide all widgets after certain seconds of inactivity."
              value={draft.preferences.screenSaverMode}
              onchange={value =>
                updateDraft('preferences', 'screenSaverMode', value)
              }
            />
          </section>

          <section className="flex flex-col gap-3">
            <h2>Widgets</h2>
            <Dropdown
              label="Time and Date"
              options={TOGGLE_OPTIONS}
              value={draft.widgets.time_and_date ? 'on' : 'off'}
              onchange={value =>
                updateDraft('widgets', 'time_and_date', value === 'on')
              }
            />
            <Dropdown
              label="Greeting"
              options={TOGGLE_OPTIONS}
              value={draft.widgets.greeting ? 'on' : 'off'}
              onchange={value => updateDraft('widgets', 'greeting', value === 'on')}
            />
            <Dropdown
              label="Recently Visited"
              options={TOGGLE_OPTIONS}
              value={draft.widgets.recently_visited ? 'on' : 'off'}
              onchange={value =>
                updateDraft('widgets', 'recently_visited', value === 'on')
              }
            />
          </section>

          <section className="flex flex-col gap-3">
            <h2>Pinned Sites</h2>
            {(draft.pinnedSites && draft.pinnedSites.length > 0) && (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 transition-default'>
                {draft.pinnedSites.map((site, index) => (
                  <PinnedSites
                    key={`${site.url}-${index}`}
                    name={site.name}
                    url={site.url}
                    advancedVisuals={advancedVisuals}
                    onUpdate={updatedSite => updatePinnedSite(index, updatedSite)}
                    onRemove={() => removePinnedSite(index)}
                  />
                ))}
                <AddPinnedSites
                  advancedVisuals={advancedVisuals}
                  onAdd={addPinnedSite}
                />
              </div>
            )}
            {draft.pinnedSites.length === 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <AddPinnedSites
                  advancedVisuals={advancedVisuals}
                  onAdd={addPinnedSite}
                />
              </div>
            )}
          </section>

          {error && <p className="text-sm text-danger" role="alert">{error}</p>}

          <div className="w-full h-max flex gap-4 mt-3 justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="cursor-pointer w-max h-max p-1 px-3 bg-transparent rounded-inner smooth-radius text-base text-text-secondary"
            >
              Cancel
            </button>
            <button
              className="cursor-pointer w-max h-max p-1 px-3 bg-accent rounded-inner smooth-radius text-base text-text-primary"
              type="submit"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
