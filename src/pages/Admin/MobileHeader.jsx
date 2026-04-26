import { NavLink } from "react-router-dom";
import { UtensilsCrossed, CalendarDays, LogOut } from 'lucide-react';

const MobileSidebar = () => {
    return (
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
    );
}

export default MobileSidebar;
