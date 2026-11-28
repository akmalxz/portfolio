import { clsx } from 'clsx';
import { motion } from 'motion/react';

export interface FilterOption<T extends string> {
  id: T;
  label: string;
}

export interface AnimatedFilterBarProps<T extends string> {
  options: readonly FilterOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutGroupId: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Clean segmented filter control with snappy, interruptible Motion layoutId indicator.
 */
export function AnimatedFilterBar<T extends string>({
  options,
  activeId,
  onChange,
  layoutGroupId,
  ariaLabel,
  className,
}: AnimatedFilterBarProps<T>) {
  return (
    <div className={clsx('animated-filter-bar', className)} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = activeId === option.id;
        return (
          <button
            key={option.id}
            type="button"
            className="animated-filter-pill"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                className="animated-filter-indicator"
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 520, damping: 36 }}
              />
            )}
            <span className="animated-filter-label">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
