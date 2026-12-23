import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import {formatDate, parseDate, today} from './booking.js';
import './styles.css';

const pages = {
  '/dat-phong': 'Đặt phòng',
  '/phong-hop': 'Phòng họp',
  '/lich-cua-toi': 'Lịch của tôi',
};

const roomDateKey = 'meeting-room:room-date';

function initialRoomDate() {
  try {
    const stored = sessionStorage.getItem(roomDateKey);
    if (stored && parseDate(formatDate(stored))) return formatDate(stored);
  } catch {
    // Nếu trình duyệt chặn lưu trữ, vẫn cho xem phòng theo ngày hôm nay.
  }
  return formatDate(today());
}

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [roomDate, setRoomDate] = useState(initialRoomDate);

  function changeRoomDate(value) {
    setRoomDate(value);
    const date = parseDate(value);
    if (!date) return;
    try {
      sessionStorage.setItem(roomDateKey, date);
    } catch {
      // Ngày vẫn đổi được trong giao diện nếu không thể lưu qua lần tải lại.
    }
  }

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [path, query] = hash.slice(1).split('?');
  const page = Object.hasOwn(pages, path) ? path : '/dat-phong';
  const params = new URLSearchParams(query);
  const date = params.get('date');
  const bookingDate = date && parseDate(formatDate(date));

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="site-name" href="#/dat-phong">Đặt phòng họp</a>
          <nav aria-label="Điều hướng chính">
            {Object.entries(pages).map(([href, label]) => (
              <a key={href} href={`#${href}`} aria-current={page === href ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        {page === '/dat-phong' && <BookingForm key={hash} roomId={params.get('roomId') ?? ''} date={bookingDate} />}
        {page === '/phong-hop' && <Rooms dateText={roomDate} onDateChange={changeRoomDate} />}
        {page === '/lich-cua-toi' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
