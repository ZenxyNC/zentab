import React, { useLayoutEffect, useRef, useState } from 'react';
import Search from './actionBox-components/search';
import SwitchWorkspace from './actionBox-components/switch-workspace';
import { Link } from 'react-router-dom';

export default function ActionBox({ advancedVisuals, pinnedSites, settings, setSettings }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [actionMode, setActionMode] = useState("search");
  const [contentHeight, setContentHeight] = useState();

  const searchRef = useRef(null);
  const workspaceRef = useRef(null);

  useLayoutEffect(() => {
    const activeEl = actionMode === "search" ? searchRef.current : workspaceRef.current;
    if (!activeEl) return;

    const updateHeight = () => {
      setContentHeight(activeEl.offsetHeight);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [actionMode]);

  return (
    <section className={`${advancedVisuals ? 'bg-secondary/40 backdrop-blur-default' : 'bg-secondary backdrop-blur-none'} smooth-radius flex flex-col gap-4 overflow-hidden w-[calc(100%-120px)] ${actionMode == "switch-workspace" ? 'max-w-115' : 'max-w-140'} min-w-100 h-max min-h-20 rounded-outer outline-1 outline-border -outline-offset-2 shadow-default p-has-heading fixed top-1/2 left-1/2 -translate-1/2 transition-default!`}>
      <div
        className="relative w-full transition-default"
        style={{ height: contentHeight !== undefined ? `${contentHeight}px` : 'auto' }}
      >
        <div ref={searchRef} className="w-full">
          <Search
            advancedVisuals={advancedVisuals}
            pinnedSites={pinnedSites}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            disabled={actionMode !== "search"}
          />
        </div>

        <div ref={workspaceRef} className="w-full">
          <SwitchWorkspace
            disabled={actionMode !== "switch-workspace"}
            settings={settings}
            setSettings={setSettings}
            advancedVisuals={advancedVisuals}
          />
        </div>
      </div>

      {/* Workspace */}
      {!searchQuery &&
        <div className={`w-full h-max flex justify-between items-center text-base text-text-secondary z-10 pointer-events-none`}>
          {/* <span>
            {
              actionMode == "switch-workspace"
                ? 'Manage Workspace...'
                : settings.current_workspace ? `Workspace: ${settings.current_workspace.charAt(0).toUpperCase() + settings.current_workspace.slice(1)}` : "No active workspace."
            }
          </span> */}
          <div className='relative w-full h-6 flex'>
            <span className={`origin-left transition-default ${actionMode == "switch-workspace" ? advancedVisuals ? 'scale-70 opacity-0 absolute blur-sm' : 'opacity-0 absolute' : ''}`}>
              {settings.current_workspace ? `Workspace: ${settings.current_workspace.charAt(0).toUpperCase() + settings.current_workspace.slice(1)}` : "No active workspace."}
            </span>
            <button 
              className={`origin-left transition-default hover:text-text-primary ${actionMode != "switch-workspace" ? advancedVisuals ? 'scale-70 opacity-0 absolute blur-sm' : 'opacity-0 absolute' : 'pointer-events-auto cursor-pointer'}`}
              onClick={() => window.location.hash = "#new-workspace"}
            >
              New Workspace...
            </button>
          </div>
          <button 
            className='cursor-pointer hover:text-text-primary pointer-events-auto transition-default'
            onClick={() => {
              actionMode == "switch-workspace"
                ? setActionMode("search")
                : setActionMode("switch-workspace")
            }}
          >
            {
              actionMode == "switch-workspace"
                ? 'Back...'
                : 'Switch...'
            }
          </button>
        </div>
      }
    </section>
  );
}