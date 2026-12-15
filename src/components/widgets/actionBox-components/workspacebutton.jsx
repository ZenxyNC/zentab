import React from 'react';
import { FaCheck } from "react-icons/fa6";
import { IoTrashOutline } from "react-icons/io5";

export default function WorkspaceButton({ workspaceName, setSettings, isActive, advancedVisuals }) {
  function handleWorkspaceChange() {
    setSettings((prev) => ({
      ...prev,
      current_workspace: isActive ? null : workspaceName.toLowerCase(),
    }));
  }

  function handleWorkspaceDelete() {
    const name = workspaceName.toLowerCase();

    setSettings((prev) => ({
      ...prev,
      current_workspace:
        prev.current_workspace?.toLowerCase() === name
          ? null
          : prev.current_workspace,
      workspaces: (prev.workspaces ?? []).filter(
        (workspace) => workspace.workspace_name.toLowerCase() !== name
      ),
    }));
  }

  return (
    <div
      className={` w-full h-max p-3 pl-4 flex justify-between gap-3 items-center rounded-inner relative smooth-radius text-base overflow-hidden ${
        isActive
          ? advancedVisuals
            ? 'bg-primary/32 text-accent'
            : 'bg-primary/60 text-accent'
          : 'transparent text-text-secondary'
      }`}
    >
      <button 
        className='w-full h-full absolute z-10 top-0 left-0 cursor-pointer!'
        onClick={handleWorkspaceChange}
      />
      <div
        className="smooth-radius pointer-events-auto flex-1 h-max flex justify-between items-center z-0"
      >
        <span>
          {workspaceName.charAt(0).toUpperCase() + workspaceName.slice(1)}
        </span>
        <FaCheck
          size={20}
          color="var(--color-accent)"
          className={`${isActive ? 'scale-100 opacity-100' : advancedVisuals ? 'scale-50 opacity-0 blur-sm' : 'scale-50 opacity-0'} transition-default`}
        />
      </div>

      <button
        type="button"
        aria-label={`Delete ${workspaceName} workspace`}
        className="w-max h-max rounded-md smooth-radius cursor-pointer z-100 hover:scale-112 hover:rotate-12 transition-default hover:shadow-danger"
        onClick={handleWorkspaceDelete}
      >
        <IoTrashOutline size={20} color="var(--color-danger)" />
      </button>
    </div>
  );
}