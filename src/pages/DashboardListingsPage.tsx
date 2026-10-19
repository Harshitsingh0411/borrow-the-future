import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { FormField, Input, Textarea, Select } from '../components/common/FormField';
import { Item, ItemCategory, ItemCondition } from '../types';
import { CATEGORIES } from '../data/mockData';
import { 
  PlusCircle, 
  Edit3, 
  Trash2, 
  Eye, 
  Power, 
  CheckCircle2, 
  SlidersHorizontal,
  PackageCheck
} from 'lucide-react';

export const DashboardListingsPage: React.FC = () => {
  const { items, addItem, updateItem, deleteItem, toggleItemStatus, currentUser, navigate } = useApp();

  // Filter listings belonging to current user or show all editable demo listings
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  // Auto-open modal if URL has ?new=true
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('new=true')) {
      setIsCreateModalOpen(true);
    }
  }, []);

  // New listing form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ItemCategory>('tools');
  const [dailyPrice, setDailyPrice] = useState(25);
  const [replacementValue, setReplacementValue] = useState(300);
  const [deposit, setDeposit] = useState(50);
  const [condition, setCondition] = useState<ItemCondition>('Excellent');
  const [neighborhood, setNeighborhood] = useState('Mission District, San Francisco');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!title.trim()) errors.title = 'Title is required';
    if (!description.trim()) errors.description = 'Description is required';
    if (dailyPrice <= 0) errors.dailyPrice = 'Price must be greater than 0';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const catInfo = CATEGORIES.find((c) => c.id === category);

    addItem({
      title: title.trim(),
      description: description.trim(),
      category,
      categoryLabel: catInfo ? catInfo.name : 'Tools & Workshop',
      dailyPrice: Number(dailyPrice),
      replacementValue: Number(replacementValue),
      securityDeposit: Number(deposit),
      condition,
      location: {
        neighborhood: neighborhood.trim(),
        city: 'San Francisco, CA',
        distanceMiles: 0.8,
      },
      minDays: 1,
      maxDays: 14,
      includedAccessories: ['Standard accessories', 'Protective carry bag'],
      rules: ['Treat with care and clean before return'],
    });

    // Reset & close
    setTitle('');
    setDescription('');
    setFormErrors({});
    setIsCreateModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    updateItem(editingItem.id, {
      title: editingItem.title,
      description: editingItem.description,
      dailyPrice: editingItem.dailyPrice,
      replacementValue: editingItem.replacementValue,
      securityDeposit: editingItem.securityDeposit,
      condition: editingItem.condition,
    });

    setEditingItem(null);
  };

  return (
    <DashboardLayout
      title="Manage Your Listed Gear"
      subtitle="Edit equipment information, toggle rental status, or add new items to the marketplace."
      action={
        <Button
          variant="primary"
          size="sm"
          onClick={() => setIsCreateModalOpen(true)}
          leftIcon={<PlusCircle className="w-4 h-4" />}
        >
          Add New Listing
        </Button>
      }
    >
      <div className="space-y-4">
        {/* Listings Table / Cards */}
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Total Listed Items ({items.length})
            </span>
            <span className="text-xs text-stone-400">All changes update local state instantly</span>
          </div>

          <div className="divide-y divide-stone-100">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors"
              >
                {/* Left: Item Thumbnail & Info */}
                <div className="flex items-start gap-4 min-w-0">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-stone-500">{item.categoryLabel}</span>
                      <span className="text-stone-300">·</span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          item.status === 'Available'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-stone-900 truncate">{item.title}</h4>

                    <div className="flex items-center gap-4 text-xs text-stone-500 mt-1">
                      <span className="tabular-nums font-semibold text-stone-900">${item.dailyPrice} / day</span>
                      <span>Deposit: ${item.securityDeposit}</span>
                      <span>{item.condition}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button
                    onClick={() => navigate(`/item/${item.id}`)}
                    className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                    title="View Public Page"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => toggleItemStatus(item.id)}
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      item.status === 'Available'
                        ? 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                        : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                    }`}
                    title={item.status === 'Available' ? 'Pause Listing' : 'Make Available'}
                  >
                    <Power className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setEditingItem(item)}
                    className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                    title="Edit Listing"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Listing Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="List an Item for Borrowing"
        description="Share underused equipment with verified neighbors and earn passive income."
        maxWidth="xl"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <FormField label="Item Title" error={formErrors.title} required>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sony FX3 Cinema Camera or DeWalt Table Saw"
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Category">
              <Select value={category} onChange={(e) => setCategory(e.target.value as any)}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField label="Item Condition">
              <Select value={condition} onChange={(e) => setCondition(e.target.value as any)}>
                <option value="Like New">Like New (Mint)</option>
                <option value="Excellent">Excellent (Minor signs of use)</option>
                <option value="Good">Good (Fully functional)</option>
              </Select>
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Daily Rental Rate ($)" error={formErrors.dailyPrice} required>
              <Input
                type="number"
                min={5}
                value={dailyPrice}
                onChange={(e) => setDailyPrice(Number(e.target.value))}
              />
            </FormField>

            <FormField label="Estimated Replacement ($)" hint="For insurance value">
              <Input
                type="number"
                min={20}
                value={replacementValue}
                onChange={(e) => setReplacementValue(Number(e.target.value))}
              />
            </FormField>

            <FormField label="Security Deposit ($)" hint="Escrowed hold">
              <Input
                type="number"
                min={0}
                value={deposit}
                onChange={(e) => setDeposit(Number(e.target.value))}
              />
            </FormField>
          </div>

          <FormField label="Pickup Neighborhood">
            <Input
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="e.g. Cole Valley, San Francisco"
            />
          </FormField>

          <FormField label="Detailed Description & Inclusions" error={formErrors.description} required>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, what accessories are included (chargers, cases, cables), and any specific handling advice..."
              rows={4}
            />
          </FormField>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-3">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Publish Listing
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Listing Modal */}
      {editingItem && (
        <Modal
          isOpen={true}
          onClose={() => setEditingItem(null)}
          title={`Edit "${editingItem.title}"`}
          maxWidth="lg"
        >
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <FormField label="Title" required>
              <Input
                value={editingItem.title}
                onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Daily Rate ($)" required>
                <Input
                  type="number"
                  value={editingItem.dailyPrice}
                  onChange={(e) => setEditingItem({ ...editingItem, dailyPrice: Number(e.target.value) })}
                />
              </FormField>

              <FormField label="Deposit ($)">
                <Input
                  type="number"
                  value={editingItem.securityDeposit}
                  onChange={(e) => setEditingItem({ ...editingItem, securityDeposit: Number(e.target.value) })}
                />
              </FormField>
            </div>

            <FormField label="Description">
              <Textarea
                value={editingItem.description}
                onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                rows={4}
              />
            </FormField>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-3">
              <Button variant="outline" size="sm" type="button" onClick={() => setEditingItem(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </DashboardLayout>
  );
};
