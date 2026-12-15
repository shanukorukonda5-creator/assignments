const USER_KEY = "studyai_user";
const USERS_LIST_KEY = "studyai_users";

const DEMO_USER = {
  id: "student-001",
  name: "sample",
  email: "sample@gmail.com",
  password: "sample@123",
};

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const loginUser = async (email, password) => {
  await delay();
  const normalized = email.trim().toLowerCase();
  const savedUsers = JSON.parse(localStorage.getItem(USERS_LIST_KEY) || "[]");

  const match =
    normalized === DEMO_USER.email && password === DEMO_USER.password
      ? DEMO_USER
      : savedUsers.find(
          (u) => u.email.toLowerCase() === normalized && u.password === password
        );

  if (!match) {
    throw new Error("Invalid email or password. Use the demo credentials shown above.");
  }

  const session = { id: match.id, name: match.name, email: match.email };
  localStorage.setItem(USER_KEY, JSON.stringify(session));
  return session;
};

export const registerUser = async (name, email, password) => {
  await delay();
  const savedUsers = JSON.parse(localStorage.getItem(USERS_LIST_KEY) || "[]");
  const newUser = {
    id: `student-${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  };

  localStorage.setItem(USERS_LIST_KEY, JSON.stringify([...savedUsers, newUser]));
  const session = { id: newUser.id, name: newUser.name, email: newUser.email };
  localStorage.setItem(USER_KEY, JSON.stringify(session));
  return session;
};

export const logoutUser = () => {
  localStorage.removeItem(USER_KEY);
};

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
