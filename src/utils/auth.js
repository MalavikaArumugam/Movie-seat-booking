export const loginUser = (role, username, password) => {
  // ADMIN LOGIN CHECK
  if (role === "admin") {
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("loggedIn", true);
      localStorage.setItem("role", "admin");
      return true;
    } else {
      return false;
    }
  }

  // USER LOGIN (simple)
  localStorage.setItem("loggedIn", true);
  localStorage.setItem("role", "user");
  return true;
};

export const isLoggedIn = () =>
  localStorage.getItem("loggedIn") === "true";

export const isAdmin = () =>
  localStorage.getItem("role") === "admin";

export const logout = () => {
  localStorage.clear();
};


