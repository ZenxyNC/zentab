import React, { useEffect, useRef } from 'react';
import WorkspaceButton from './workspacebutton';

export default function SwitchWorkspace({ disabled, settings, setSettings, advancedVisuals }) {
  const workspaces = settings.workspaces ? settings.workspaces : [];
  const previousWorkspaceRef = useRef(settings.current_workspace);

  useEffect(() => {
    if (previousWorkspaceRef.current === settings.current_workspace) return;
    previousWorkspaceRef.current = settings.current_workspace;

    const storage = globalThis.chrome?.storage?.local;
    if (!storage) {
      console.error('Chrome extension storage is unavailable.');
      return;
    }

    async function saveSettings() {
      try {
        await storage.set({ settings });
      } catch (error) {
        console.error('Failed to save the selected workspace:', error);
      }
    }

    saveSettings();
  }, [settings]);

  return (
    <div 
      className={`flex flex-col gap-4 transition-default ${disabled ? advancedVisuals ? 'scale-60 opacity-0 absolute top-0 left-0 w-full blur-xl' : 'origin-top-left opacity-0 absolute top-0 left-0 w-full' : ''}`}
      inert={disabled}
    >
      <h1>Workspaces</h1>
      {workspaces.length > 0 && workspaces.map((ws) => (
        <WorkspaceButton 
          workspaceName = {ws.workspace_name}
          advancedVisuals = {advancedVisuals}
          isActive={settings.current_workspace ? settings.current_workspace.toLowerCase() == ws.workspace_name.toLowerCase() : false}
          setSettings={setSettings}
        />
      ))}
    </div>
  );
}