export const submitAdApi = (token, musicId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!token) {
        reject({ code: 401 });
      } else if (musicId === "999") {
        reject({ code: 400 });
      } else if (Math.random() < 0.3) {
        reject({ code: 403 });
      } else {
        resolve("Ad created successfully ✅");
      }
    }, 1000);
  });
};
