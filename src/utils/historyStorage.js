export const getHistory = () => {

  return JSON.parse(
    localStorage.getItem("history")
  ) || [];

};

export const saveHistory = (data) => {

  localStorage.setItem(
    "history",
    JSON.stringify(data)
  );

};