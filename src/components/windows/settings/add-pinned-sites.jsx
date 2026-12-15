import React, { useState } from 'react';
import { IoAdd } from 'react-icons/io5';
import { createPortal } from 'react-dom';
import InputField from '../setup-workspace/input';

export default function AddPinnedSites({ onAdd, advancedVisuals }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  function openDialog() {
    setName('');
    setUrl('');
    setError('');
    setIsOpen(true);
  }

  function addSite() {
    const siteName = name.trim();
    const siteUrl = url.trim();
    if (!siteName || !siteUrl) {
      setError('Name and URL are required.');
      return;
    }

    onAdd({ name: siteName, url: siteUrl });
    setIsOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Add pinned site"
        className="flex min-h-20 cursor-pointer items-center justify-center rounded-inner smooth-radius border border-dashed border-border text-text-secondary transition-default hover:text-text-primary"
      >
        <IoAdd size={28} aria-hidden="true" />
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
            <h2>Add Pinned Site</h2>
            <div className="flex flex-col gap-4">
              <InputField
                label="Name"
                placeholder="Site name"
                value={name}
                advancedVisuals={advancedVisuals}
                onchange={setName}
              />
              <InputField
                label="URL"
                placeholder="https://example.com"
                value={url}
                advancedVisuals={advancedVisuals}
                onchange={setUrl}
              />
            </div>
            {error && <p className="text-sm text-danger" role="alert">{error}</p>}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-inner text-base smooth-radius px-3 py-1 text-text-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={addSite}
                className="cursor-pointer rounded-inner text-base smooth-radius bg-accent px-3 py-1 text-text-primary"
              >
                Add
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}