const USERS_KEY = "edushare-users";
const SESSION_KEY = "edushare-session";
const AUTH_EVENT = "edushare-auth-updated";
const FOLLOWS_KEY = "edushare-follows";
const NOTIFICATIONS_KEY = "edushare-notifications";
const FOLLOWS_UPDATED_EVENT = "edushare-follows-updated";
const NOTIFICATIONS_UPDATED_EVENT = "edushare-notifications-updated";

const seededUsers = [
  {
    id: 1,
    name: "Sinh viên Demo",
    email: "demo@edushare.vn",
    password: "123456",
  },
  {
    id: 2,
    name: "Khoa CNTT",
    email: "khoa@edushare.vn",
    password: "123456",
  },
  {
    id: 3,
    name: "Sang Dev",
    email: "sang@edushare.vn",
    password: "123456",
  },
  {
    id: 4,
    name: "Tổ Ngoại ngữ",
    email: "ngoaingu@edushare.vn",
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

// FOLLOW FUNCTIONS
function readFollows() {
  if (!canUseStorage()) return {};
  const raw = window.localStorage.getItem(FOLLOWS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeFollows(follows) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(FOLLOWS_KEY, JSON.stringify(follows));
  window.dispatchEvent(new CustomEvent(FOLLOWS_UPDATED_EVENT));
}

export function followUser(userId) {
  const currentUser = getCurrentUser();
  if (!currentUser) throw new Error("Bạn cần đăng nhập để theo dõi");

  const follows = readFollows();
  const myFollows = follows[currentUser.id] || [];
  
  if (!myFollows.includes(userId)) {
    myFollows.push(userId);
  }
  
  follows[currentUser.id] = myFollows;
  writeFollows(follows);
  
  // Add notification
  addNotification({
    type: "follow",
    followerId: currentUser.id,
    followerName: currentUser.name,
    targetUserId: userId,
    timestamp: new Date().toISOString(),
  });
}

export function unfollowUser(userId) {
  const currentUser = getCurrentUser();
  if (!currentUser) throw new Error("Bạn cần đăng nhập");

  const follows = readFollows();
  const myFollows = follows[currentUser.id] || [];
  follows[currentUser.id] = myFollows.filter((id) => id !== userId);
  writeFollows(follows);
}

export function getFollowing(userId) {
  const follows = readFollows();
  return follows[userId] || [];
}

export function isFollowing(currentUserId, targetUserId) {
  const following = getFollowing(currentUserId);
  return following.includes(targetUserId);
}

export function getFollowerCount(targetUserId) {
  const follows = readFollows();
  return Object.values(follows).reduce(
    (count, followedUsers) =>
      count + (Array.isArray(followedUsers) && followedUsers.includes(targetUserId) ? 1 : 0),
    0,
  );
}

export function getUserById(userId) {
  const users = readUsers();
  return users.find((u) => u.id === userId) || null;
}

export function subscribeFollows(callback) {
  if (typeof window === "undefined") return () => {};

  const handleFollowChange = () => callback(readFollows());
  const handleStorage = (event) => {
    if (event.key === FOLLOWS_KEY) {
      callback(readFollows());
    }
  };

  window.addEventListener(FOLLOWS_UPDATED_EVENT, handleFollowChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(FOLLOWS_UPDATED_EVENT, handleFollowChange);
    window.removeEventListener("storage", handleStorage);
  };
}

// NOTIFICATION FUNCTIONS
function readNotifications() {
  if (!canUseStorage()) return [];
  const raw = window.localStorage.getItem(NOTIFICATIONS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeNotifications(notifications) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
  window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
}

export function addNotification(notification) {
  const notifications = readNotifications();
  notifications.unshift({
    id: Date.now(),
    read: false,
    ...notification,
  });
  writeNotifications(notifications.slice(0, 50)); // Keep last 50
}

export function getNotifications(userId) {
  return readNotifications().filter((n) => {
    if (n.type === "follow") return n.targetUserId === userId;
    if (n.type === "comment") return n.documentAuthorId === userId;
    return false;
  });
}

export function markNotificationAsRead(notificationId) {
  const notifications = readNotifications();
  const notif = notifications.find((n) => n.id === notificationId);
  if (notif) {
    notif.read = true;
    writeNotifications(notifications);
  }
}

export function markAllNotificationsAsRead(userId) {
  const notifications = readNotifications();
  const updated = notifications.map((notification) => {
    const belongsToUser =
      (notification.type === "follow" && notification.targetUserId === userId) ||
      (notification.type === "comment" && notification.documentAuthorId === userId);

    return belongsToUser ? { ...notification, read: true } : notification;
  });

  writeNotifications(updated);
}

export function subscribeNotifications(callback) {
  if (typeof window === "undefined") return () => {};
  
  const handleNotifChange = () => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      callback(getNotifications(currentUser.id));
    }
  };

  const handleStorage = (event) => {
    if (event.key === NOTIFICATIONS_KEY) {
      handleNotifChange();
    }
  };

  window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleNotifChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleNotifChange);
    window.removeEventListener("storage", handleStorage);
  };
}
