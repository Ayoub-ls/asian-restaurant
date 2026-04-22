import { NavLink } from "react-router-dom";
import { UtensilsCrossed, CalendarDays, LogOut } from 'lucide-react';

const MobileSidebar = () => {
    return (
        <div className="absolute w-full h-full">
            <header className="absolute px-6 py-2 bg-[#0A0A0A] border-b-2 border-brand-gold flex justify-between items-center top-0 left-0 right-0 w-full">
                <div className="">
                    <h1 className="font-serif text-lg text-brand-gold italic">Admin Panel</h1>
                    <p className="text-xs text-brand-light/50 tracking-widest mt-1 uppercase">Shadow & Silk</p>
                </div>

                <div className="p-6 border-t border-brand-gray/30">
                    <NavLink to="/" className="flex items-center gap-3 text-brand-light/40 hover:text-brand-gold transition-colors">
                        <LogOut size={18} />
                        <span className="text-sm">Back to Site</span>
                    </NavLink>
                </div>
            </header>
            <div className="fixed bg-[#0A0A0A] py-3 border-1 border-brand-gray rounded-full px-4 bottom-6 left-1/2 -translate-x-1/2">
                <nav className="flex justify-center gap-6 items-center">
                    <NavLink
                        to="/admin/menu"
                        className={({ isActive }) => `flex items-center gap-3 p-3 rounded-full transition-colors ${isActive ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' : 'text-brand-light/60 hover:bg-brand-gray hover:text-brand-light'}`}
                    >
                        <UtensilsCrossed size={24} />
                        <span className="text-xs font-medium tracking-wide">Items</span>
                    </NavLink>
                    <NavLink
                        to="/admin/bookings"
                        className={({ isActive }) => `flex items-center gap-3 p-3 rounded-full transition-colors ${isActive ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' : 'text-brand-light/60 hover:bg-brand-gray hover:text-brand-light'}`}
                    >
                        <CalendarDays size={24} />
                        <span className="text-sm font-medium tracking-wide">Reservations</span>
                    </NavLink>
                </nav>

            </div>
        </div>
    );
}

export default MobileSidebar;
