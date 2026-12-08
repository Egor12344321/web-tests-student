import { test, expect } from '../../fixtures/recentlyViewed.fixture.js';
import { RecentlyViewedPage } from '../../pages/recentlyViewedPage.js';

const historyLimit = 5;
const newestFirst = 'Сначала новые';
const oldestFirst = 'Сначала старые';

test.beforeEach(async ({ context }) => {
  // Гостевые сценарии меняют историю только внутри изолированного браузера.
  await context.route('**/api/v1/recently-viewed', route => {
    return route.request().method() === 'GET' ? route.continue() : route.abort();
  });
});

test('U-01. Гость видит пять последних просмотров, сортирует и очищает историю', async ({
  page, testAdvertisements,
}) => {
  test.setTimeout(60_000);
  const history = new RecentlyViewedPage(page);
  const advertisements = await testAdvertisements.create(historyLimit + 1);
  const expectedOldestFirst = advertisements.slice(-historyLimit).map(({ title }) => title);

  await test.step('Проверяем, что гостевая история изначально пуста', async () => {
    await history.open();
    await expect(history.heading).toBeVisible();
    await expect(history.cards).toHaveCount(0);
    await expect(history.clearButton).toBeDisabled();
  });

  await test.step('Просматриваем шесть объявлений и проверяем состав и порядок истории', async () => {
    for (const { id } of advertisements) {
      await history.viewAdvertisement(id);
    }
    await history.openFromHeader();
    await expect(history.clearButton).toBeEnabled();

    await history.selectSort(newestFirst);
    await expect(history.sortButton).toHaveText(newestFirst);
    await expect(history.cardTitles).toHaveText([...expectedOldestFirst].reverse());

    await history.selectSort(oldestFirst);
    await expect(history.sortButton).toHaveText(oldestFirst);
    await expect(history.cardTitles).toHaveText(expectedOldestFirst);
  });

  await test.step('Очищаем историю и проверяем её после перезагрузки', async () => {
    await history.clearHistory();
    await expect(history.cards).toHaveCount(0);
    await expect(history.clearButton).toBeDisabled();

    await page.reload();
    await expect(history.heading).toBeVisible();
    await expect(history.clearButton).toBeDisabled();
    await expect(history.cards).toHaveCount(0);
    await expect(history.emptyMessage).toBeVisible();
  });
});

test('Гость возвращается в то же объявление по карточке из истории', async ({
  page, testAdvertisements,
}) => {
  const history = new RecentlyViewedPage(page);
  const [advertisement] = await testAdvertisements.create(1);

  await history.viewAdvertisement(advertisement.id);
  await history.openFromHeader();
  await expect(history.card(advertisement.title)).toBeVisible();
  await history.openAdvertisementFromHistory(advertisement.title);

  await expect(page).toHaveURL(url => url.pathname === `/advertisements/${advertisement.id}`);
  await expect(history.advertisementTitle).toHaveText(advertisement.title);
});

test('Удалённое объявление остаётся в недавно просмотренных', async ({
  page, testAdvertisements,
}) => {
  const history = new RecentlyViewedPage(page);
  const [advertisement] = await testAdvertisements.create(1);

  await history.viewAdvertisement(advertisement.id);
  await history.openFromHeader();
  await expect(history.card(advertisement.title)).toBeVisible();

  await testAdvertisements.remove(advertisement.id);
  await page.reload();

  await expect(
    history.card(advertisement.title),
    'Карточка удалённого объявления должна остаться в истории гостя',
  ).toBeVisible();
});

test('После очистки гостевая история записывает новые просмотры', async ({
  page, testAdvertisements,
}) => {
  const history = new RecentlyViewedPage(page);
  const [previous, next] = await testAdvertisements.create(2);

  await history.viewAdvertisement(previous.id);
  await history.openFromHeader();
  await expect(history.card(previous.title)).toBeVisible();
  await history.clearHistory();
  await expect(history.emptyMessage).toBeVisible();

  await history.viewAdvertisement(next.id);
  await history.openFromHeader();
  await expect(history.cardTitles).toHaveText([next.title]);
});

test('История гостя не переносится в новый браузерный контекст', async ({
  page, browser, baseURL, testAdvertisements,
}) => {
  const history = new RecentlyViewedPage(page);
  const [advertisement] = await testAdvertisements.create(1);

  await history.viewAdvertisement(advertisement.id);
  await history.openFromHeader();
  await expect(history.cardTitles).toHaveText([advertisement.title]);

  const newContext = await browser.newContext({ baseURL });
  try {
    const newHistory = new RecentlyViewedPage(await newContext.newPage());
    await newHistory.open();
    await expect(newHistory.heading).toBeVisible();
    await expect(newHistory.emptyMessage).toBeVisible();
    await expect(newHistory.cards).toHaveCount(0);
    await expect(history.cardTitles).toHaveText([advertisement.title]);
  } finally {
    await newContext.close();
  }
});
