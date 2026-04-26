import React, { useState, useEffect } from 'react';
import { Trash2, RefreshCw } from 'lucide-react';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.error) {
        console.error("Backend Error:", data.error);
        return;
      }
      if (Array.isArray(data)) setBookings(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await fetch(`/api/bookings?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchBookings();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to completely remove this booking?')) return;
    try {
      await fetch(`/api/bookings?id=${id}`, { method: 'DELETE' });
      fetchBookings();
    } catch (e) {
      console.error(e);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed': return <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Confirmed</span>;
      case 'cancelled': return <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Cancelled</span>;
      default: return <span className="bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Pending</span>;
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif text-brand-light">Reservations</h2>
          <p className="text-brand-light/50 text-sm mt-2">Manage upcoming and past table reservations.</p>
        </div>
        <button onClick={fetchBookings} className="flex items-center gap-2 text-brand-gold text-sm hover:underline">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="animate-pulse text-brand-gold text-sm">Loading reservations...</div>
      ) : (
        <div className="bg-[#141414] border border-brand-gray/30 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0A0A0A] text-brand-light/50 text-xs uppercase tracking-widest border-b border-brand-gray/30">
                <th className="font-normal p-4">Guest Details</th>
                <th className="font-normal p-4">Schedule</th>
                <th className="font-normal p-4">Status</th>
                <th className="font-normal p-4">Update Status</th>
                <th className="font-normal p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray/20">
              {bookings.map(booking => (
                <tr key={booking._id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="text-sm font-medium text-brand-light">{booking.name}</div>
                    <div className="text-xs text-brand-light/50 mt-1">{booking.phone}</div>
                    <div className="text-xs text-brand-light/40 mt-0.5">{booking.guests} Guests</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-brand-light">{booking.date}</div>
                    <div className="text-xs text-brand-gold font-bold mt-1">{booking.time}</div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(booking.status)}
                  </td>
                  <td className="p-4">
                     <select 
                        value={booking.status} 
                        onChange={(e) => handleUpdateStatus(booking._id, e.target.value)}
                        className="bg-[#0A0A0A] border border-brand-gray/50 rounded p-1.5 text-xs text-brand-light focus:outline-none focus:border-brand-gold"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                     </select>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(booking._id)} className="text-red-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-brand-light/40">No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
