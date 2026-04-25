import { Link } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

interface NavLinkProps {
    href: string | Record<string, any>;
    label: string;
    icon?: LucideIcon;
    isButton?: boolean;
    variant?: 'default' | 'primary';
    onClick?: () => void;
}

const baseStyles = "uppercase inline-flex items-center gap-2 px-5 py-2 text-sm leading-normal transition-colors rounded-sm";
const defaultStyles = "text-[#EDEDEC] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:hover:border-[#62605b]";
const primaryStyles = "border bg-purple-600 border-[#3E3E3A] text-[#EDEDEC]";

export default function NavLink({
    href,
    label,
    icon: Icon,
    isButton = false,
    variant = 'default',
    onClick,
}: NavLinkProps) {
    const className = `${baseStyles} ${variant === 'primary' ? primaryStyles : defaultStyles}`;

    if (isButton) {
        return (
            <button onClick={onClick} className={className}>
                {Icon && <Icon className="w-4 h-4" />}
                {label}
            </button>
        );
    }

    return (
        <Link href={href} className={className}>
            {Icon && <Icon className="w-4 h-4" />}
            {label}
        </Link>
    );
}
