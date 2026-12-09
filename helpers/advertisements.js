import { readFile } from 'node:fs/promises';

export async function createAdvertisement(request, token, data) {
  const photo = await readFile(
    new URL('../assets/test-photo.png', import.meta.url)
  );

  const response = await request.post('/api/v1/advertisement', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    multipart: {
      title: data.title,
      description: data.description,
      price: String(data.price),
      quantity: String(data.quantity),
      photos: {
        name: 'test-photo.png',
        mimeType: 'image/png',
        buffer: photo,
      },
    },
  });

  if (response.status() !== 201) {
    throw new Error(
      `Не удалось создать объявление. Статус: ${response.status()}. ` +
      `Ответ: ${await response.text()}`
    );
  }

  return response.json();
}

export async function deleteOwnAdvertisement(
  request,
  token,
  id,
  ownerId
) {
  if (!id || !ownerId) {
    throw new Error(
      'Для удаления нужны ID объявления и ID его владельца'
    );
  }

  const response = await request.get('/api/v1/advertisement', {
    params: { id },
  });

  if (response.status() === 404) {
    return;
  }

  if (response.status() !== 200) {
    throw new Error(
      `Не удалось получить объявление ${id}. ` +
      `Статус: ${response.status()}. Ответ: ${await response.text()}`
    );
  }

  const advertisement = await response.json();

  if (
    advertisement.id !== id ||
    advertisement.user_id !== ownerId
  ) {
    throw new Error(
      `Удаление отменено. Ожидались ID ${id} и владелец ${ownerId}; ` +
      `получены ID ${advertisement.id} ` +
      `и владелец ${advertisement.user_id}`
    );
  }

  const deleteResponse = await request.delete(
    '/api/v1/advertisement',
    {
      params: { id },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (
    deleteResponse.status() !== 204 &&
    deleteResponse.status() !== 404
  ) {
    throw new Error(
      `Не удалось удалить объявление ${id}. ` +
      `Статус: ${deleteResponse.status()}. ` +
      `Ответ: ${await deleteResponse.text()}`
    );
  }
}