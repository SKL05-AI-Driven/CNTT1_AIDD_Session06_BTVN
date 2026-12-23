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

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [roomDate, setRoomDate] = useState(() => formatDate(today()));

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
        {page === '/phong-hop' && <Rooms dateText={roomDate} onDateChange={setRoomDate} />}
        {page === '/lich-cua-toi' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
