let books = [
            {
                title: "JavaScript Mastery",
                category: "Technology",
                image: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
            },
            {
                title: "Business Strategy",
                category: "Business",
                image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df"
            },
            {
                title: "UI/UX Design",
                category: "Design",
                image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            },
            {
                title: "React Guide",
                category: "Technology",
                image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            },
            {
                title: "Startup Guide",
                category: "Business",
                image: "https://images.unsplash.com/photo-1483058712412-4245e9b90334"
            },
            {
                title: "Creative Thinking",
                category: "Design",
                image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
            }
        ];

        let history = [];

        const bookGrid = document.getElementById("bookGrid");
        const historyList = document.getElementById("historyList");
        const searchInput = document.getElementById("search");
        const categoryFilter = document.getElementById("categoryFilter");

        function displayBooks() {
            bookGrid.innerHTML = "";
            let searchValue = searchInput.value.toLowerCase();
            let categoryValue = categoryFilter.value;

            books
                .filter(book =>
                    book.title.toLowerCase().includes(searchValue) &&
                    (categoryValue === "all" || book.category === categoryValue)
                )
                .forEach((book, index) => {
                    let card = document.createElement("div");
                    card.className = "card";

                    card.innerHTML = `
        <img src="${book.image}">
        <div class="card-body">
            <h3>${book.title}</h3>
            <p>${book.category}</p>
            <button class="btn borrow" onclick="borrowBook('${book.title}')">Borrow</button>
            <button class="btn delete" onclick="deleteBook(${index})">Delete</button>
        </div>
        `;
                    bookGrid.appendChild(card);
                });
        }

        function borrowBook(title) {
            history.push(title);
            updateHistory();
        }

        function updateHistory() {
            historyList.innerHTML = "";
            history.forEach(item => {
                let li = document.createElement("li");
                li.textContent = item;
                historyList.appendChild(li);
            });
        }

        function deleteBook(index) {
            books.splice(index, 1);
            displayBooks();
        }

        searchInput.addEventListener("input", displayBooks);
        categoryFilter.addEventListener("change", displayBooks);

        displayBooks();