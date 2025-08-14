let genrateBtn = document.querySelector("button");

let title = document.querySelector(".mems-title");
let img = document.querySelector(".mems-image");
let author = document.querySelector(".author span");

let URL = "https://meme-api.com/gimme/wholesomememes";
async function call() {
  let res = await fetch(URL);
  let data = await res.json();
  title.innerText = data.title;
  img.src = data.url;
  author.innerText = `Mems by: ${data.author}`;
}

genrateBtn.addEventListener("click", () => {
  call();
});
