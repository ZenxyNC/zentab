import React, { useEffect, useRef, useState } from 'react';
import { useDebounce } from 'react-haiku';
import QueryBox from './querybox';
import PinnedButton from './pinned-button';

async function getGoogleQuery(keyword, signal) {
  const params = new URLSearchParams({
    client: 'chrome',
    q: keyword
  });
  const response = await fetch(
    `https://suggestqueries.google.com/complete/search?${params}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Google suggestions request failed: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data) || !Array.isArray(data[1])) {
    throw new Error('Google suggestions returned an unexpected response.');
  }

  return data;
}

export default function Search({ disabled = false, advancedVisuals, pinnedSites, searchQuery, setSearchQuery }) {
  const [suggestions, setSuggestions] = useState(null);
  const [suggestionError, setSuggestionError] = useState('');
  const debounce = useDebounce(searchQuery, 1000);

  const handleInput = (e) => {
    setSearchQuery(e.target.value);
    setSuggestions(null);
    setSuggestionError('');
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();
    if (!query) return;

    window.location.href = `https://google.com/search?q=${encodeURIComponent(query)}`;
  }

  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current?.focus();
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const keyword = debounce.trim();
    if (!keyword) {
      return;
    }

    const controller = new AbortController();
    getGoogleQuery(keyword, controller.signal)
      .then(setSuggestions)
      .catch((error) => {
        if (error.name === 'AbortError') return;
        console.error('Failed to fetch Google search suggestions:', error);
        setSuggestions(null);
        setSuggestionError('Could not load search suggestions.');
      });

    return () => controller.abort();
  }, [debounce]);

  function getTopSuggestion(maxAmount) {
    const suggestionList = Array.isArray(suggestions?.[1]) ? suggestions[1] : [];
    const suggestionType = Array.isArray(suggestions) ? suggestions[4]["google:suggesttype"] : [] // Array.isArray(suggestions?.["google:suggesttype"]) ? suggestions["google:suggesttype"] : [];
    const suggestionTitle = Array.isArray(suggestions?.[2]) ? suggestions[2] : []; // Array.isArray(suggestions?.["google:suggesttype"]) ? suggestions["google:suggesttype"] : [];
    
    const filteredSuggestions = [];

    console.log("Suggestion type: ", suggestionType)

    // Get navigation first (URLs)
    for (let x = 0; x < suggestionType.length; x++) {
      if(filteredSuggestions.length == 5) break;
      if(suggestionType[x] == "NAVIGATION") filteredSuggestions.push({ "suggestion": suggestionTitle[x], "type": suggestionType[x], "url": suggestionList[x]});
    }

    for (let i = 0; i < (maxAmount > suggestionList.length ? suggestionList.length : maxAmount); i++) {
      // Check if suggestionList[i] already added
      const findSuggestion = filteredSuggestions.find((sgt) => sgt.suggestion == suggestionList[i] || sgt.url == suggestionList[i]);
      if(!findSuggestion) {
        filteredSuggestions.push({ 
          "suggestion": suggestionList[i], 
          "type": suggestionType[i], 
          "url": `https://google.com/search?q=${suggestionList[i]}`
        });
      }
    }

    if(filteredSuggestions.length <= 0) return [];

    console.log("Filtered Suggestions: ", filteredSuggestions);
    console.log("Suggestions List: ", suggestionList);
    return filteredSuggestions;
  }

  const topSuggestions = getTopSuggestion(4);

  return (
    <div 
      className={`flex flex-col gap-4 transition-default ${disabled ? advancedVisuals ? 'scale-60 opacity-0 absolute top-0 left-0 w-full blur-xl' : 'origin-top-left opacity-0 absolute top-0 left-0 w-full' : ''}`}
      inert={disabled}
    >
      {/* Hidden Layer: focus to search */}
      <div className='absolute transparent w-full h-full top-0 left-0 z-1' onClick={focusInput}/>
      {/* Search */}
      <div className='relative z-10! flex flex-col gap-4'>
        <form onSubmit={handleSubmit}>
          <input 
            ref={inputRef}
            type="text" 
            className='w-full text-lg font-normal text-text-primary outline-none! shadow-none!' 
            id="searchbar"
            placeholder='Search, calculate, or jump to...'
            value={searchQuery}
            onChange={handleInput}
          />
        </form>
        {suggestionError && <p role="alert" className="text-sm text-text-secondary">{suggestionError}</p>}
        {(topSuggestions && topSuggestions.length > 0) && (
          <ul className="flex flex-col gap-3">
            {topSuggestions.map((sgt, index) => (
              <li key={`${sgt}-${index}`}>
                <QueryBox
                  title={sgt.suggestion}
                  type={sgt.type}
                  url={sgt.url}
                  advancedVisuals={advancedVisuals}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Pinned Sites */}
      {pinnedSites.length > 0 &&
        <>
          <div className={`duration-750 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full w-full h-0.5 bg-border ${topSuggestions.length > 0 ? 'block': 'hidden'}`}/>
          <div className='w-full h-max flex flex-wrap gap-3 z-10 pointer-events-none'>
            {pinnedSites.map((site) => (
              <PinnedButton
                name = {site.name}
                url = {site.url}
                advancedVisuals={advancedVisuals}
              />
            ))}
          </div>
        </>
      }
    </div>
  );
}