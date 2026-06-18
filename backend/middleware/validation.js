// Form Validation Middleware

const validateName = (name) => {
  if (!name) return "Name is required";
  if (name.length < 20) return "Name must be at least 20 characters";
  if (name.length > 60) return "Name must not exceed 60 characters";
  return null;
};

const validateEmail = (email) => {
  if (!email) return "Email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Invalid email format";
  return null;
};

const validatePassword = (password) => {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 16) return "Password must not exceed 16 characters";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter";
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return "Password must contain at least one special character";
  return null;
};

const validateAddress = (address) => {
  if (!address) return "Address is required";
  if (address.length > 400) return "Address must not exceed 400 characters";
  return null;
};

const validateStoreName = (name) => {
  if (!name) return "Store name is required";
  if (name.length < 3) return "Store name must be at least 3 characters";
  if (name.length > 100) return "Store name must not exceed 100 characters";
  return null;
};

const validateStoreEmail = (email) => {
  if (!email) return "Store email is required";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Invalid email format";
  return null;
};

const validateStoreAddress = (address) => {
  if (!address) return "Store address is required";
  if (address.length > 400) return "Address must not exceed 400 characters";
  return null;
};

const validateOwnerId = (ownerId) => {
  if (!ownerId) return "Owner is required";
  if (isNaN(ownerId)) return "Owner must be a valid user ID";
  return null;
};

const validateRole = (role) => {
  const validRoles = ["ADMIN", "USER", "OWNER"];
  if (!role) return "Role is required";
  if (!validRoles.includes(role)) return "Invalid role. Must be ADMIN, USER, or OWNER";
  return null;
};

// Middleware for adding user
const validateAddUser = (req, res, next) => {
  const { name, email, password, address, role } = req.body;

  const nameError = validateName(name);
  if (nameError) return res.status(400).json({ success: false, message: nameError });

  const emailError = validateEmail(email);
  if (emailError) return res.status(400).json({ success: false, message: emailError });

  const passwordError = validatePassword(password);
  if (passwordError) return res.status(400).json({ success: false, message: passwordError });

  const addressError = validateAddress(address);
  if (addressError) return res.status(400).json({ success: false, message: addressError });

  const roleError = validateRole(role);
  if (roleError) return res.status(400).json({ success: false, message: roleError });

  next();
};

// Middleware for adding store
const validateAddStore = (req, res, next) => {
  const { name, email, address, owner_id } = req.body;

  const nameError = validateStoreName(name);
  if (nameError) return res.status(400).json({ success: false, message: nameError });

  const emailError = validateStoreEmail(email);
  if (emailError) return res.status(400).json({ success: false, message: emailError });

  const addressError = validateStoreAddress(address);
  if (addressError) return res.status(400).json({ success: false, message: addressError });

  const ownerError = validateOwnerId(owner_id);
  if (ownerError) return res.status(400).json({ success: false, message: ownerError });

  next();
};

// Middleware for changing password
const validateChangePassword = (req, res, next) => {
  const { newPassword } = req.body;

  const passwordError = validatePassword(newPassword);
  if (passwordError) return res.status(400).json({ success: false, message: passwordError });

  next();
};

// Middleware for registration
const validateRegister = (req, res, next) => {
  const { name, email, password, address } = req.body;

  const nameError = validateName(name);
  if (nameError) return res.status(400).json({ success: false, message: nameError });

  const emailError = validateEmail(email);
  if (emailError) return res.status(400).json({ success: false, message: emailError });

  const passwordError = validatePassword(password);
  if (passwordError) return res.status(400).json({ success: false, message: passwordError });

  const addressError = validateAddress(address);
  if (addressError) return res.status(400).json({ success: false, message: addressError });

  next();
};

module.exports = {
  validateName,
  validateEmail,
  validatePassword,
  validateAddress,
  validateStoreName,
  validateStoreEmail,
  validateStoreAddress,
  validateOwnerId,
  validateRole,
  validateAddUser,
  validateAddStore,
  validateChangePassword,
  validateRegister,
};
