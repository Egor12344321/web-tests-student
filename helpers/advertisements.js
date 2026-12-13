const advertisementPath = '/api/v1/advertisement';

// Удаляет объявление после проверки его ID и владельца.
export async function deleteOwnedAdvertisement(request, { token, user }, id) {
  const options = {
    headers: { Authorization: `Bearer ${token}` },
    params: { id },
  };
  const response = await request.get(advertisementPath, options);

  if (response.status() !== 200) {
    throw new Error(`Проверка объявления ${id}: ожидался HTTP 200, получен ${response.status()}`);
  }

  const advertisement = await response.json();
  if (!id || !user.id || advertisement.id !== id || advertisement.user_id !== user.id) {
    throw new Error(`Очистка объявления ${id} остановлена: ID или владелец не совпадает`);
  }

  const deleted = await request.delete(advertisementPath, options);
  if (deleted.status() !== 204) {
    throw new Error(`Удаление объявления ${id}: ожидался HTTP 204, получен ${deleted.status()}`);
  }
}
