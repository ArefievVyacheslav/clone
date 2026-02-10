const API_BASE = '/api';

export async function startGeneration(photoFile, videoFile) {
  const formData = new FormData();
  formData.append('photo', photoFile);
  formData.append('video', videoFile);

  const response = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Ошибка при отправке');
  }

  return response.json();
}

export async function checkStatus(requestId) {
  const response = await fetch(`${API_BASE}/status/${requestId}`);

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'Ошибка проверки статуса');
  }

  return response.json();
}

export function getDownloadUrl(videoUrl) {
  return `${API_BASE}/download?url=${encodeURIComponent(videoUrl)}`;
}
