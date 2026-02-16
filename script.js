// Ждём загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    
    // Координаты центра Тюмени
    const tyumenCenter = [57.1522, 65.5272];
    
    // Создаём карту
    const map = L.map('map').setView(tyumenCenter, 12);
    
    // Добавляем тайлы OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Создаём кастомную иконку для маркеров
    const greenIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
    
    // Массив экологических точек
    const ecoPoints = [
        {
            name: 'Гилёвская роща',
            coords: [57.1680, 65.5420],
            description: 'Памятник природы регионального значения. Лесопарк площадью около 200 га.',
            category: 'Парк'
        },
        {
            name: 'Река Тура',
            coords: [57.1530, 65.5340],
            description: 'Основная водная артерия города, приток реки Тобол.',
            category: 'Водоём'
        },
        {
            name: 'Затюменский парк',
            coords: [57.1280, 65.4890],
            description: 'Парк с озёрами и рекреационными зонами.',
            category: 'Парк'
        },
        {
            name: 'Александровский сад',
            coords: [57.1520, 65.5320],
            description: 'Исторический парк в центре города, основан в XIX веке.',
            category: 'Парк'
        },
        {
            name: 'Лесопарк Гагарина',
            coords: [57.1410, 65.5650],
            description: 'Крупный лесопарк с прогулочными зонами.',
            category: 'Парк'
        },
        {
            name: 'Озеро Андреевское',
            coords: [57.0980, 65.3120],
            description: 'Природный водоём, популярное место отдыха.',
            category: 'Водоём'
        }
    ];
    
    // Добавляем маркеры на карту
    ecoPoints.forEach(point => {
        const marker = L.marker(point.coords, {icon: greenIcon}).addTo(map);
        
        // Создаём содержимое попапа
        const popupContent = `
            <div style="min-width: 200px;">
                <h3 style="margin: 0 0 10px 0; color: #11998e;">${point.name}</h3>
                <p style="margin: 0 0 8px 0;"><strong>Категория:</strong> ${point.category}</p>
                <p style="margin: 0;">${point.description}</p>
            </div>
        `;
        
        marker.bindPopup(popupContent);
    });
    
    // Подсчёт и вывод статистики в консоль
    console.log(`Всего отмечено точек: ${ecoPoints.length}`);
    console.log('Карта успешно загружена! 🗺️');
});
