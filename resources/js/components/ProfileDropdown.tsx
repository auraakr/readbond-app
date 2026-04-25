import { Link } from '@inertiajs/react';
import { X } from 'lucide-react';
import { profileMenuItems } from '@/constants/navItems';

interface ProfileDropdownProps {
    isOpen: boolean;
    onToggle: () => void;
    dashboardUrl: string | Record<string, any>;
}

export default function ProfileDropdown({
    isOpen,
    onToggle,
    dashboardUrl,
}: ProfileDropdownProps) {
    return (
        <div className="relative">
            <button
                onClick={onToggle}
                className="flex items-center justify-center p-2 text-[#EDEDEC] hover:bg-[#f5f5f5] dark:hover:bg-[#262625] rounded-md transition-colors"
            >
                {isOpen ? (
                    <X className="h-6 w-6" />
                ) : (
                    <img src="./images/profile.png" alt="Profile" className="w-6 h-6 rounded-full" />
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#262625] border border-[#e3e3e0] dark:border-[#3E3E3A] rounded-md shadow-lg py-2 z-50">
                    {profileMenuItems.map(({ label, icon: Icon }) => (
                        <Link
                            key={label}
                            href={dashboardUrl}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-[#EDEDEC] hover:bg-[#3E3E3A] uppercase"
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
