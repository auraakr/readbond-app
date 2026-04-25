import { ReactNode } from 'react';
import MainNav from './main-nav';

export default function MainLayout({
    children,
    canRegister = true,
}: {
    children: ReactNode;
    canRegister?: boolean;
}) {
    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
            <MainNav canRegister={canRegister} />

            {/* Content */}
            {children}

            {/* Footer */}
            <footer className="border-t border-[#e3e3e0] bg-white py-12 dark:border-[#3E3E3A] dark:bg-[#161615]">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
                        <div>
                            <h3 className="mb-4 font-semibold">Product</h3>
                            <ul className="space-y-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Features</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Teams</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Pricing</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Community</h3>
                            <ul className="space-y-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Blog</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Forum</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Events</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Company</h3>
                            <ul className="space-y-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">About</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Contact</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-4 font-semibold">Legal</h3>
                            <ul className="space-y-2 text-sm text-[#706f6c] dark:text-[#A1A09A]">
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Privacy</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Terms</a></li>
                                <li><a href="#" className="hover:text-[#1b1b18] dark:hover:text-[#EDEDEC]">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t border-[#e3e3e0] pt-8 text-center text-sm text-[#706f6c] dark:border-[#3E3E3A] dark:text-[#A1A09A]">
                        <p>&copy; 2026 ReadBond. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
