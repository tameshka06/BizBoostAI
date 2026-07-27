/**
 * BizBoostAI — AI Demo (fake AI, realistic UI)
 */
(function () {
  'use strict';

  const templates = {
    coffee: {
      ad: '☕ Утро начинается с аромата!\nСвежий капучино + десерт −50% только сегодня.\nЗаходи в нашу кофейню в Шымкенте — студентам скидка 15%.\n#КофеШымкент #Студентам',
      plan: 'Пн: Reels «как готовят капучино»\nВт: Stories с отзывами\nСр: Пост про атмосферу\nЧт: Акция «2=1»\nПт: TikTok trend\nСб-Вс: Live из кофейни',
      promo: '«Студенческий час» — с 14:00 до 16:00 скидка 20% по студенческому билету + бесплатный Wi-Fi и розетки.',
      tags: '#Шымкент #Кофейня #Капучино #Студентам #Акция #Казахстан #Кофе'
    },
    default: {
      ad: '🚀 Ваш бизнес заслуживает роста!\nПривлекайте клиентов с помощью точечной рекламы и контента, созданного под аудиторию Казахстана.\nНачните с бесплатного теста BizBoostAI.',
      plan: 'Неделя 1: знакомство с брендом\nНеделя 2: полезный контент + CTA\nНеделя 3: акции и соцдоказательства\nНеделя 4: ретаргетинг и отзывы',
      promo: 'Первым 50 клиентам — бонус или скидка 10% при подписке на Instagram + Telegram.',
      tags: '#БизнесКазахстан #Маркетинг #AI #Реклама #Контент #Стартап'
    }
  };

  function detect(prompt) {
    const p = prompt.toLowerCase();
    if (p.includes('кофе') || p.includes('кофейн') || p.includes('coffee') || p.includes('қаһве')) return 'coffee';
    return 'default';
  }

  function typeText(el, text, speed) {
    return new Promise(resolve => {
      el.textContent = '';
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          el.textContent += text[i++];
        } else {
          clearInterval(timer);
          resolve();
        }
      }, speed || 12);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('generateBtn');
    const input = document.getElementById('businessInput');
    const loading = document.getElementById('loading');
    const result = document.getElementById('result');
    if (!btn || !input) return;

    btn.addEventListener('click', async () => {
      const prompt = input.value.trim();
      if (!prompt) {
        input.focus();
        input.style.borderColor = '#F87171';
        setTimeout(() => { input.style.borderColor = ''; }, 1500);
        return;
      }

      result.classList.add('hidden');
      loading.classList.remove('hidden');
      btn.disabled = true;

      await new Promise(r => setTimeout(r, 1800 + Math.random() * 1000));

      loading.classList.add('hidden');
      result.classList.remove('hidden');

      const key = detect(prompt);
      const data = templates[key];

      const adEl = document.getElementById('adText');
      const planEl = document.getElementById('contentPlan');
      const promoEl = document.getElementById('promoIdea');
      const tagsEl = document.getElementById('hashtags');

      if (adEl) await typeText(adEl, data.ad);
      if (planEl) await typeText(planEl, data.plan, 8);
      if (promoEl) await typeText(promoEl, data.promo, 10);
      if (tagsEl) await typeText(tagsEl, data.tags, 15);

      btn.disabled = false;
    });
  });
})();
