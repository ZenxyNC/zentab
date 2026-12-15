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
      className={`w-full h-max p-3 pl-4 flex justify-between gap-3 items-center rounded-inner smooth-radius text-base ${
        isActive
          ? advancedVisuals
            ? 'bg-primary/32 text-text-primary'
            : 'bg-primary/60 text-text-primary'
          : 'transparent text-text-secondary'
      }`}
    >
      <button
        className="cursor-pointer smooth-radius pointer-events-auto flex-1 h-max flex justify-between items-center"
        onClick={handleWorkspaceChange}
      >
        <span>
          {workspaceName.charAt(0).toUpperCase() + workspaceName.slice(1)}
        </span>
        <FaCheck
          size={20}
          className={`${isActive ? 'scale-100 opacity-100' : advancedVisuals ? 'scale-50 opacity-0 blur-sm' : 'scale-50 opacity-0'} transition-default`}
        />
      </button>

      <button
        type="button"
        aria-label={`Delete ${workspaceName} workspace`}
        className="w-max h-max rounded-md smooth-radius cursor-pointer"
        onClick={handleWorkspaceDelete}
      >
        <IoTrashOutline size={20} color="var(--color-danger)" />
      </button>
    </div>
  );
}