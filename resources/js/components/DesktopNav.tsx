import { Link } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import { mainNavItems, publicNavItems } from '@/constants/navItems';
import NavLink from './NavLink';
import ProfileDropdown from './ProfileDropdown';
import { login } from '@/routes';

interface DesktopNavProps {
    isUserAuthenticated: boolean;
    dashboardUrl: string | Record<string, any>;
    isDropdownOpen: boolean;
    onToggleDropdown: () => void;
}

export default function DesktopNav({
    isUserAuthenticated,
    dashboardUrl,
    isDropdownOpen,
    onToggleDropdown,
}: DesktopNavProps) {
    const navItems = isUserAuthenticated ? mainNavItems : publicNavItems;

    return (
        <div className="hidden md:flex items-center gap-2">
            {isUserAuthenticated ? (
                <>
                    {navItems.map(({ label, href = dashboardUrl, icon }) => (
                        <NavLink key={label} href={href} label={label} icon={icon} />
                    ))}
                    <NavLink
                        href={login()}
                        label="+ LOG"
                        variant="primary"
                    />
                    <ProfileDropdown
                        isOpen={isDropdownOpen}
                        onToggle={onToggleDropdown}
                        dashboardUrl={dashboardUrl}
                    />
                </>
            ) : (
                <>
                    {navItems.map(({ label, href = dashboardUrl, icon }) => (
                        <NavLink key={label} href={href} label={label} icon={icon} />
                    ))}
                    <NavLink
                        href={login()}
                        label="Sign in"
                        icon={Lock}
                    />
                </>
            )}
        </div>
    );
}
