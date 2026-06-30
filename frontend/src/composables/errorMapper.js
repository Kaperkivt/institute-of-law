export const getUserErrorMessage = (error) => {
  if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
    return "Не удалось подключиться к серверу. Проверьте интернет-соединение или попробуйте позже.";
  }

  if (error.response) {
    const status = error.response.status;
    if (status === 404) return "Запрашиваемые данные не найдены.";
    if (status >= 500)
      return "На сервере произошла ошибка. Мы уже работаем над её устранением.";
    return `Произошла ошибка (${status}). Пожалуйста, попробуйте позже.`;
  }

  return "Произошла непредвиденная ошибка. Обновите страницу.";
};
