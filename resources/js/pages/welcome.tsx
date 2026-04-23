import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth, currentTeam } = usePage().props;
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug) : '/';

    return (
        <>
            <Head title="ReadBond - Connect Through Reading">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                {/* Navigation */}
                <nav className="border-b border-[#e3e3e0] bg-white dark:border-[#3E3E3A] dark:bg-[#161615]">
                    <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="text-2xl font-bold tracking-tight">ReadBond</div>
                            <div className="flex items-center gap-4">
                                {auth.user ? (
                                    <Link
                                        href={dashboardUrl}
                                        className="inline-block  px-5 py-2 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={login()}
                                            className="inline-block rounded-sm border border-[#1b1b18] px-5 py-2 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                        >
                                            Log in
                                        </Link>
                                        {canRegister && (
                                            <Link
                                                href={register()}
                                                className="inline-block rounded-sm border border-[#1b1b18] bg-[#1b1b18] px-5 py-2 text-sm leading-normal text-white hover:border-[#1915014a] dark:border-[#EDEDEC] dark:bg-[#EDEDEC] dark:text-[#1b1b18] dark:hover:border-[#62605b]"
                                            >
                                                Sign up
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>
                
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
        </>
    );
}