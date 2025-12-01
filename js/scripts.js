$(document).ready(function() {
    // Открытие модального окна
    $('.callback').click(function(e) {
        e.preventDefault();
        $('#feedback-modal').show();
    });

    // Закрытие модального окна
    $('.close, .modal-overlay').click(function() {
        $('#feedback-modal').hide();
    });

    // Запрет закрытия при клике внутри формы
    $('.modal-content').click(function(e) {
        e.stopPropagation();
    });

    // Отправка формы (заглушка)
    $('form').submit(function(e) {
        e.preventDefault();
        alert('Форма отправлена!');
        $('#feedback-modal').hide();
    });

    // Применение фильтров (заглушка)
    $('.apply-btn').click(function() {
        alert('Фильтры применены!');
    });

    // Сброс фильтров
    $('.reset-btn').click(function() {
        $('.filter-group input[type="checkbox"]').prop('checked', false);
        $('.price-range input').val('');
        alert('Фильтры сброшены!');
    });
});