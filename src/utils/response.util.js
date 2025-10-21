exports.success = (res, { data = null, message = 'Success', status = 200 } = {}) => {
  return res.status(status).json({ success: true, data, message });
};

exports.error = (res, { message = 'Error', status = 500, errors = null } = {}) => {
  return res.status(status).json({ success: false, data: null, message, errors });
};
