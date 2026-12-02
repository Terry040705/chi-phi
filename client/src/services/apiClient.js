export class ApiError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError('Phản hồi từ máy chủ không hợp lệ.', response.status);
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(
      payload?.message || 'Đã xảy ra lỗi khi kết nối máy chủ.',
      response.status
    );
  }

  return payload;
}
