//components/supporting_components/items/adminItemVariants.tsx
'use client';

import { itemFlavor, itemSizeVariation } from '@/app/typesAndInterfaces/orderTypes';
import { compareVariants, getVariantName } from '@/app/lib/variants';
import Image from 'next/image';
import { useMemo, useState, useEffect } from 'react';
import VariantEditor from './variantEditor';
import { deleteItemVariationFromDb, updateItemVariantInDb } from '@/app/lib/db/updateItemVariantInDatabase';
import { toast } from 'sonner';
import { ItemVariantUpdate } from '@/app/typesAndInterfaces/orderTypes';

type AdminItemVariantsProps = {
  variants: itemSizeVariation[] | null | undefined;
};

const AdminItemVariants = ({ variants }: AdminItemVariantsProps) => {
  const [editStates, setEditStates] = useState<Record<string, boolean>>({});
  const [editedVariants, setEditedVariants] = useState<Record<string, Partial<itemSizeVariation>>>({});
  const [savingStates, setSavingStates] = useState<Record<string, boolean>>({});
  const [variantList, setVariantList] = useState<itemSizeVariation[]>(() => variants || []);

  // Keep local variantList in sync if props change
  useEffect(() => {
    setVariantList(variants || []);
  }, [variants]);

  const sortedVariants = useMemo(
    () => [...variantList].sort(compareVariants),
    [variantList]
  );

  if (!variantList || variantList.length === 0) {
    return <p className="text-sm text-slate-500 dark:text-copy italic">No variants available.</p>;
  }

  const toggleEdit = (id: string) => {
    setEditStates((prev) => ({ ...prev, [id]: !prev[id] }));
    setEditedVariants((prev) => ({ ...prev, [id]: {} }));
  };

  const handleFieldChange = (
    id: string,
    field: keyof itemSizeVariation,
    value: string | number | boolean | itemFlavor | undefined
  ) => {
    const parsedValue =
      ['price', 'bundleSize', 'savings', 'minimumQuantity', 'maximumQuantity', 'listOrder'].includes(field)
        ? parseFloat(value as string)
        : value;

    setEditedVariants((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: parsedValue,
      },
    }));
  };

  const handleCancel = (id: string) => {
    toggleEdit(id);
  };

  const handleSave = async (id: string) => {
    const edited = editedVariants[id];
    const original = variantList.find((v) => v.id === id);

    if (!edited || !original) {
      toggleEdit(id);
      return;
    }

    // Merge old + new
    const merged = { ...original, ...edited };

    const updates: ItemVariantUpdate = {
      name: merged.name,
      description: merged.description,
      price: merged.price,
      bundle_size: merged.bundleSize,
      savings: merged.savings,
      minimum_quantity: merged.minimumQuantity,
      maximum_quantity: merged.maximumQuantity,
      list_order: merged.listOrder,
      pickup_only: merged.pickupOnly,
    };
    // Sent only when changed, so saving still works on a database without these columns
    if ('isAvailable' in edited) updates.is_available = merged.isAvailable;
    if ('flavor' in edited) updates.flavor_id = merged.flavor?.id ?? null;

    try {
      setSavingStates((prev) => ({ ...prev, [id]: true }));
      await updateItemVariantInDb(id, updates);

      setVariantList((prev) => prev.map((v) => (v.id === id ? merged : v)));
      toast.success(`Variant ${updates.name || id} saved successfully!`);
      toggleEdit(id);
    } catch (err) {
      console.error('Error saving variant:', err);
      toast.error(`Failed to save ${updates.name || 'variant'}`);
    } finally {
      setSavingStates((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this variant?')) return;

    try {
      await deleteItemVariationFromDb(id);
      setVariantList((prev) => prev.filter((v) => v.id !== id));
      toast.success('Variant deleted successfully');
    } catch (error) {
      console.error('Failed to delete variant:', error);
      toast.error('Failed to delete variant');
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:flex-wrap gap-4">
      {sortedVariants.map((variant) => {
        const isEditing = editStates[variant.id] || false;

        return (
          <div
            key={variant.id}
            className="border rounded-md p-3 bg-slate-50 dark:bg-peach w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.66rem)]"
          >
            <div className="flex gap-3">
              <div className="w-20 h-20 relative rounded overflow-hidden">
                {variant.url ? (
                  <Image
                    src={variant.url}
                    alt={variant.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded"
                  />
                ) : (
                  <div className="bg-gray-100 dark:bg-sand w-full h-full flex items-center justify-center text-xs text-slate-400">
                    No Image
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1">
                {isEditing ? (
                  <VariantEditor
                    onChange={handleFieldChange}
                    variant={variant}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    onDelete={handleDelete}
                  />
                ) : (
                  <>
                    <h3 className="text-base font-medium text-copy">{getVariantName(variant)}</h3>
                    <p className="text-sm text-copy">{variant.description}</p>
                    <p className="text-sm text-copy font-semibold">
                      ${variant.price.toFixed(2)}
                      {variant.pickupOnly && (
                        <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                          Pickup Only
                        </span>
                      )}
                      {variant.isAvailable === false && (
                        <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded">
                          Sold Out
                        </span>
                      )}
                    </p>
                    <button
                      className="text-xs text-blue-600 dark:text-toast hover:underline mt-1"
                      onClick={() => toggleEdit(variant.id)}
                    >
                      Edit Variant
                    </button>

                    <button
                      disabled={variant.allowDelete === false}
                      onClick={() => handleDelete(variant.id)}
                      className={`text-xs mt-1 px-2 py-1 rounded ${
                        variant.allowDelete === false ? 'text-gray-400 cursor-not-allowed' : 'text-red-600 dark:text-danger hover:underline'
                      }`}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AdminItemVariants;

