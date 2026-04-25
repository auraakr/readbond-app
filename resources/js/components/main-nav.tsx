import { Link, usePage } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import { useState } from 'react';
import { dashboard, login } from '@/routes';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

export default function MainNav({ canRegister = true }: { canRegister?: boolean }) {
    const { auth, currentTeam } = usePage().props;
    const dashboardUrl = currentTeam?.slug ? dashboard(currentTeam.slug) : '/';
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);

    return (
        <nav className="border-b border-[#e3e3e0] bg-white dark:border-[#3E3E3A] dark:bg-[#161615]">
            <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold tracking-tight">ReadBond</div>

                    {/* Desktop Navigation */}
                    <DesktopNav
                        isUserAuthenticated={!!auth.user}
                        dashboardUrl={dashboardUrl}
                        isDropdownOpen={isDesktopDropdownOpen}
                        onToggleDropdown={() => setIsDesktopDropdownOpen(!isDesktopDropdownOpen)}
                    />

                    {/* Mobile Hamburger Button */}
                    <div className="md:hidden flex items-center gap-2">
                        {!auth.user && (
                            <Link
                                href={login()}
                                className="flex items-center justify-center p-2 text-[#EDEDEC] hover:bg-[#f5f5f5] dark:hover:bg-[#262625] rounded-md transition-colors"
                            >
                                <Lock className="h-5 w-5" />
                            </Link>
                        )}
                        <Link
                            href={login()}
                            className="uppercase inline-block rounded-sm border px-5 py-2 text-sm leading-normal text-[#EDEDEC] border-[#3E3E3A] bg-purple-600"
                        >
                            + LOG
                        </Link>
                        <button
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="flex items-center justify-center p-2 text-[#EDEDEC] hover:bg-[#f5f5f5] dark:hover:bg-[#262625] rounded-md transition-colors"
                        >
                            <img src="./images/profile.png" alt="Profile" className="w-6 h-6 rounded-full" />
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Dropdown */}
                <MobileNav
                    isOpen={isMobileOpen}
                    onClose={() => setIsMobileOpen(false)}
                    isUserAuthenticated={!!auth.user}
                    dashboardUrl={dashboardUrl}
                    canRegister={canRegister}
                />
        </div>
    </nav>
    );
}
