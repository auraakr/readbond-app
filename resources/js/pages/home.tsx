import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/components/main-layout';
import PopularBooks from '@/components/PopularBooks';
import { Sparkles } from 'lucide-react';

export default function Home() {
    return (
        <>
            <Head title="ReadBond - Home">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <MainLayout>
                {/* Hero Section */}
                <div className="relative bg-gradient-to-b from-purple-50 to-white dark:from-[#262625] dark:to-[#161615]">
                    <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center">
                            <div className="flex items-center justify-center gap-2 mb-6">
                                <Sparkles className="w-5 h-5 text-purple-600" />
                                <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">
                                    Welcome Back
                                </span>
                            </div>
                            <h1 className="text-5xl font-bold tracking-tight text-[#1b1b18] dark:text-[#EDEDEC] sm:text-6xl">
                                Your Literary Journey Awaits
                            </h1>
                            <p className="mt-6 text-xl leading-8 text-[#706f6c] dark:text-[#A1A09A]">
                                Discover new books, connect with fellow readers, and share your reading experience with our vibrant community.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-4">
                                <button className="rounded-lg bg-purple-600 px-8 py-3 text-white font-semibold hover:bg-purple-700 transition-colors">
                                    Explore Collections
                                </button>
                                <button className="rounded-lg border-2 border-purple-600 px-8 py-3 text-purple-600 font-semibold hover:bg-purple-50 dark:hover:bg-[#3E3E3A] transition-colors">
                                    Join a Club
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Popular Books Section */}
                <PopularBooks />

                {/* Features Section */}
                <section className="bg-white dark:bg-[#161615] py-16">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="rounded-lg bg-purple-50 dark:bg-[#262625] p-8">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-600">
                                    <span className="text-2xl">📚</span>
                                </div>
                                <h3 className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                    Track Your Reading
                                </h3>
                                <p className="text-[#706f6c] dark:text-[#A1A09A]">
                                    Keep track of books you've read, want to read, and create personalized reading lists.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="rounded-lg bg-purple-50 dark:bg-[#262625] p-8">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-600">
                                    <span className="text-2xl">💬</span>
                                </div>
                                <h3 className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                    Share Reviews
                                </h3>
                                <p className="text-[#706f6c] dark:text-[#A1A09A]">
                                    Write and read reviews from fellow book enthusiasts around the world.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="rounded-lg bg-purple-50 dark:bg-[#262625] p-8">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-600">
                                    <span className="text-2xl">👥</span>
                                </div>
                                <h3 className="text-lg font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                                    Join Clubs
                                </h3>
                                <p className="text-[#706f6c] dark:text-[#A1A09A]">
                                    Connect with book clubs and participate in engaging discussions about your favorite reads.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </MainLayout>
        </>
    );
}
