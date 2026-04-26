import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, CalendarDays, LogOut } from 'lucide-react';
import { useMedia } from '../../hooks/useMedia';
import MobileSidebar from './MobileSidebar';
import MobileHeader from './MobileHeader';

const AdminLayout = () => {
  const isMobile = useMedia("(max-width: 768px)");
  return (
    <div className="min-h-screen bg-[#0D0D0D] flex font-sans text-brand-light">
      {
        isMobile && <MobileHeader />
      }
      {/* Sidebar */}
      {
        isMobile ? <MobileSidebar />
          :
          <aside className="w-64 border-r border-brand-gray/30 bg-[#141414] flex flex-col fixed h-full z-10">
            <div className="p-6 border-b border-brand-gray/30">
              <h1 className="font-serif text-2xl text-brand-gold italic">Admin Panel</h1>
              <p className="text-xs text-brand-light/50 tracking-widest mt-1 uppercase">Shadow & Silk</p>
            </div>

            <nav className="flex-1 py-6 px-4 space-y-2">
              <NavLink
                to="/admin/menu"
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' : 'text-brand-light/60 hover:bg-brand-gray hover:text-brand-light'}`}
              >
                <UtensilsCrossed size={18} />
                <span className="text-sm font-medium tracking-wide">Menu Items</span>
              </NavLink>
              <NavLink
                to="/admin/bookings"
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' : 'text-brand-light/60 hover:bg-brand-gray hover:text-brand-light'}`}
              >
                <CalendarDays size={18} />
                <span className="text-sm font-medium tracking-wide">Reservations</span>
              </NavLink>
            </nav>

            <div className="p-6 border-t border-brand-gray/30">
              <NavLink to="/" className="flex items-center gap-3 text-brand-light/40 hover:text-brand-gold transition-colors">
                <LogOut size={18} />
                <span className="text-sm">Back to Site</span>
              </NavLink>
            </div>
          </aside>
      }

      {/* Main Content */}
      <main className={`${!isMobile ? 'ml-64' : ''} flex-1 mt-16 p-10 bg-[#0A0A0A] overflow-y-auto min-h-screen`}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
