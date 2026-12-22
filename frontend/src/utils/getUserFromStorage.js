export const getUserFromStorage = () => {
  const stored = localStorage.getItem("userInfo");
  if (!stored) {
    return null;
  }
  const token = JSON.parse(stored);
  return token?.token;
};
