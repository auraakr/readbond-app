import { Link } from '@inertiajs/react';
import { Lock, User } from 'lucide-react';
import { mainNavItems, publicNavItems, profileMenuItems } from '@/constants/navItems';
import NavLink from './NavLink';
import { login, register } from '@/routes';

interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
    isUserAuthenticated: boolean;
    dashboardUrl: string | Record<string, any>;
    canRegister: boolean;
}

export default function MobileNav({
    isOpen,
    onClose,
    isUserAuthenticated,
    dashboardUrl,
    canRegister,
}: MobileNavProps) {
    if (!isOpen) return null;

    const profileItems = profileMenuItems;
    const mainItems = isUserAuthenticated ? mainNavItems : publicNavItems;

    return (
        <div className="md:hidden mt-4 pt-4 border-t border-[#e3e3e0] dark:border-[#3E3E3A]">
            <div className="flex flex-col gap-3">
                {isUserAuthenticated ? (
                    <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-2">
                            {profileItems.map(({ label, icon }) => (
                                <NavLink
                                    key={label}
                                    href={dashboardUrl}
                                    label={label}
                                    icon={icon}
                                    onClick={onClose}
                                />
                            ))}
                        </div>
                        <div className="flex flex-col gap-2">
                            {mainItems.map(({ label, icon }) => (
                                <NavLink
                                    key={label}
                                    href={dashboardUrl}
                                    label={label}
                                    icon={icon}
                                    onClick={onClose}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        {canRegister && (
                            <Link
                                href={register()}
                                className="flex items-center gap-2 rounded-sm border border-[#1b1b18] bg-[#1b1b18] px-4 py-2 text-sm leading-normal text-white hover:bg-[#2a2a2a] dark:border-[#EDEDEC] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:bg-[#d4d4d3]"
                                onClick={onClose}
                            >
                                <User className="w-4 h-4" />
                                Sign up
                            </Link>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
