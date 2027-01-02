'use client';

import { motion } from "framer-motion";

export interface PickerOption {
    id: string;
    label: string;
    detail?: string;
}

interface OptionPickerProps {
    title: string;
    options: PickerOption[];
    selectedId?: string;
    onSelect: (id: string) => void;
    highlightId: string; // different for each picker on the page, so their highlights stay apart
    className?: string;
}

const OptionPicker = ({ title, options, selectedId, onSelect, highlightId, className = "" }: OptionPickerProps) => {
    // Short names like "750g" fit three across; longer ones need more room
    const threeAcross = options.length > 2 && options.every(({ label }) => label.length <= 8);

    return (
        <div role="group" aria-label={title} className={className}>
            <p className="font-bold text-navy">{title}</p>
            <div className={`mt-3.5 md:mt-2.5 isolate grid gap-2.5 ${threeAcross ? "grid-cols-3" : "grid-cols-2"}`}>
                {options.map(({ id, label, detail }) => {
                    const selected = id === selectedId;
                    return (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => onSelect(id)}
                            className={`relative px-3 py-3 rounded-xl border-2 bg-sand text-left transition-colors duration-300 ${selected ? "z-10 border-transparent text-white" : "border-sand text-navy hover:border-navy"}`}
                        >
                            {/* One highlight shared by all the boxes, so it slides to whichever is picked */}
                            {selected && (
                                <motion.span
                                    layoutId={highlightId}
                                    layoutDependency={selectedId} // stays still unless this picker's choice changes
                                    className="absolute -inset-0.5 rounded-xl bg-navy"
                                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                                />
                            )}
                            <span className="relative block font-bold leading-snug">{label}</span>
                            {detail && <span className="relative block mt-0.5 text-sm">{detail}</span>}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default OptionPicker;
