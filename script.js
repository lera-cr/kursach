// Темы для каждого класса (исправлено: было "tips", стало "gradeTopics")
const gradeTopics = {
  '5 класс': [
    'Натуральные числа и действия с ними',
    'Обыкновенные и десятичные дроби',
    'Проценты и среднее арифметическое',
    'Углы, площадь и объём фигур',
    'Единицы измерения и перевод величин',
    'Решение текстовых задач'
  ],
  '6 класс': [
    'Делимость, НОД, НОК, признаки делимости',
    'Действия с обыкновенными дробями',
    'Пропорции, масштаб, прямая/обратная зависимость',
    'Положительные и отрицательные числа, модуль',
    'Координатная плоскость, простейшие уравнения',
    'Диаграммы и графики'
  ],
  '7 класс': [
    'Линейная функция и её график',
    'Системы линейных уравнений',
    'Степени с натуральным показателем',
    'Многочлены и формулы сокращённого умножения',
    'Признаки равенства треугольников',
    'Параллельные прямые, углы',
    'Соотношения в треугольнике'
  ],
  '8 класс': [
    'Алгебраические дроби и действия с ними',
    'Квадратные корни и иррациональные числа',
    'Квадратные уравнения, теорема Виета',
    'Неравенства и метод интервалов',
    'Квадратичная функция и её график',
    'Четырёхугольники: свойства и признаки',
    'Площади фигур, теорема Пифагора',
    'Подобие треугольников, векторы'
  ],
 
};



// 2. Клик по карточке класса → заполняем и показываем окно с темами
document.querySelectorAll('.animal-card').forEach(c => {
  c.onclick = e => {
    // Если карточка является ссылкой <a>, просто разрешаем переход
    if (c.tagName === 'A' || c.hasAttribute('href')) return;

    e.preventDefault();
    const t = c.querySelector('h3')?.textContent;
    const m = document.getElementById('topics-modal');
    if (!t || !gradeTopics[t] || !m) return;
    const tl = document.getElementById('modal-title');
    const ls = document.getElementById('modal-list');
    if (tl && ls) {
      tl.textContent = t + ' — темы года';
      ls.innerHTML = gradeTopics[t].map(x => '<li>• ' + x + '</li>').join('');
      m.style.display = 'flex';
    }
  };
});

// 3. Открытие/закрытие окна "Попробовать бесплатно"
const fm = document.getElementById('free-modal');
const ob = document.getElementById('open-free-modal');
const cb1 = document.getElementById('free-modal')?.querySelector('.modal-close');
if (ob && fm) ob.onclick = e => { e.preventDefault(); fm.style.display = 'flex'; };
if (cb1 && fm) cb1.onclick = () => fm.style.display = 'none';

// 4. Закрытие окна тем (крестик)
const tm = document.getElementById('topics-modal');
const cb2 = document.getElementById('topics-modal')?.querySelector('.modal-close');
if (cb2 && tm) cb2.onclick = () => tm.style.display = 'none';

// 5. Закрытие любого окна при клике на затемнённый фон
window.onclick = e => { if (e.target.classList.contains('modal-overlay')) e.target.style.display = 'none'; };

// Подгрузка XML-структуры (демонстрация работы с данными)
fetch('tutors-data.xml')
  .then(r => r.text())
  .then(data => {
    const xml = new DOMParser().parseFromString(data, 'text/xml');
    console.log('✅ XML загружен:', xml.querySelectorAll('course').length + ' учебных программ');
  })
  .catch(() => console.warn('XML не подгружается локально. Запустите через Live Server.'));



