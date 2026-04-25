import { useState, useEffect } from 'react';
import BookCard from './BookCard';
import { Loader } from 'lucide-react';

interface Book {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
    ratings_average?: number;
}

export default function PopularBooks() {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPopularBooks = async () => {
            try {
                setLoading(true);
                // Fetch popular books from Open Library API
                const response = await fetch(
                    'https://openlibrary.org/search.json?sort=new&limit=12&has_fulltext=true'
                );
                
                if (!response.ok) {
                    throw new Error('Failed to fetch books');
                }

                const data = await response.json();
                
                const formattedBooks: Book[] = data.docs
                    .filter((book: Book) => book.cover_i) // Only books with covers
                    .slice(0, 12)
                    .map((book: Book) => ({
                        ...book,
                        author_name: book.author_name || ['Unknown Author'],
                    }));

                setBooks(formattedBooks);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch books');
                setBooks([]);
            } finally {
                setLoading(false);
            }
        };

        fetchPopularBooks();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <Loader className="w-8 h-8 text-purple-600 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-12 text-center">
                <p className="text-red-600 dark:text-red-400">{error}</p>
            </div>
        );
    }

    return (
        <section className="py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-[#1b1b18] dark:text-[#EDEDEC] sm:text-4xl">
                        Trending Books
                    </h2>
                    <p className="mt-4 text-lg text-[#706f6c] dark:text-[#A1A09A]">
                        Discover the latest and most popular books from our collection
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {books.map((book) => (
                        <BookCard
                            key={book.key}
                            title={book.title}
                            author={book.author_name?.[0] || 'Unknown Author'}
                            coverUrl={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                            rating={book.ratings_average || 0}
                            bookUrl={`https://openlibrary.org${book.key}`}
                        />
                    ))}
                </div>

                {books.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-[#706f6c] dark:text-[#A1A09A]">
                            No books available at the moment
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
