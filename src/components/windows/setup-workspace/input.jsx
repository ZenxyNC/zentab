import React from 'react';

export default function InputField({ label, onchange, placeholder, className, advancedVisuals, value }) {
  return (
    <div className='w-full h-max flex flex-col gap-2'>
      <label className='text-base text-text-secondary'>{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        className={`text-base p-2 px-3 w-full rounded-inner -outline-offset-2 outline-1 outline-border smooth-radius ${advancedVisuals ? 'bg-secondary/20' : 'bg-secondary'}`}
        onChange={(e) => onchange(e.target.value)}
      />
    </div>
  );
}