export default function BookCard({
  title,
  author,
  rating = 0,
  isRead = false,
  isBest = false,
  onToggle,
}) {
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <div className="book-card">
      <h3>
        {title}
        {isBest && <span className="best">BEST</span>}
      </h3>
      <p className="author">{author}</p>
      <p className="stars">{stars}</p>
      <button
        className={isRead ? 'read-btn done' : 'read-btn'}
        onClick={onToggle}
      >
        {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
      </button>
    </div>
  );
}
