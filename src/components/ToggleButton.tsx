type ToggleOption = {
    label: string;
    value: string;
};

type ToggleButtonProps = {
    options: ToggleOption[];
    activeValue: string;
    onChange: (value: string) => void;
};

export default function ToggleButton({
    options,
    activeValue,
    onChange,
}: ToggleButtonProps) {
    return (
        <div className="inline-flex rounded-2xl bg-zinc-950 p-1 border border-zinc-800 shadow-xl">
            {options.map((option) => {
                const isActive = option.value === activeValue;

                return (
                    <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange(option.value)}
                        className={`
                            px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                            ${isActive
                                ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                                : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            }
                        `}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
}