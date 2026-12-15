import React from 'react';

export default function QueryBox({ title, type, url, advancedVisuals }) {
  const faviconURL = type == "QUERY"
    ? `https://www.google.com/s2/favicons?domain=google.com&sz=32`
    : `https://www.google.com/s2/favicons?domain=${url}&sz=32`

  function redirect() {
    window.location.href = url;
  }
  return (
    <button 
      className={`${advancedVisuals ? 'bg-primary/32' : 'bg-primary/60'} smooth-radius cursor-pointer transition-default hover:scale-103 active:scale-98 w-full h-max p-3 pl-3.75 rounded-inner flex flex-row gap-3 items-center`}
      onClick={() => redirect()}
    >
      <img 
        src={`${faviconURL}`} 
        // onError={(e) => { e.currentTarget.src = globe_icon }} 
        className="w-8 h-8 rounded-lg"
      />
      <div className='flex flex-col gap-0 text-start text-base'>
        <span className='text-base text-text-primary'>{title ? title : url}</span>
        <span className='text-sm text-text-secondary'>{type == "QUERY" ? "Search with Google" : `Open ${url}`}</span>
      </div>
    </button>
  );
}