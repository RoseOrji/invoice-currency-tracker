import type { LineItem } from '../types/invoice';

interface LineItemsEditorProps {
    items: LineItem[];
    onChange: (items: LineItem[]) => void;
}

export function LineItemsEditor({ items, onChange }: LineItemsEditorProps) {
    const handleAddItem = () => {
        onChange([
            ...items,
            { id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: 0 },
        ]);
    };

    const handleUpdateItem = (
        id: string,
        field: keyof Omit<LineItem, 'id'>,
        value: string | number
    ) => {
        onChange(
            items.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
    };

    const handleRemoveItem = (id: string) => {
        if (items.length === 1) return;
        onChange(items.filter((item) => item.id !== id));
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">Line Items</h3>
                <button
                    type="button"
                    onClick={handleAddItem}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                    + Add Item
                </button>
            </div>

            {items.map((item) => (
                <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-2.5 rounded-lg"
                >
                    <input
                        type="text"
                        placeholder="Service or deliverable"
                        value={item.description}
                        onChange={(e) =>
                            handleUpdateItem(item.id, 'description', e.target.value)
                        }
                        className="col-span-6 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                    />
                    <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                            handleUpdateItem(
                                item.id,
                                'quantity',
                                Math.max(0, Number(e.target.value))
                            )
                        }
                        className="col-span-2 rounded border border-slate-300 bg-white px-2 py-1.5 text-sm"
                        aria-label="Quantity"
                    />
                    <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) =>
                            handleUpdateItem(
                                item.id,
                                'unitPrice',
                                Math.max(0, Number(e.target.value))
                            )
                        }
                        className="col-span-3 rounded border border-slate-300 bg-white px-2 py-1.5 text-sm"
                        aria-label="Unit price"
                    />
                    <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={items.length === 1}
                        className="col-span-1 text-center text-sm text-slate-400 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                        title="Remove item"
                    >
                        ✕
                    </button>
                </div>
            ))}
        </div>
    );
}
