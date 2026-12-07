import Link from 'next/link';

export default function BookCard({
  id,
  title,
  author,
  rating = 0,
  isRead = false,
  isBest = false,
  isCustom = false,
  onToggleRead,
  onChangeRating,
  onRemove,
}) {
  return (
    <div className="book-card">
      <h3>
        {/* 직접 추가한 책은 서버에 없으므로 상세 링크를 걸지 않는다 */}
        {isCustom ? title : <Link href={`/books/${id}`}>{title}</Link>}
        {isCustom && <span className="custom">내가 추가</span>}
        {isBest && <span className="best">BEST</span>}
      </h3>
      <p className="author">{author}</p>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            className="star-btn"
            aria-label={`별점 ${n}점`}
            onClick={() => onChangeRating(id, n)}
          >
            {n <= rating ? '★' : '☆'}
          </button>
        ))}
      </div>
      <div className="card-actions">
        <button
          className={isRead ? 'read-btn done' : 'read-btn'}
          onClick={() => onToggleRead(id)}
        >
          {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <button className="read-btn" onClick={() => onRemove(id)}>삭제</button>
      </div>
    </div>
  );
}
