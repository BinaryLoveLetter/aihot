export const errorHandler = (err, req, res, next) => {
  console.error('未处理的错误:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: '验证错误',
      details: err.message
    });
  }

  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      error: '未授权访问'
    });
  }

  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(409).json({
      error: '数据冲突',
      details: '数据已存在或约束冲突'
    });
  }

  res.status(500).json({
    error: '服务器内部错误',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: '路由不存在',
    path: req.originalUrl
  });
};

export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
