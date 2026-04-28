'use client';

type Option<T extends string> = {
    label: string;
    value: T;
};

type SegmentedControlProps<T extends string> = {
    options: Option<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
};

export default function SegmentedControl<T extends string>({
    options,
    value,
    onChange,
    className = '',
}: SegmentedControlProps<T>) {
    return (
        <div
            className={`inline-grid grid-cols-2 rounded-2xl border border-zinc-800 bg-zinc-900 p-1 ${className}`}
        >
            {options.map((option) => {
                const isActive = option.value === value;

                return (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange(option.value)}
                        className={[
                            'min-w-[140px] rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200',
                            'focus:outline-none focus:ring-2 focus:ring-white/20',
                            isActive
                                ? 'bg-white text-black shadow-md'
                                : 'text-zinc-300 hover:bg-zinc-800 hover:text-white',
                        ].join(' ')}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}