const ADMIN_EMAIL = 'admin@college.com';
const ADMIN_PASSWORD = 'Admin123';
const ADMIN_TOKEN = 'secure-admin-token-2026';

exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
  }

  return res.status(200).json({ success: true, message: 'Login successful', token: ADMIN_TOKEN });
};

exports.requireAdmin = (req, res, next) => {
  const token = req.headers['x-admin-token'];
  if (!token || token !== ADMIN_TOKEN) {
    return res.status(401).json({ success: false, message: 'Unauthorized access' });
  }
  next();
};
