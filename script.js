// Фильтрация по категориям для каталога
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categorySections = document.querySelectorAll('.category-section');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Обновляем активную кнопку
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Показываем/скрываем категории
                categorySections.forEach(section => {
                    if (category === 'all' || section.id === category) {
                        section.style.display = 'block';
                    } else {
                        section.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Добавляем data-label для мобильной адаптации таблиц
    function setupMobileTables() {
        document.querySelectorAll('.table-row').forEach(row => {
            const headers = Array.from(row.parentElement.querySelector('.table-header').children);
            Array.from(row.children).forEach((cell, index) => {
                if (headers[index]) {
                    cell.setAttribute('data-label', headers[index].textContent);
                }
            });
        });
    }
    
    setupMobileTables();
    
    // Перестраиваем таблицы при изменении размера окна
    window.addEventListener('resize', setupMobileTables);
    
    // Улучшения для touch-устройств
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Увеличиваем зону клика для фильтров на мобильных
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.style.minHeight = '44px';
            btn.style.minWidth = '44px';
        });
    }
});