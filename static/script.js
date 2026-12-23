let books = [];

const form = document.getElementById("bookForm");
const list = document.getElementById("bookList");
const search = document.getElementById("searchInput");
const filter = document.getElementById("filterStatus");

async function api(url, method = "GET", data) {
    try {
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: data ? JSON.stringify(data) : undefined
        });

        if (!response.ok) throw new Error("Request failed");

        books = await response.json();
        displayBooks();
        return true;
    } catch (error) {
        alert("Unable to update books. Please try again.");
        return false;
    }
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("bookTitle").value.trim();
    const author = document.getElementById("bookAuthor").value.trim();

    if (!title || !author) return;

    if (await api("/api/books", "POST", { title, author })) {
        form.reset();
    }
});

function displayBooks() {
    list.innerHTML = "";

    const query = search.value.toLowerCase();

    const filtered = books.filter(book =>
        (book.title.toLowerCase().includes(query) ||
         book.author.toLowerCase().includes(query)) &&
        (filter.value === "all" || book.status === filter.value)
    );

    filtered.forEach(book => {
        const row = document.createElement("tr");

        [book.id.slice(0, 8), book.title, book.author, book.status]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actions = document.createElement("td");

        const status = document.createElement("button");
        status.textContent = book.status === "Available"
            ? "Issue" : "Return";
        status.className = "action-btn";
        status.onclick = () => api(`/api/books/${book.id}`, "PATCH");

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "action-btn delete-btn";
        remove.onclick = () => {
            if (confirm("Delete this book?")) {
                api(`/api/books/${book.id}`, "DELETE");
            }
        };

        actions.append(status, remove);
        row.appendChild(actions);
        list.appendChild(row);
    });

    document.getElementById("totalBooks").textContent = books.length;

    document.getElementById("availableBooks").textContent =
        books.filter(b => b.status === "Available").length;

    document.getElementById("issuedBooks").textContent =
        books.filter(b => b.status === "Issued").length;

    const empty = document.getElementById("emptyMessage");
    empty.textContent = books.length === 0
        ? "Add your first book!"
        : "No matching books found.";

    empty.style.display = filtered.length ? "none" : "block";
}

search.addEventListener("input", displayBooks);
filter.addEventListener("change", displayBooks);

api("/api/books");