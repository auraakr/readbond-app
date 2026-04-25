import { Home, BookOpen, Boxes, Users, User, NotepadText, Star, ListTodo, Tag, Trophy, LogOut } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
    label: string;
    href?: string;
    icon: LucideIcon;
    isDivider?: boolean;
}

export const mainNavItems: NavItem[] = [
    { label: 'Home', icon: Home },
    { label: 'Books', icon: BookOpen },
    { label: 'Collection', icon: Boxes },
    { label: 'Clubs', icon: Users },
    { label: 'Friends', icon: Users },
];

export const profileMenuItems: NavItem[] = [
    { label: 'Profile', icon: User },
    { label: 'My Books', icon: BookOpen },
    { label: 'Diary', icon: NotepadText },
    { label: 'Reviews', icon: Star },
    { label: 'Readlist', icon: ListTodo },
    { label: 'Collection', icon: Boxes },
    { label: 'Likes', icon: Star },
    { label: 'Tags', icon: Tag },
    { label: 'My Club', icon: Users },
    { label: 'Challenge', icon: Trophy },
    { label: 'Sign Out', icon: LogOut },
];

export const publicNavItems: NavItem[] = [
    { label: 'Books', icon: BookOpen },
    { label: 'Collection', icon: Boxes },
    { label: 'Clubs', icon: Users },
    { label: 'Friends', icon: Users },
];
