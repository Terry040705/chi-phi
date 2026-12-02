export class AppError extends Error {
  constructor(message, statusCode = 400, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
}

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { errors: err.details } : {}),
    });
  }

  // Malformed JSON body (thrown by express.json / body-parser)
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON gửi lên không hợp lệ.',
    });
  }

  // Other client errors raised by body-parser (e.g. payload too large)
  if (err?.expose && Number.isInteger(err.status) && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({
      success: false,
      message: 'Yêu cầu gửi lên không hợp lệ.',
    });
  }

  // SQLite constraint errors
  if (err?.code && String(err.code).startsWith('SQLITE_CONSTRAINT')) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu không hợp lệ hoặc vi phạm ràng buộc cơ sở dữ liệu.',
    });
  }

  console.error('Unhandled server error:', err);
  return res.status(500).json({
    success: false,
    message: 'Đã xảy ra lỗi hệ thống nội bộ.',
  });
}
