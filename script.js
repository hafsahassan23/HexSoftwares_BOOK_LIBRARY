let books = JSON.parse(localStorage.getItem("books")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

function save(){
  localStorage.setItem("books", JSON.stringify(books));
  localStorage.setItem("history", JSON.stringify(history));
}

function render(){
  const list = document.getElementById("bookList");
  list.innerHTML = "";

  // 👉 Only 6 books (3 column × 2 row)
  books.slice(0,6).forEach((b,i)=>{
    list.innerHTML += `
      <div class="book-card">
        <img src="${b.image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXYRJQcaBbhTLmnYL16W-uxueQpvymAV-y-w&s'}">
        <div class="book-content">
          <h3>mama book ${b.title}</h3>
          <p>${b.category}</p>
          <button onclick="borrow(${i})">Borrow</button>
        </div>
      </div>
    `;
  });

  document.getElementById("history").innerHTML =
    history.map(h => `<li>${h}</li>`).join("");
}

function addBook(){
  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const image = document.getElementById("image").value;

  if(title === "" || category === ""){
    alert("Please fill all fields");
    return;
  }

  books.push({ title, category, image });
  save();
  render();
  closeModal();
}

function borrow(index){
  history.push(`Borrowed: ${books[index].title}`);
  save();
  render();
}

function openModal(){
  document.getElementById("modal").style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

document.getElementById("search").addEventListener("input", function(){
  const val = this.value.toLowerCase();
  const list = document.getElementById("bookList");
  list.innerHTML = "";

  books
    .filter(b => b.title.toLowerCase().includes(val))
    .slice(0,6)
    .forEach((b,i)=>{
      list.innerHTML += `
        <div class="book-card">
          <img src="${b.image || 'https://m.media-amazon.com/images/I/718wo3iGDhL._AC_UF1000,1000_QL80_.jpg'}">
          <div class="book-content">
            <h3>Succes Habit ${b.title}</h3>
            <p>$30${b.category}</p>
            <button onclick="borrow(${i})">Borrow</button>
          </div>
        </div>
      `;
    });
});

render();
