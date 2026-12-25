// Склад Forma 3D в Ташкенте — ЕДИНСТВЕННОЕ место, где задаётся наличие.
//
// Что есть в этом списке → на сайте «В наличии в Ташкенте», можно положить в корзину.
// Всё, чего здесь нет → «Под заказ · 2–3 недели», заказ через Telegram.
//
// qty   — сколько штук можно продать (на сайте число не показывается, это лимит корзины).
// price — цена в сумах; null = «Цена по запросу».
// Чтобы товар закончился — поставьте qty: 0 (строку не удаляйте: из неё берётся цена).
//
// 25.12.2026: всё распродано, новая партия едет (сообщил владелец) — у всех qty: 0.
// Пока нигде нет остатка, карточки показывают «Нет в наличии», а сайт сам убирает обещания
// «в наличии» и «доставим сегодня». Партия пришла → впишите qty, и прежние тексты вернутся сами.
//
// Обновлено 29.10.2026. Цены JD — фактически заплаченные за штуку (с учётом скидки за количество;
// в накладной №3562412008312990 цены до скидки).
// Себестоимость = цена JD × 1.1 × 1 690 сум/¥ + доставка (~48 000 сум/кг пластика, ~12 000 за хотэнд).
// Пластик: ~35% наценки, но не ниже рынка. Хотэнды: конкурентов нет — чуть ниже европейской розницы.

export const ORDER_LEAD_TIME = {ru: '2–3 недели', uz: '2–3 hafta'};

export const STOCK: Record<string, {qty: number; price: number | null}> = {
  'petg-basic-gray-spool': {qty: 0, price: 175000}, // было 30 шт.; JD ¥35 → себест. ~113 000; рынок: OLX 180 000
  'petg-basic-black-spool': {qty: 0, price: 175000}, // было 10 шт.; JD ¥35 → себест. ~113 000; рынок: OLX 180 000
  'asa-black-spool': {qty: 0, price: 299000}, // было 50 шт.; JD ¥68 → себест. ~175 000; 15.12 владелец: 299 000 (bambu.uz от 390 000)
  'paht-cf-black-spool': {qty: 0, price: 1290000}, // было 5 шт.; JD ¥538 → себест. ~1 050 000
  'hotend-h2-04-hardened': {qty: 0, price: 379000}, // было 4 шт.; JD ¥90 → себест. ~179 000; Европа ~390 000
  'hotend-h2-06-hardened': {qty: 0, price: 379000}, // было 4 шт.; JD ¥90 → себест. ~179 000; Европа ~390 000
};

// Едет в Ташкент — на сайте «В пути», можно забронировать через Telegram.
// Сюда вписывать только то, что назвал владелец. qty — сколько едет (на сайте не показывается).
// eta — дата прихода, только если владелец в ней уверен, например {ru: '10 января', uz: '10-yanvar'}.
// price — если цены нет в STOCK и в прайсе ниже. Партия пришла → перенести в STOCK и удалить отсюда.
export const IN_TRANSIT: Record<string, {qty: number; price?: number; eta?: {ru: string; uz: string}}> = {
  // Заказ 1912202601 (список владельца, 25.12.2026); дата прихода не названа.
  'asa-white-spool': {qty: 50},
  'asa-gray-spool': {qty: 150}, // карточка создана 25.12.2026, цена 299 000 утверждена владельцем
  'asa-blue-spool': {qty: 100}, // то же
  'petg-basic-black-spool': {qty: 20},
  'tpu-95a-hf-black-spool': {qty: 2},
  'pla-matte-black-spool': {qty: 8}, // Charcoal 11101, на катушке (подтвердил владелец)
  'pla-basic-blue': {qty: 10}, // рефилл, без катушки (подтвердил владелец)
  'pet-cf-request-spool': {qty: 2},
  'hotend-h2-04-hardened': {qty: 10},
  'textured-plate': {qty: 6},
};

/** Есть ли на складе хоть один товар. false → по всему сайту тексты «распродано, партия в пути». */
export const ANY_IN_STOCK = Object.values(STOCK).some((s) => s.qty > 0);

// Цены «под заказ» (товара нет на складе) — по рынку, утверждено владельцем 15.12.2026.
// Пластик — по прайсу bambu.uz на 15.12 (рефилл / катушка); хотэнды 199 000 и Textured PEI 249 000 —
// чуть выше распродаж Ozon (доставка 7–14 дней); AMS — как у bambu.uz.
// Чего здесь нет — «от 200 000 сум» или «Цена по запросу» (см. FROM_PRICE / NO_FROM_PRICE в catalog.ts).
export const ORDER_PRICE_BY_MATERIAL: Record<string, {spool: number; refill?: number}> = {
  'PLA Basic': {spool: 180000, refill: 170000},
  'PLA Matte': {spool: 205000, refill: 195000},
  'PETG HF': {spool: 180000, refill: 170000},
  'PETG Basic': {spool: 180000, refill: 170000},
  ABS: {spool: 220000},
  ASA: {spool: 299000},
  'TPU 95A HF': {spool: 350000},
  'PLA-CF': {spool: 350000},
  'PETG-CF': {spool: 410000},
  PC: {spool: 400000},
  'PLA Silk': {spool: 255000},
  'PLA Metal': {spool: 260000},
  'PLA Sparkle': {spool: 330000},
  'PLA Wood': {spool: 330000},
  'PLA Glow': {spool: 330000},
};

const HOTEND_PRICE = 199000;
export const ORDER_PRICE_BY_ID: Record<string, number> = {
  'ams-lite': 3650000,
  'ams-2-pro': 5100000,
  'ams-ht': 2890000,
  'textured-plate': 249000,
  'textured-plate-180': 249000, // A1 mini, 15.12 владелец
  ...Object.fromEntries(
    ['hotend-a1-02', 'hotend-a1-04-hardened', 'hotend-a1-04-steel', 'hotend-a1-06', 'hotend-p1-02', 'hotend-p1-04', 'hotend-p1-04-hardened', 'hotend-p1-06', 'hotend-x1-04', 'hotend-x1-04-hardened', 'hotend-x1-06', 'hotend-x1c'].map((id) => [id, HOTEND_PRICE]),
  ),
};
