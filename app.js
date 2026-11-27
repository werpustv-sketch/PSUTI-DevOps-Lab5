// Наш виртуальный список бронирований (вместо базы данных)
let mockBookings = [
    { id: 1, eventName: "Концерт (Тестовое)" },
    { id: 2, eventName: "Выставка (Тестовое)" }
];

const API_URL = '/api/v1';

async function loadBookings() {
    const list = document.getElementById('bookingsList');
    list.innerHTML = '<li>Загрузка...</li>';
    
    // Имитируем задержку сети
    setTimeout(() => {
        list.innerHTML = '';
        if (mockBookings.length === 0) {
            list.innerHTML = '<li>Нет активных бронирований</li>';
            return;
        }
        
        mockBookings.forEach(booking => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${booking.eventName}</span>
                <button class="btn-cancel" onclick="cancelBooking(${booking.id})">Отменить</button>
            `;
            list.appendChild(li);
        });
    }, 500); 
}

async function createBooking() {
    const nameInput = document.getElementById('eventName');
    const name = nameInput.value.trim();
    
    if (!name) return alert('Введите название события');

    const newBooking = {
        id: Date.now(), 
        eventName: name
    };
    
    mockBookings.push(newBooking);
    
    nameInput.value = '';
    alert(`Событие "${name}" успешно добавлено!`);
    loadBookings();
}

function cancelBooking(id) {
    const bookingToCancel = mockBookings.find(b => b.id === id);
    
    if (!bookingToCancel) return;

    mockBookings = mockBookings.filter(b => b.id !== id);
    
    alert(`Результат отмены: Событие "${bookingToCancel.eventName}" успешно отменено!`);
    
    loadBookings();
}

window.onload = loadBookings;