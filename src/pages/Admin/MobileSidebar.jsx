import { NavLink } from "react-router-dom";
import { UtensilsCrossed, CalendarDays, LogOut } from 'lucide-react';

const MobileSidebar = () => {
    return (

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
    );
}

export default MobileSidebar;
