/* =================================
   LIBRARY BOOK TRACKER
   Developed by Perumal
================================= */

// Get HTML elements

let books = JSON.parse(localStorage.getItem("libraryBooks")) || [];

const bookForm = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");


// =================================
// 1. SAVE BOOKS
// =================================

function saveBooks() {

    localStorage.setItem(
        "libraryBooks",
        JSON.stringify(books)
    );

}


// =================================
// 2. ADD NEW BOOK
// =================================

bookForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document
        .getElementById("bookTitle")
        .value.trim();

    const author = document
        .getElementById("bookAuthor")
        .value.trim();

    if (title === "" || author === "") {

        alert("Please enter all book details!");

        return;
    }

    const newBook = {

        id: Date.now(),

        title: title,

        author: author,

        status: "Available"

    };

    books.push(newBook);

    saveBooks();

    displayBooks();

    bookForm.reset();

    alert("Book added successfully!");

});


// =================================
// 3. DISPLAY BOOKS
// =================================

function displayBooks() {

    bookList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const selectedStatus = filterStatus.value;

    const filteredBooks = books.filter(function(book) {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            book.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });


    filteredBooks.forEach(function(book) {

        const row = document.createElement("tr");


        // Book ID

        const idCell = document.createElement("td");

        idCell.textContent = book.id;


        // Book Title

        const titleCell = document.createElement("td");

        titleCell.textContent = book.title;


        // Author

        const authorCell = document.createElement("td");

        authorCell.textContent = book.author;


        // Status

        const statusCell = document.createElement("td");

        statusCell.textContent = book.status;

        statusCell.className =
            book.status === "Available"
                ? "status available"
                : "status issued";


        // Action buttons

        const actionCell = document.createElement("td");


        // Issue / Return button

        const statusButton = document.createElement("button");

        statusButton.className = "action-btn";

        if (book.status === "Available") {

            statusButton.textContent = "Issue";

        } else {

            statusButton.textContent = "Return";

            statusButton.classList.add("return-btn");

        }

        statusButton.addEventListener("click", function() {

            toggleBookStatus(book.id);

        });


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "action-btn delete-btn";

        deleteButton.addEventListener("click", function() {

            deleteBook(book.id);

        });


        // Add buttons to table

        actionCell.appendChild(statusButton);

        actionCell.appendChild(deleteButton);


        // Add all cells to row

        row.appendChild(idCell);

        row.appendChild(titleCell);

        row.appendChild(authorCell);

        row.appendChild(statusCell);

        row.appendChild(actionCell);


        bookList.appendChild(row);

    });


    // Empty message

    document.getElementById("emptyMessage").style.display =
        filteredBooks.length === 0 ? "block" : "none";


    // Update dashboard

    updateDashboard();

}


// =================================
// 4. ISSUE / RETURN BOOK
// =================================

function toggleBookStatus(id) {

    books = books.map(function(book) {

        if (book.id === id) {

            if (book.status === "Available") {

                book.status = "Issued";

            } else {

                book.status = "Available";

            }

        }

        return book;

    });

    saveBooks();

    displayBooks();

}


// =================================
// 5. DELETE BOOK
// =================================

function deleteBook(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );

    if (confirmDelete) {

        books = books.filter(function(book) {

            return book.id !== id;

        });

        saveBooks();

        displayBooks();

    }

}


// =================================
// 6. UPDATE DASHBOARD
// =================================

function updateDashboard() {

    const total = books.length;

    const available = books.filter(function(book) {

        return book.status === "Available";

    }).length;

    const issued = books.filter(function(book) {

        return book.status === "Issued";

    }).length;


    document.getElementById("totalBooks").textContent = total;

    document.getElementById("availableBooks").textContent = available;

    document.getElementById("issuedBooks").textContent = issued;

    document.getElementById("bookCount").textContent =
        total + (total === 1 ? " Book" : " Books");

}


// =================================
// 7. SEARCH BOOK
// =================================

searchInput.addEventListener("input", function() {

    displayBooks();

});


// =================================
// 8. FILTER BOOKS
// =================================

filterStatus.addEventListener("change", function() {

    displayBooks();

});


// =================================
// 9. INITIALIZE APPLICATION
// =================================

displayBooks();

console.log("Library Book Tracker Started Successfully!");