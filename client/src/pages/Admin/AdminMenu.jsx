import React, { useState, useEffect } from 'react';
import { Trash2, Plus, RefreshCw } from 'lucide-react';

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
    badge: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resItems, resCats] = await Promise.all([
        fetch('/api/menu').then(r => r.json()),
        fetch('/api/categories').then(r => r.json())
      ]);
      
      if (resItems.error || resCats.error) {
        console.error("Backend Error:", resItems.error || resCats.error);
        return;
      }

      if (Array.isArray(resItems)) setItems(resItems);
      if (Array.isArray(resCats)) {
         setCategories(resCats);
         if (resCats.length > 0 && !formData.category) {
           setFormData(prev => ({ ...prev, category: resCats[0] }));
         }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        fetchData();
        setFormData(prev => ({ ...prev, title: '', price: '', description: '', image: '', badge: '' }));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await fetch(`/api/menu?id=${id}`, { method: 'DELETE' });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-brand-light">Menu Management</h2>
          <p className="text-brand-light/50 text-sm mt-2">Add new culinary items or remove existing ones.</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 text-brand-gold text-sm hover:underline">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ADD FORM */}
        <div className="lg:col-span-1 bg-[#141414] border border-brand-gray/30 rounded-xl p-6 h-fit">
          <h3 className="text-lg font-bold text-brand-gold mb-6 uppercase tracking-widest text-xs flex items-center gap-2">
            <Plus size={16} /> Add New Item
          </h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Title</label>
              <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Price</label>
              <input required name="price" value={formData.price} onChange={handleChange} placeholder="e.g. $28" className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Category</label>
              <select required name="category" value={formData.category} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Image</label>
              <input type="file" accept="image/*" onChange={handleImageChange} className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none" />
              {formData.image && formData.image.startsWith('data:image') && (
                <div className="mt-2 text-xs text-brand-gold flex items-center gap-2">
                  <div className="w-10 h-10 rounded overflow-hidden">
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <span>Image selected</span>
                </div>
              )}
            </div>
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Badge (Optional)</label>
              <input name="badge" value={formData.badge} onChange={handleChange} placeholder="e.g. NEW" className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label className="text-xs text-brand-light/50 mb-1 block">Description</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full bg-[#0A0A0A] border border-brand-gray/50 rounded-lg p-2.5 text-sm text-brand-light focus:border-brand-gold focus:outline-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-gold text-brand-dark font-bold py-3 rounded-lg text-sm tracking-wider uppercase hover:bg-white transition-colors">
              Save Item
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="animate-pulse text-brand-gold text-sm">Loading inventory...</div>
          ) : (
            <div className="bg-[#141414] border border-brand-gray/30 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0A0A0A] text-brand-light/50 text-xs uppercase tracking-widest border-b border-brand-gray/30">
                    <th className="font-normal p-4">Item</th>
                    <th className="font-normal p-4">Category</th>
                    <th className="font-normal p-4">Price</th>
                    <th className="font-normal p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gray/20">
                  {items.map(item => (
                    <tr key={item._id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <div className="text-sm font-medium text-brand-light">{item.title}</div>
                        <div className="text-xs text-brand-light/40 truncate max-w-[250px]">{item.description}</div>
                      </td>
                      <td className="p-4 text-xs text-brand-light/70">{item.category}</td>
                      <td className="p-4 text-sm text-brand-gold">{item.price}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {items.length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-brand-light/40">No menu items found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMenu;
