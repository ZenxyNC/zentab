import { useEffect, useState } from 'react'
import './App.css'
import getBackground from './components/backgrounds/getBackground'
import TimeGreet from './components/widgets/actionBox-components/time-greet'
import ActionBox from './components/widgets/actionbox'
import { IoCog } from 'react-icons/io5'
import SetupWorkspace from './components/windows/setup-workspace/setupWorkspace'
import SettingsPage from './components/windows/settings/settings-page'

export default function App() {
  const [isIdle, setIsIdle] = useState(false);
  const [settings, setSettings] = useState({
    "preferences": {
      "background": "magic_rings",
      "username": "Lucas",
      "advancedVisuals":  true,
      "screenSaverMode": false,
    },
    "widgets": {
      "time_and_date": true,
      "greeting": true,
      "recently_visited": true
    },
    "current_workspace": null,
    "pinnedSites": [
      {
        "name": "YouTube",
        "url": "https://www.youtube.com"
      },
      {
        "name": "BitChord",
        "url": "https://bitchord-8bw.pages.dev/"
      },
      {
        "name": "Gmail",
        "url": "https://mail.google.com/"
      },
      {
        "name": "GitHub",
        "url": "https://github.com/"
      },
      {
        "name": "Supabase",
        "url": "https://supabase.com/"
      },
      {
        "name": "Pinterest",
        "url": "https://id.pinterest.com/"
      },
    ],
    "workspaces": [
      {
        "workspace_name": "study",
        "preferences": {
          "background": "silk",
          "username": "Zenxy",
          "advancedVisuals": false,
          "screenSaverMode": false,
        },
        "widgets": {
          "time_and_date": true,
          "greeting": true,
          "recently_visited": true
        },
        "pinnedSites": []
      },
      {
        "workspace_name": "coding",
        "preferences": {
          "background": "web_threads",
          "username": "Zenxy",
          "advancedVisuals": true,
          "screenSaverMode": false,
        },
        "widgets": {
          "time_and_date": true,
          "greeting": true,
          "recently_visited": true
        },
        "pinnedSites": [
          {
            "name": "Vite Localhost",
            "url": "http://localhost:5173"
          },
          {
            "name": "Dribbble",
            "url": "https://dribbble.com/"
          },
          {
            "name": "Tailwind CSS",
            "url": "https://tailwindcss.com/"
          },
          {
            "name": "Supabase",
            "url": "https://supabase.com/"
          },
          {
            "name": "Claude",
            "url": "https://claude.ai/"
          }
        ]
      }
    ],
    
  });

  useEffect(() => {
    let isMounted = true;

    async function loadSettings() {
      const storage = globalThis.chrome?.storage?.local;
      if (!storage) {
        console.error('Chrome extension storage is unavailable.');
        return;
      }

      try {
        const { settings: savedSettings } = await storage.get('settings');
        if (
          isMounted &&
          savedSettings &&
          typeof savedSettings === 'object' &&
          !Array.isArray(savedSettings)
        ) {
          setSettings(savedSettings);
        }
      } catch (error) {
        console.error('Failed to load settings from extension storage:', error);
      }
    }

    loadSettings();
    return () => {
      isMounted = false;
    };
  }, []);

  function findWorkspace(workspaceName) {
    const workspace = settings.workspaces.find(
      (ws) => ws.workspace_name.toLowerCase() == workspaceName.toLowerCase()
    );

    if(workspace) return workspace;

    // Fallback if workspace not found
    setSettings((prev) => ({
      ...prev,
      current_workspace: null,
    }));

    return null;
  }

  function getPreferredBackground() {
    if(settings.current_workspace) {
      // Find workspace in workspaces
      const workspace = findWorkspace(settings.current_workspace);

      // Return if workspace found.
      if (workspace) return getBackground(workspace.preferences.background);

      return getBackground(settings.preferences.background);
    } else {
      return getBackground(settings.preferences.background);
    }
  }

  function getSettings(category, name) {
    if(settings.current_workspace) {
      // Find workspace in workspaces
      const workspace = findWorkspace(settings.current_workspace);

      if(workspace) return category ? workspace[category][name] : workspace[name];
      return null;
    } else {
      return category ? settings[category][name] : settings[name];
    }
  }

  const screenSaverMode = getSettings('preferences', 'screenSaverMode');

  useEffect(() => {
    let idleTimeout;

    if (
      typeof screenSaverMode !== 'number' ||
      !Number.isFinite(screenSaverMode) ||
      screenSaverMode <= 0
    ) {
      setIsIdle(false);
      return;
    }

    function resetIdleTimeout() {
      window.clearTimeout(idleTimeout);
      setIsIdle(false);
      idleTimeout = window.setTimeout(
        () => setIsIdle(true),
        screenSaverMode * 1000
      );
    }

    resetIdleTimeout();
    window.addEventListener('pointermove', resetIdleTimeout, { passive: true });
    window.addEventListener('click', resetIdleTimeout);
    window.addEventListener('keydown', resetIdleTimeout);

    return () => {
      window.clearTimeout(idleTimeout);
      window.removeEventListener('pointermove', resetIdleTimeout);
      window.removeEventListener('click', resetIdleTimeout);
      window.removeEventListener('keydown', resetIdleTimeout);
    };
  }, [screenSaverMode]);

  return (
    <main className='w-dvw h-dvh overflow-hidden rounded relative'>
      {/* background */}
      <div className='w-dvw min-w-300 h-dvh fixed top-0 left-0 -z-100'>
        {getPreferredBackground()}
      </div>


      <div className={`transition-default absolute w-full h-full p-8 pt-6 ${(isIdle && getSettings("preferences", "screenSaverMode")) ? getSettings("preferences", "advancedVisuals") ? 'blur-default opacity-0 scale-95' : 'opacity-0 scale-95' : 'opacity-100 blur-none scale-100'}`}>
        {/* Time, date, and greeting */}
        {(getSettings("widgets", "time_and_date") || getSettings("widgets", "greeting")) &&
          <TimeGreet
            showTime={getSettings("widgets", "time_and_date")}
            showGreeting={getSettings("widgets", "greeting")}
            username={getSettings("preferences", "username")}
          />
        }

        {/* Settings */}
        <button
          type="button"
          onClick={() => { window.location.hash = '#settings'; }}
          className={`absolute right-8 flex gap-2 items-center text-base text-text-primary w-max h-max p-2 pr-4 rounded-full outline-1 outline-border -outline-offset-2 shadow-default cursor-pointer hover:scale-105 active:scale-95 transition-default ${getSettings("preferences", "advancedVisuals") ? 'bg-secondary/40 backdrop-blur-md' : 'bg-secondary backdrop-blur-none'}`}
        >
          <IoCog size={24} /> {settings.current_workspace ? "Workspace Settings" : "Settings"}
        </button>

        {/* Action Box */}
        <ActionBox 
          advancedVisuals={getSettings("preferences", "advancedVisuals")}
          pinnedSites={getSettings(null, "pinnedSites")}
          settings={settings}
          setSettings={setSettings}
        />

        {/* Modals */}
        {/* <ManageWorkspace advancedVisuals={getSettings("preferences", "advancedVisuals")}/> */}
        <SetupWorkspace 
          advancedVisuals={getSettings("preferences", "advancedVisuals")}
          settings={settings}
          setSettings={setSettings}
        />
        <SettingsPage
          advancedVisuals={getSettings("preferences", "advancedVisuals")}
          settings={settings}
          setSettings={setSettings}
        />
      </div>
    </main>
  )
}