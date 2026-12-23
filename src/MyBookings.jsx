import {useState} from 'react';
import {formatDate, requestJson, useList} from './booking.js';

export default function MyBookings() {
  const bookings = useList('/api/bookings', 'Không thể tải lịch của bạn. Vui lòng thử lại.');
  const [cancelled, setCancelled] = useState({});
  const [pendingId, setPendingId] = useState(null);
  const [message, setMessage] = useState(null);

  async function cancel(booking) {
    if (!window.confirm(`Bạn có muốn hủy lịch “${booking.title}” không?`)) return;
    setPendingId(booking.id);
    setMessage(null);
    try {
      const {id, status} = await requestJson(`/api/bookings/${booking.id}/cancel`, 'Không thể hủy lịch. Vui lòng thử lại.', {method: 'PATCH'});
      setCancelled((current) => ({...current, [id]: status}));
      setMessage({success: `Đã hủy lịch “${booking.title}”.`});
    } catch (error) {
      setMessage({error: error.message});
    } finally {
      setPendingId(null);
    }
  }

  return (
    <>
      <h1>Lịch của tôi</h1>
      {bookings.loading && <p role="status">Đang tải lịch của bạn…</p>}
      {bookings.error && <p className="error" role="alert">{bookings.error}</p>}
      {message?.error && <p className="error" role="alert">{message.error}</p>}
      {message?.success && <p role="status">{message.success}</p>}
      {bookings.data?.length === 0 && <p>Bạn chưa có lịch. <a href="#/phong-hop">Xem phòng họp</a></p>}
      {bookings.data?.length > 0 && (
        <div className="card-grid">
          {bookings.data.map((booking) => {
            const isCancelled = (cancelled[booking.id] ?? booking.status) === 'cancelled';
            return (
              <article className="card" key={booking.id}>
                <h2>{booking.title}</h2>
                <p>{booking.roomName}</p>
                <p><time dateTime={booking.date}>{formatDate(booking.date)}</time> · {booking.startTime}–{booking.endTime}</p>
                <p className={`badge ${isCancelled ? 'cancelled' : 'booked'}`}>{isCancelled ? 'Đã hủy' : 'Đã đặt'}</p>
                {!isCancelled && (
                  <button type="button" className="button outline" onClick={() => cancel(booking)} disabled={pendingId !== null}>
                    {pendingId === booking.id ? 'Đang hủy…' : 'Hủy lịch'}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
