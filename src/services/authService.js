const USERS_KEY = "edushare-users";
const SESSION_KEY = "edushare-session";
const AUTH_EVENT = "edushare-auth-updated";

const seededUsers = [
  {
    id: 1,
    name: "Sinh viên Demo",
    email: "demo@edushare.vn",
    password: "123456",
  },
];

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readUsers() {
  if (!canUseStorage()) return seededUsers;

  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(seededUsers));
    return seededUsers;
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : seededUsers;
  } catch {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(seededUsers));
    return seededUsers;
  }
}

function writeUsers(users) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function writeSession(user) {
  if (!canUseStorage()) return;
  if (user) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
  window.dispatchEvent(new CustomEvent(AUTH_EVENT));
}

export function getCurrentUser() {
  if (!canUseStorage()) return null;

  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function registerUser({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();

  if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
    throw new Error("Email này đã được sử dụng.");
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password,
  };

  writeUsers([newUser, ...users]);
  const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
  writeSession(sessionUser);
  return sessionUser;
}

export function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();
  const matchedUser = users.find(
    (user) => user.email.toLowerCase() === normalizedEmail && user.password === password,
  );

  if (!matchedUser) {
    throw new Error("Email hoặc mật khẩu không đúng.");
  }

  const sessionUser = {
    id: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
  };
  writeSession(sessionUser);
  return sessionUser;
}

export function logoutUser() {
  writeSession(null);
}

export function subscribeAuth(callback) {
  if (typeof window === "undefined") return () => {};

  const handleCustomEvent = () => callback(getCurrentUser());
  const handleStorage = (event) => {
    if (event.key === SESSION_KEY) {
      callback(getCurrentUser());
    }
  };

  window.addEventListener(AUTH_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(AUTH_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorage);
  };
}
