import { Head } from '@inertiajs/react';
import MainLayout from '@/components/main-layout';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    return (
        <>
            <Head title="ReadBond - Connect Through Reading">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <MainLayout canRegister={canRegister}>
                <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-[#1b1b18] dark:text-[#EDEDEC] sm:text-6xl">
                            Connect Through Reading
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-[#706f6c] dark:text-[#A1A09A]">
                            ReadBond is a social platform that connects readers through shared literary experiences. Join us to discover, discuss, and bond over your favorite books.
                        </p>
                    </div>
                </div>
            </MainLayout>
        </>
    );
}