// Ждем, пока страница загрузится
document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    
    // 1. Проверяем, сохранена ли тема в localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateButtonText(savedTheme, themeBtn);

    // 2. Обработчик клика по кнопке
    themeBtn.addEventListener('click', () => {
        let currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Применяем новую тему
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme); // Сохраняем выбор
        updateButtonText(newTheme, themeBtn);
    });
});

// Вспомогательная функция для смены текста на кнопке
function updateButtonText(theme, button) {
    if (theme === 'dark') {
        button.innerHTML = '☀️ Светлая тема';
    } else {
        button.innerHTML = '🌙 Тёмная тема';
    }
}