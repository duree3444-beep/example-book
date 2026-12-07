import books from '@/data/books';

// GET /api/books          → 전체 책
// GET /api/books?genre=it → IT 책만
export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');

  const result = genre ? books.filter((book) => book.genre === genre) : books;

  return Response.json(result);
}
