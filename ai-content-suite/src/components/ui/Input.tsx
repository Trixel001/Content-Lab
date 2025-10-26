import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({ label, error, helperText, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary mb-2">
          {label}
        </label>
      )}
      <input
        className={`
          w-full min-h-[48px] px-4 py-3 
          bg-white dark:bg-dark-surface 
          border ${error ? 'border-semantic-error' : 'border-neutral-200 dark:border-dark-border'}
          rounded-md
          text-base text-neutral-800 dark:text-dark-text-primary
          placeholder:text-neutral-400 placeholder:italic
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
          disabled:opacity-60 disabled:cursor-not-allowed
          transition-all duration-fast
          ${className}
        `}
        {...props}
      />
      {helperText && !error && (
        <p className="mt-1 text-xs text-neutral-600 dark:text-dark-text-secondary">{helperText}</p>
      )}
      {error && (
        <p className="mt-1 text-xs text-semantic-error">{error}</p>
      )}
    </div>
  )
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  characterCount?: number
  maxLength?: number
}

export function Textarea({ label, error, helperText, characterCount, maxLength, className = '', ...props }: TextareaProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {label && (
          <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary">
            {label}
          </label>
        )}
        {maxLength && characterCount !== undefined && (
          <span className="text-xs text-neutral-400">
            {characterCount}/{maxLength}
          </span>
        )}
      </div>
      <textarea
        className={`
          w-full min-h-[120px] px-4 py-3 
          bg-white dark:bg-dark-surface 
          border ${error ? 'border-semantic-error' : 'border-neutral-200 dark:border-dark-border'}
          rounded-md
          text-base text-neutral-800 dark:text-dark-text-primary
          placeholder:text-neutral-400 placeholder:italic
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
          disabled:opacity-60 disabled:cursor-not-allowed
          transition-all duration-fast
          resize-none
          ${className}
        `}
        maxLength={maxLength}
        {...props}
      />
      {helperText && !error && (
        <p className="mt-1 text-xs text-neutral-600 dark:text-dark-text-secondary">{helperText}</p>
      )}
      {error && (
        <p className="mt-1 text-xs text-semantic-error">{error}</p>
      )}
    </div>
  )
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

export function Select({ label, error, options, className = '', ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-600 dark:text-dark-text-secondary mb-2">
          {label}
        </label>
      )}
      <select
        className={`
          w-full min-h-[48px] px-4 py-3 
          bg-white dark:bg-dark-surface 
          border ${error ? 'border-semantic-error' : 'border-neutral-200 dark:border-dark-border'}
          rounded-md
          text-base text-neutral-800 dark:text-dark-text-primary
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
          disabled:opacity-60 disabled:cursor-not-allowed
          transition-all duration-fast
          ${className}
        `}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-xs text-semantic-error">{error}</p>
      )}
    </div>
  )
}
