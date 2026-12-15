import React from 'react';

export default function PinnedButton({ name, url, advancedVisuals }) {
  const faviconURL = `https://www.google.com/s2/favicons?domain=${url}&sz=32`

  function redirect() {
    window.location.href = url;
  }
  return (
    <button 
      className={`${advancedVisuals ? 'bg-primary/40' : 'bg-primary/60'} smooth-radius pointer-events-auto w-max h-max max-h-11 transition-all duration-750 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 cursor-pointer flex gap-3 p-3 text-base text-text-primary items-center rounded-inner`}
      onClick={() => redirect()}
    >
      <img 
        src={`${faviconURL}`} 
        // onError={(e) => { e.currentTarget.src = globe_icon }} 
        className="w-5 h-5 rounded-sm"
      />
      {name}
    </button>
  );
}