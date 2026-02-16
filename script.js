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
    
    // Создаём кастомные иконки для разных категорий
    const greenIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
    
    const blueIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
    
    const yellowIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png',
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
            coords: [57.1260, 65.6311],
            description: 'Памятник природы регионального значения. Лесопарк площадью около 200 га.',
            category: 'Лесопарк'
        },
        {
            name: 'Река Тура (набережная)',
            coords: [57.1611, 65.5321],
            description: 'Основная водная артерия города, приток реки Тобол.',
            category: 'Водоём'
        },
        {
            name: 'Затюменский парк',
            coords: [57.1634, 65.4601],
            description: 'Большой парк с озёрами, прогулочными зонами и спортивными площадками.',
            category: 'Парк'
        },
        {
            name: 'Александровский сад',
            coords: [57.0929, 65.3401],
            description: 'Исторический парк в центре города, основан в 1851 году.',
            category: 'Парк'
        },
        {
            name: 'Цветной бульвар',
            coords: [57.1511, 65.5377],
            description: 'Популярная пешеходная зона с фонтанами и клумбами.',
            category: 'Парк'
        },
        {
            name: 'Парк Победы',
            coords: [57.1222, 65.5574],
            description: 'Мемориальный парк с памятниками и аллеями.',
            category: 'Парк'
        },
        {
            name: 'Комсомольский сквер',
            coords: [57.1382, 65.5243],
            description: 'Небольшой сквер в центре с детской площадкой.',
            category: 'Сквер'
        },
        {
            name: 'Озеро Андреевское',
            coords: [57.0468, 65.7787],
            description: 'Природный водоём, популярное место для отдыха и рыбалки.',
            category: 'Водоём'
        }
    ];
    
    // Добавляем маркеры на карту с разными иконками
    ecoPoints.forEach(function(point) {
        // Выбираем иконку в зависимости от категории
        let icon;
        if (point.category === 'Водоём') {
            icon = blueIcon;
        } else if (point.category === 'Сквер') {
            icon = yellowIcon;
        } else {
            icon = greenIcon; // Парки и лесопарки
        }
        
        const marker = L.marker(point.coords, {icon: icon}).addTo(map);
        
        // Создаём содержимое попапа
        const popupContent = '<div style="min-width: 200px;">' +
            '<h3 style="margin: 0 0 10px 0; color: #11998e;">' + point.name + '</h3>' +
            '<p style="margin: 0 0 8px 0;"><strong>Категория:</strong> ' + point.category + '</p>' +
            '<p style="margin: 0;">' + point.description + '</p>' +
            '</div>';
        
        marker.bindPopup(popupContent);
    });
    
    // Статистика
    console.log('Всего отмечено точек: ' + ecoPoints.length);
    console.log('Карта успешно загружена! 🗺️');
});
