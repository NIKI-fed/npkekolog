// ============================================
// РЕНДЕР КАРТОЧЕК КЕЙСОВ (СЛУЧАЙНЫЕ 3 ШТУКИ) и прокрутка
// ============================================

import { cases } from '../data/cases.js';
import { initCaseSliders } from './cases-slider.js';

function renderCases() {
    const container = document.getElementById('casesGrid');
    if (!container) return;

    const shuffled = [...cases].sort(() => Math.random() - 0.5);
    const randomCases = shuffled.slice(0, 3);

    const cardsHTML = randomCases.map((item, index) => `
        <div class="case-card">
            <div class="case-card__image">
                <div class="case-card__slider" data-slider="${index}">
                    ${item.images.map((img, i) => `
                        <div class="case-card__slide ${i === 0 ? 'active' : ''}">
                            <img src="${img}" alt="${item.object} — фото ${i + 1}">
                        </div>
                    `).join('')}
                </div>
                ${item.images.length > 1 ? `
                    <button class="case-card__arrow case-card__arrow--prev" data-slider-prev="${index}">‹</button>
                    <button class="case-card__arrow case-card__arrow--next" data-slider-next="${index}">›</button>
                ` : ''}
            </div>
            <div class="case-card__content">
                <div class="case-card__object">${item.object}</div>
                <div class="case-card__location">${item.location}</div>
                <div class="case-card__power">
                    <span>${item.power}</span> ${item.powerDesc}<br>
                    ${item.equipment}
                </div>
                <div class="case-card__year">Год запуска: ${item.year}</div>
            </div>
        </div>
    `).join('');

    container.innerHTML = cardsHTML;
    
    // Инициализация слайдеров после рендера
    initCaseSliders();
}

document.addEventListener('DOMContentLoaded', renderCases);


// // ============================================
// // РЕНДЕР КАРТОЧЕК КЕЙСОВ (СЛУЧАЙНЫЕ 3 ШТУКИ)
// // ============================================

// import { cases } from '../data/cases.js';

// function renderCases() {
//     const container = document.getElementById('casesGrid');
//     if (!container) return;

//     // Перемешиваем массив и берём первые 3
//     const shuffled = [...cases].sort(() => Math.random() - 0.5);
//     const randomCases = shuffled.slice(0, 3);

//     const cardsHTML = randomCases.map(item => `
//         <div class="case-card">
//             <div class="case-card__image">
//                 <img src="${item.images[0]}" alt="${item.object}">
//             </div>
//             <div class="case-card__content">
//                 <div class="case-card__object">${item.object}</div>
//                 <div class="case-card__location">${item.location}</div>
//                 <div class="case-card__power">
//                     <span>${item.power}</span> ${item.powerDesc}<br>
//                     ${item.equipment}
//                 </div>
//                 <div class="case-card__year">Год запуска: ${item.year}</div>
//             </div>
//         </div>
//     `).join('');

//     container.innerHTML = cardsHTML;
// }

// // Автоматический запуск после загрузки DOM
// document.addEventListener('DOMContentLoaded', renderCases);