const search = function () {
  const input = document.querySelector(".search-block > input");
  const searchBtn = document.querySelector(".search-block > button");

  const renderGoods = (goods) => {
    const goodsContainer = document.querySelector(".long-goods-list");

    goodsContainer.innerHTML = "";

    goods.forEach((good) => {
      const goodBlock = document.createElement("div");

      goodBlock.classList.add("col-lg-3");
      goodBlock.classList.add("col-sm-6");

      goodBlock.innerHTML = `
      <div class="goods-card">
              <span class="label ${good.label ? null : "d-none"}">${good.label}</span>
               <img src="db/${good.img}" alt="${good.name}" class="goods-image">
              <h3 class="goods-title">${good.name}</h3>
            
              <p class="goods-description">${good.description}</p> 
              
              <button class="button goods-card-btn add-to-cart" data-id="${good.id}">
                <span class="button-price">$${good.price}</span>
              </button>
            </div>`;

      goodsContainer.append(goodBlock); //добавляет блок
    });
  };

  const getData = (value) => {
    fetch("/db/db.json") //получаем данные от сервера
      .then((res) => res.json())
      .then((data) => {
        const array = data.filter((good) => {
          return (good = good.name.toLowerCase().includes(value.toLowerCase()));
        });

        localStorage.setItem("goods", JSON.stringify(array)); // запись данных в localStorage

        if (window.location.pathname !== "/goods.html") {
          window.location.href = "/goods.html";
        } else {
          renderGoods(array);
        }
      });
  };

  try {
    //обработка ошибок
    searchBtn.addEventListener("click", () => {
      getData(input.value);
    });
  } catch (e) {
    console.error("Верните класс");
  }

  //   input.addEventListener("input", (e) => {
  //     console.log(e.target.value);
  //   });
};

search();
