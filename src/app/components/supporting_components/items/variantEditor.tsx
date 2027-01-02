// components/supporting_components/items/variantEditor.tsx

import React, { useEffect, useState } from 'react';
import { getCachedFlavors } from '@/app/lib/fetchFlavors';
import { itemFlavor, itemSizeVariation } from '@/app/typesAndInterfaces/orderTypes';
import { itemVariantEditableFields } from '@/app/data/itemEditableFields';

type Props = {
    variant: itemSizeVariation;
    onChange: (
        variantId: string,
        field: keyof itemSizeVariation,
        value: string | number | boolean | itemFlavor | undefined
    ) => void;
    onSave: (id: string) => void;
    onCancel: (id: string) => void;
    onDelete: (id: string) => void; // ✅ new prop
};

const VariantEditor = ({ variant, onChange, onSave, onCancel, onDelete }: Props) => {
    const [flavors, setFlavors] = useState<Record<string, itemFlavor>>({});

    useEffect(() => {
        getCachedFlavors().then(setFlavors).catch(() => setFlavors({}));
    }, []);

    const handleChange = (field: keyof itemSizeVariation) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const value =
            e.target.type === 'checkbox'
                ? (e.target as HTMLInputElement).checked
                : e.target.type === 'number'
                    ? Number(e.target.value)
                    : e.target.value;

        onChange(variant.id, field, value);
    };

    return (
        <div className="flex-1 space-y-3">
            {Object.entries(itemVariantEditableFields).map(([key, config]) => {
                const field = key as keyof itemSizeVariation;
                if (config.type === 'flavor') {
                    return (
                        <label key={key} className="block mb-3">
                            <select
                                // Redrawn once the flavors load, so the current one is picked
                                key={Object.keys(flavors).length}
                                className="border rounded px-2 py-1 w-full text-sm bg-paper"
                                defaultValue={variant.flavor?.id ?? ''}
                                onChange={(e) => onChange(variant.id, 'flavor', flavors[e.target.value])}
                            >
                                <option value="">No flavor</option>
                                {Object.values(flavors).map(({ id, name }) => (
                                    <option key={id} value={id}>{name}</option>
                                ))}
                            </select>
                            <span className="block text-[10px] text-gray-500 dark:text-copy mt-1">{config.label}</span>
                        </label>
                    );
                }
                const value = variant[field] ?? '';
                const placeholder = config.placeholder ?? field;
                const label = config.label ?? field;

                const commonProps = {
                    key,
                    placeholder,
                    className: 'border rounded px-2 py-1 w-full text-sm bg-paper',
                    onChange: handleChange(field),
                };

                return (
                    <div key={key} className={`mb-3 ${config.type === 'textarea' ? 'flex flex-col' : ''}`}>
                        {config.type === 'textarea' ? (
                            <textarea
                                {...commonProps}
                                defaultValue={String(value)}
                                rows={2}
                            />
                        ) : config.type === 'checkbox' ? (
                            <label className="flex items-center gap-2 text-xs">
                                <input
                                    type="checkbox"
                                    defaultChecked={!!value}
                                    onChange={handleChange(field)}
                                />
                                {label}
                            </label>
                        ) : (
                            <input
                                {...commonProps}
                                type={config.type}
                                defaultValue={String(value)}
                            />
                        )}
                        {config.type !== 'checkbox' && (
                            <p className="text-[10px] text-gray-500 dark:text-copy mt-1">{label}</p>
                        )}
                    </div>
                );
            })}

            <div className="flex gap-2 mt-3">
                <button
                    className="text-xs text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
                    onClick={() => onSave(variant.id)}
                >
                    Save
                </button>
                <button
                    className="text-xs text-copy hover:underline"
                    onClick={() => onCancel(variant.id)}
                >
                    Cancel
                </button>
                {variant.allowDelete && ( // ✅ only show if deletable
                    <button
                        className="text-xs text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                        onClick={() => onDelete(variant.id)}
                    >
                        Delete
                    </button>
                )}
            </div>
        </div>
    );
};

export default VariantEditor;