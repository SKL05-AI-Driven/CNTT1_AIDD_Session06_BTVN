import {parseDate, useList} from './booking.js';

export default function Rooms({dateText, onDateChange}) {
  const date = parseDate(dateText);
  const rooms = useList(date ? `/api/rooms?date=${date}` : null, 'Không thể tải danh sách phòng. Vui lòng thử lại.');

  return (
    <>
      <h1>Phòng họp</h1>
      <label className="room-date">Ngày:
        <input value={dateText} onChange={(event) => onDateChange(event.target.value)}
          placeholder="DD/MM/YYYY" maxLength={10} aria-invalid={!date}
          aria-describedby={!date ? 'room-date-hint' : undefined} />
      </label>
      {!date && <p id="room-date-hint">Nhập ngày hợp lệ theo định dạng DD/MM/YYYY để xem phòng.</p>}
      {rooms.loading && <p role="status">Đang tải danh sách phòng…</p>}
      {rooms.error && <p className="error" role="alert">{rooms.error}</p>}
      {rooms.data?.length === 0 && <p>Chưa có phòng họp trong danh sách.</p>}
      {rooms.data?.length > 0 && (
        <div className="card-grid">
          {rooms.data.map((room) => (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {room.bookings.length ? (
                <ul className="room-times" aria-label="Khung giờ đã đặt">
                  {room.bookings.map(({startTime, endTime}) => (
                    <li key={`${startTime}-${endTime}`}>{startTime}–{endTime} đã đặt</li>
                  ))}
                </ul>
              ) : <p>Còn trống cả ngày</p>}
              <a className="button primary" href={`#/dat-phong?${new URLSearchParams({roomId: room.id, date})}`}>
                Đặt phòng này
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
