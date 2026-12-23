import {useState} from 'react';
import {formatDate, parseDate, requestJson, today, useList} from './booking.js';

export default function BookingForm({roomId, date}) {
  const rooms = useList('/api/rooms', 'Không thể tải danh sách phòng. Vui lòng thử lại.');
  const [form, setForm] = useState({roomId, title: '', date: formatDate(date || today()), startTime: '09:00', endTime: '10:00'});
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const selectedRoom = rooms.data?.find((room) => String(room.id) === form.roomId)?.id ?? rooms.data?.[0]?.id ?? '';

  const field = (name) => ({
    value: form[name],
    onChange: (event) => {
      const {value} = event.target;
      setForm((current) => ({...current, [name]: value}));
    },
  });

  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) {
      setMessage({error: 'Vui lòng nhập nội dung cuộc họp.'});
      return;
    }
    const bookingDate = parseDate(form.date);
    if (!bookingDate) {
      setMessage({error: 'Vui lòng nhập ngày hợp lệ theo định dạng DD/MM/YYYY.'});
      document.getElementById('booking-date').focus();
      return;
    }
    if (!form.startTime || !form.endTime || form.endTime <= form.startTime) {
      setMessage({error: 'Vui lòng chọn giờ bắt đầu và giờ kết thúc sau giờ bắt đầu.'});
      return;
    }

    setSubmitting(true);
    setMessage(null);
    try {
      await requestJson('/api/bookings', 'Không thể đặt phòng. Vui lòng thử lại.', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...form, roomId: selectedRoom, date: bookingDate}),
      });
      setMessage({success: 'Đã đặt phòng.'});
      setForm((current) => ({...current, title: ''}));
    } catch (error) {
      setMessage({error: error.message});
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>Đặt phòng</h1>
      <form className="booking-form card" onSubmit={submit} noValidate>
        <label>Phòng
          <select {...field('roomId')} value={selectedRoom} required disabled={!rooms.data?.length}>
            {!rooms.data?.length && <option value="">{rooms.loading ? 'Đang tải phòng…' : 'Không có phòng để chọn'}</option>}
            {rooms.data?.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
          </select>
        </label>
        {rooms.error && <p className="error" role="alert">{rooms.error}</p>}
        <label>Nội dung <input {...field('title')} required /></label>
        <label>Ngày
          <input id="booking-date" {...field('date')} placeholder="DD/MM/YYYY" maxLength={10} required />
        </label>
        <div className="form-times">
          <label>Từ <input type="time" {...field('startTime')} required /></label>
          <label>Đến <input type="time" {...field('endTime')} required /></label>
        </div>
        <button className="button primary" disabled={!selectedRoom || submitting}>
          {submitting ? 'Đang đặt phòng…' : 'Đặt phòng'}
        </button>
        {message?.error && <p className="error" role="alert">{message.error}</p>}
        {message?.success && <p role="status">{message.success} <a href="#/lich-cua-toi">Xem Lịch của tôi</a></p>}
      </form>
    </>
  );
}
