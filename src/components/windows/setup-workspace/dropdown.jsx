import React from 'react';
import GlideSelect from '../components/glide-select'

export default function Dropdown({ label, description, options, defaultValue, value, onchange }) {
  return (
    <div className='flex flex-row justify-between items-center gap-5'>
      <div className='flex flex-col gap-1 w-full'>
        <span className='text-base text-text-primary'>{label}</span>
        {description && (
          <span className='text-sm text-text-secondary w-full'>{description}</span>
        )}
      </div>
      <GlideSelect
        options={options}
        defaultValue={defaultValue}
        value={value}
        onChange={(value, option) => onchange(value)}
        ariaLabel={label}
        showTags={false}
        accentColor="#007AFF"
        surfaceColor="var(--color-secondary)"
        highlightColor="var(--color-primary)"
        textColor="var(--color-text-pri)"
        size="md"
        radius={11}
        menuWidth={150}
        placement="bottom"
        align="right"
        popDuration={180}
        glideDuration={210}
        rememberPosition={false}
        disabled={false}
        className="border border-border rounded-lg shrink-0"
      />
    </div>
  );
}