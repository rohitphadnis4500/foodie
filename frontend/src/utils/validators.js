export function validateRegistration(data) {
  const errors = {};

  if (
    data.name.trim().length < 2 ||
    data.name.trim().length > 100
  ) {
    errors.name = "Name must contain 2 to 100 characters";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !emailPattern.test(data.email.trim()) ||
    data.email.length > 150
  ) {
    errors.email = "Enter a valid email address";
  }

  const phonePattern = /^[6-9][0-9]{9}$/;

  if (!phonePattern.test(data.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number";
  }

  if (
    data.password.length < 8 ||
    data.password.length > 128
  ) {
    errors.password = "Password must contain 8 to 128 characters";
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
}

export function validateLogin(data) {
  const errors = {};

  if (!data.email.trim()) {
    errors.email = "Email is required";
  }

  if (!data.password) {
    errors.password = "Password is required";
  }

  return errors;
}