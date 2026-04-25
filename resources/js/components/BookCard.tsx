import { Star } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface BookCardProps {
    title: string;
    author: string;
    coverUrl: string;
    rating?: number;
    bookUrl?: string;
}

export default function BookCard({
    title,
    author,
    coverUrl,
    rating = 0,
    bookUrl,
}: BookCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-lg bg-white dark:bg-[#262625] shadow-md hover:shadow-lg transition-shadow">
            {/* Cover Image */}
            <div className="relative h-64 overflow-hidden bg-gray-200 dark:bg-[#3E3E3A]">
                <img
                    src={coverUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {rating > 0 && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-md text-sm font-semibold flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        {rating.toFixed(1)}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-semibold text-[#1b1b18] dark:text-[#EDEDEC] line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-[#706f6c] dark:text-[#A1A09A] mt-1 line-clamp-1">
                    {author}
                </p>

                {/* Action Button */}
                <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-md text-sm font-medium transition-colors">
                    Add to List
                </button>
            </div>
        </div>
    );
}
