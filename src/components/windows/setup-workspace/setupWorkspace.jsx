import React, { useEffect, useRef, useState } from 'react';
import { useClickOutside } from 'react-haiku';
import InputField from './input';
import Dropdown from './dropdown';

export default function SetupWorkspace({ advancedVisuals, settings, setSettings }) {
  const clickOutsideRef = useRef(null);
  const [isOpen, setIsOpen] = useState(
    window.location.hash == "#new-workspace"
  );
  const [error, setError] = useState('');

  const [workspaceData, setWorkspaceData] = useState({
    "workspace_name": '',
    "preferences": {
      "background": "magic_rings",
      "username": '',
      "advancedVisuals": true,
      "screenSaverMode": false,
    },
    "widgets": {
      "time_and_date": true,
      "greeting": true,
      "recently_visited": true
    },
    "pinnedSites": []
  });

  function closeModal() {
    if(isOpen) {
      setIsOpen(false);
      window.location.hash = ""
    }
  }

  useClickOutside(clickOutsideRef, closeModal);

  useEffect(() => {
    const handleHashChange = () => {
      setIsOpen(window.location.hash == "#new-workspace");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const dropdownProp_advancedVisuals = [
    { value: "on", label: "On", tag: "" },
    { value: "off", label: "Off", tag: "" },
  ]

  const dropdownProp_backgrounds = [
    { value: "magic_rings", label: "Magic Rings", tag: "" },
    { value: "silk", label: "Silk", tag: "" },
    { value: "web_threads", label: "Web Threads", tag: "" },
    { value: "line_spiral", label: "Line Spiral", tag: "" },
    { value: "void", label: "Void", tag: "" },
  ]

  function updatePreference(name, value) {
    setWorkspaceData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [name]: value }
    }));
    setError('');
  }

  async function saveWorkspace(event) {
    event.preventDefault();
    const workspaceName = workspaceData.workspace_name.trim();
    const username = workspaceData.preferences.username.trim();
    if (!workspaceName || !username) {
      setError('Workspace name and username are required.');
      return;
    }

    const storage = globalThis.chrome?.storage?.local;
    if (!storage) {
      setError('Unable to save: extension storage is unavailable.');
      return;
    }

    const workspace = {
      ...workspaceData,
      workspace_name: workspaceName,
      preferences: { ...workspaceData.preferences, username }
    };
    const updatedSettings = {
      ...settings,
      workspaces: [...(settings.workspaces ?? []), workspace]
    };

    try {
      await storage.set({ settings: updatedSettings });
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? `Unable to save workspace: ${saveError.message}`
          : 'Unable to save workspace. Please try again.'
      );
      return;
    }

    setSettings(updatedSettings);
    setError('');
    closeModal();
  }

  return (
    <div className={`w-dvw h-dvh fixed top-0 left-0 bg-black/40 transition-window flex items-center backdrop-blur-window justify-center ${isOpen ? 'z-60 opacity-100' : '-z-1 pointer-events-none! opacity-0'}`}>
      <div
        className={`w-[calc(100%-80px)] max-w-140 h-max flex flex-col gap-6 p-has-heading transition-window bg-primary/60 rounded-outer smooth-radius outline-1 outline-border -outline-offset-2 shadow-default ${isOpen ? 'scale-100 opacity-100' : advancedVisuals ? 'scale-70 opacity-0 blur-default' : 'scale-75 opacity-0'}`}
        ref={clickOutsideRef}
      >
        <h1>Create Workspace</h1>
        <form className='flex flex-col gap-4 h-max' onSubmit={saveWorkspace}>
          <InputField
            label="Workspace Name"
            placeholder="Workspace Name"
            onchange={(value) => {
              setWorkspaceData((prev) => ({ ...prev, workspace_name: value }));
              setError('');
            }}
          />
          <InputField
            label="Username"
            placeholder="Username"
            onchange={(value) => updatePreference('username', value)}
          />
          <Dropdown
            label="Background"
            options={dropdownProp_backgrounds}
            defaultValue="magic_rings"
            onchange={(value) => updatePreference('background', value)}
          />
          <Dropdown
            label="Advanced Visuals"
            options={dropdownProp_advancedVisuals}
            defaultValue="on"
            onchange={(value) => updatePreference('advancedVisuals', value !== 'off')}
          />

          {error && <p className="text-sm text-danger" role="alert">{error}</p>}

          <div className='w-full h-max flex gap-4 mt-3 justify-end'>
            <button
              type="button"
              onClick={closeModal}
              className='cursor-pointer w-max h-max p-1 px-3 bg-transparent rounded-inner smooth-radius text-base text-text-secondary'
            >
              Cancel
            </button>
            <button
              className='cursor-pointer w-max h-max p-1 px-3 bg-accent rounded-inner smooth-radius text-base text-text-primary'
              type='submit'
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}