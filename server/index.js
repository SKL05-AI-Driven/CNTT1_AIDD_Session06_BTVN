import {createServer} from 'node:http';
import {db} from './db.js';

const owner = 'Nam';
const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const rooms = db.prepare('SELECT id, name, capacity FROM rooms ORDER BY id');
const occupiedSlots = db.prepare(`
  SELECT room_id AS roomId, start_time AS startTime, end_time AS endTime
  FROM bookings WHERE date = ? AND status = 'booked' ORDER BY start_time, end_time
`);
const myBookings = db.prepare(`
  SELECT b.id, r.name AS roomName, b.title, b.date, b.start_time AS startTime, b.end_time AS endTime, b.status
  FROM bookings b JOIN rooms r ON r.id = b.room_id
  WHERE b.owner = ? ORDER BY b.date DESC, b.start_time DESC, b.id DESC
`);
const cancelBooking = db.prepare(`UPDATE bookings SET status = 'cancelled' WHERE id = ? AND owner = ?`);
const findRoom = db.prepare('SELECT id FROM rooms WHERE id = ?');
const findClash = db.prepare(`
  SELECT id FROM bookings
  WHERE room_id = ? AND date = ? AND status = 'booked' AND start_time < ? AND end_time > ?
`);
const insertBooking = db.prepare(`
  INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)
`);

function send(response, status, body) {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store'});
  response.end(JSON.stringify(body));
}

function isValidDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

async function handle(request, response) {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const date = url.searchParams.get('date');
    if (date === null) return send(response, 200, rooms.all());
    if (!isValidDate(date)) return send(response, 400, {error: 'Ngày xem phòng không hợp lệ.'});

    const slotsByRoom = new Map();
    for (const {roomId, startTime, endTime} of occupiedSlots.all(date)) {
      if (!slotsByRoom.has(roomId)) slotsByRoom.set(roomId, []);
      slotsByRoom.get(roomId).push({startTime, endTime});
    }
    return send(response, 200, rooms.all().map((room) => ({...room, bookings: slotsByRoom.get(room.id) ?? []})));
  }

  if (url.pathname === '/api/bookings' && request.method === 'GET') {
    return send(response, 200, myBookings.all(owner));
  }

  const cancelMatch = url.pathname.match(/^\/api\/bookings\/([1-9]\d*)\/cancel$/);
  if (cancelMatch && request.method === 'PATCH') {
    const id = Number(cancelMatch[1]);
    if (!Number.isSafeInteger(id) || cancelBooking.run(id, owner).changes === 0) {
      return send(response, 404, {error: 'Không tìm thấy lịch của bạn.'});
    }
    return send(response, 200, {id, status: 'cancelled'});
  }

  if (url.pathname === '/api/bookings' && request.method === 'POST') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    let input;
    try {
      input = JSON.parse(raw);
    } catch {
      return send(response, 400, {error: 'Dữ liệu đặt phòng không hợp lệ.'});
    }
    const {roomId, title, date, startTime, endTime} = input ?? {};
    const selectedRoom = typeof roomId === 'string' && /^\d+$/.test(roomId) ? Number(roomId) : roomId;
    if (!Number.isSafeInteger(selectedRoom) || !findRoom.get(selectedRoom)) {
      return send(response, 400, {error: 'Vui lòng chọn một phòng có trong danh sách.'});
    }
    if (typeof title !== 'string' || !title.trim() || !isValidDate(date) ||
        typeof startTime !== 'string' || typeof endTime !== 'string' ||
        !timePattern.test(startTime) || !timePattern.test(endTime) || endTime <= startTime) {
      return send(response, 400, {error: 'Vui lòng nhập nội dung, ngày và khung giờ hợp lệ.'});
    }
    if (findClash.get(selectedRoom, date, endTime, startTime)) {
      return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này.'});
    }
    insertBooking.run(selectedRoom, owner, title.trim(), date, startTime, endTime);
    return send(response, 201, {ok: true});
  }

  return send(response, 404, {error: 'Không tìm thấy.'});
}

createServer((request, response) => {
  handle(request, response).catch((error) => {
    console.error(error);
    if (!response.headersSent) send(response, 500, {error: 'Không thể xử lý yêu cầu. Vui lòng thử lại.'});
  });
}).listen(5191, () => console.log('API: http://localhost:5191'));
