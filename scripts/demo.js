/**
 * BizBoostAI — AI Demo
 */
(function () {
  'use strict';
  const templates = {
    coffee: {
      ad: '☕ Утро начинается с аромата!\nСвежий капучино + десерт −50% только сегодня.\nЗаходи в нашу кофейню в Шымкенте — студентам скидка 15%.',
      plan: 'Пн: Reels\nВт: Stories\nСр: Пост\nЧт: Акция\nПт: TikTok\nСб-Вс: Live',
      promo: '«Студенческий час» — скидка 20% по студенческому.',
      tags: '#Шымкент #Кофейня #Казахстан'
    },
    default: {
      ad: '🚀 Ваш бизнес заслуживает роста!\nНачните с бесплатного теста BizBoostAI.',
      plan: 'Неделя 1: бренд\nНеделя 2: контент\nНеделя 3: акции\nНеделя 4: ретаргетинг',
      promo: 'Первым 50 клиентам — скидка 10%.',
      tags: '#БизнесКазахстан #AI #Маркетинг'
    }
  };
  function detect(p) {
    p = (p || '').toLowerCase();
    if (p.includes('кофе') || p.includes('coffee')) return 'coffee';
    return 'default';
  }
  function typeText(el, text, speed) {
    return new Promise(function (resolve) {
      el.textContent = '';
      var i = 0;
      var t = setInterval(function () {
        if (i < text.length) el.textContent += text[i++];
        else { clearInterval(t); resolve(); }
      }, speed || 12);
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('generateBtn');
    var input = document.getElementById('businessInput');
    var loading = document.getElementById('loading');
    var result = document.getElementById('result');
    if (!btn || !input) return;
    btn.addEventListener('click', async function () {
      var prompt = input.value.trim();
      if (!prompt) { input.focus(); return; }
      if (result) result.classList.add('hidden');
      if (loading) loading.classList.remove('hidden');
      btn.disabled = true;
      await new Promise(function (r) { setTimeout(r, 1500); });
      if (loading) loading.classList.add('hidden');
      if (result) result.classList.remove('hidden');
      var data = templates[detect(prompt)];
      var ad = document.getElementById('adText');
      var plan = document.getElementById('contentPlan');
      var promo = document.getElementById('promoIdea');
      var tags = document.getElementById('hashtags');
      if (ad) await typeText(ad, data.ad);
      if (plan) await typeText(plan, data.plan, 8);
      if (promo) await typeText(promo, data.promo, 10);
      if (tags) await typeText(tags, data.tags, 15);
      btn.disabled = false;
    });
  });
})();
