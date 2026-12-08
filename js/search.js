const search = function () {
  const input = document.querySelector(".search-block > input");
  const searchBtn = document.querySelector(".search-block > button");

  console.log(input);
  console.log(searchBtn);

  //   input.addEventListener("input", (e) => {
  //     console.log(e.target.value);
  //   });

  searchBtn.addEventListener("click", () => {
    console.log(input.value);
  });
};

search();
