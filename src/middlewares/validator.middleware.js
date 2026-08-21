export const validateTask = (req, res, next) => {
  // Ambil safe body (fallback ke object kosong jika req.body undefined)
  const body = req.body || {};
  const { title, description, status, priority } = body;
  const errors = [];

  // Pengecekan khusus PUT: Jika body kosong total
  if (req.method === 'PUT' && Object.keys(body).length === 0) {
    return res.status(400).json({
      status: false,
      errors: [
        {
          field: 'body',
          message: 'at least one field must be provided to update'
        }
      ]
    });
  }

  // 1. Validasi TITLE
  if (req.method === 'POST' && (!title || typeof title !== 'string' || title.trim() === '')) {
    errors.push({ field: 'title', message: 'title must be filled' });
  } else if (title !== undefined && title !== null) {
    if (typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 32) {
      errors.push({
        field: 'title',
        message: 'title length must be between 3 and 32 characters'
      });
    }
  }

  // 2. Validasi DESCRIPTION (Nullable, max: 100)
  if (description !== undefined && description !== null) {
    if (typeof description !== 'string' || description.length > 100) {
      errors.push({
        field: 'description',
        message: 'description must be a string and max 100 characters'
      });
    }
  }

  // 3. Validasi STATUS (Enum: PENDING, IN_PROGRESS, COMPLETED)
  const validStatus = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
  if (status !== undefined && status !== null) {
    if (!validStatus.includes(status)) {
      errors.push({
        field: 'status',
        message: `status must be one of: ${validStatus.join(', ')}`
      });
    }
  }

  // 4. Validasi PRIORITY (Enum: LOW, MEDIUM, HIGH)
  const validPriority = ['LOW', 'MEDIUM', 'HIGH'];
  if (priority !== undefined && priority !== null) {
    if (!validPriority.includes(priority)) {
      errors.push({
        field: 'priority',
        message: `priority must be one of: ${validPriority.join(', ')}`
      });
    }
  }

  // Kembalikan response jika terdapat error
  if (errors.length > 0) {
    return res.status(400).json({
      status: false,
      errors: errors
    });
  }

  next();
};

// Middleware Khusus Update Status Task (/api/task/:id/status)
export const validateUpdateStatus = (req, res, next) => {
  const body = req.body || {};
  const { status } = body;
  const validStatus = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

  if (!status || !validStatus.includes(status)) {
    return res.status(400).json({
      status: false,
      errors: [
        {
          field: 'status',
          message: 'status is required and must be one of: PENDING, IN_PROGRESS, COMPLETED'
        }
      ]
    });
  }

  next();
};
