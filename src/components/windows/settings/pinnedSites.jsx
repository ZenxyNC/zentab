import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import InputField from '../setup-workspace/input';

export default function PinnedSites({
  name,
  url,
  onUpdate,
  onRemove,
  advancedVisuals,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [editedUrl, setEditedUrl] = useState(url);
  const [error, setError] = useState('');
  const faviconURL = `https://www.google.com/s2/favicons?domain=${url}&sz=32`

  function openDialog() {
    setEditedName(name);
    setEditedUrl(url);
    setError('');
    setIsOpen(true);
  }

  function saveChanges() {
    const nextName = editedName.trim();
    const nextUrl = editedUrl.trim();
    if (!nextName || !nextUrl) {
      setError('Name and URL are required.');
      return;
    }

    onUpdate?.({ name: nextName, url: nextUrl });
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className='cursor-pointer flex flex-col text-left p-3 pb-3 gap-2 bg-secondary/60 rounded-inner smooth-radius transition-default outline-1 -outline-offset-2 outline-border hover:shadow-lg hover:-translate-y-0.5'
      >
        <div className='w-full flex gap-2 items-center'>
          <img
            src={faviconURL}
            alt=""
            className='w-6 h-6 rounded-sm'
          />
          <span className='text-base text-semibold truncate'>{name}</span>
        </div>
        <span className='w-full truncate text-sm text-text-secondary h-max!'>{url}</span>
      </button>

      {createPortal(
        <div
          onMouseDown={event => {
            event.stopPropagation();
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
          className={`fixed inset-0 z-70 flex items-center justify-center bg-black/40 backdrop-blur-default transition-window ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        >
          <div
            aria-hidden={!isOpen}
            inert={!isOpen}
            onKeyDown={event => {
              if (event.key === 'Enter') event.preventDefault();
            }}
            className={`w-[calc(100%-80px)] max-w-120 flex flex-col gap-6 p-has-heading bg-primary/80 rounded-outer smooth-radius outline-1 outline-border -outline-offset-2 shadow-default transition-window ${isOpen ? 'scale-100 opacity-100' : advancedVisuals ? 'scale-70 opacity-0 blur-default' : 'scale-75 opacity-0'}`}
          >
            <h2>Edit Pinned Site</h2>
            <div className="flex flex-col gap-4">
              <InputField
                label="Name"
                placeholder="Site name"
                value={editedName}
                advancedVisuals={advancedVisuals}
                onchange={setEditedName}
              />
              <InputField
                label="URL"
                placeholder="https://example.com"
                value={editedUrl}
                advancedVisuals={advancedVisuals}
                onchange={setEditedUrl}
              />
            </div>
            {error && <p className="text-sm text-danger" role="alert">{error}</p>}
            <div className="flex justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  onRemove?.();
                  setIsOpen(false);
                }}
                className="cursor-pointer text-base smooth-radius rounded-inner px-3 py-1 text-danger"
              >
                Remove
              </button>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer text-base smooth-radius rounded-inner px-3 py-1 text-text-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveChanges}
                  className="cursor-pointer text-base smooth-radius rounded-inner bg-accent px-3 py-1 text-text-primary"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}