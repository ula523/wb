const getGoods = () => {
  const links = document.querySelectorAll(".navigation-link");

  const getData = () => {
    fetch("/db/db.json") //получаем данные от сервера
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      });
  };
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      getData(); //получает данные при клике
    });
  });

  //   localStorage.setItem("goods", JSON.stringify([1, 2, 3, 4, 5])); //метод для записи
  //   const goods = JSON.parse(localStorage.getItem("goods"));
};

getGoods();
