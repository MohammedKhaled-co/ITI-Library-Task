
      // Array to store all books
      let books = [];

      // Function to open the modal
      function openModal() {
        document.getElementById("bookModal").style.display = "block";
      }

      // Function to close the modal
      function closeModal() {
        document.getElementById("bookModal").style.display = "none";
        document.getElementById("bookForm").reset();
      }

      // Function to add a new book
      function addBook(event) {
        event.preventDefault();

        const title = document.getElementById("bookTitle").value;
        const author = document.getElementById("bookAuthor").value;
        const pages = document.getElementById("bookPages").value;

        const newBook = {
          id: Date.now(), // Simple ID generation
          title: title,
          author: author,
          pages: pages,
          isRead: false,
        };

        books.push(newBook);
        closeModal();
        displayBooks();
      }

      // Function to toggle read status
      function toggleRead(bookId) {
        const book = books.find((b) => b.id === bookId);
        if (book) {
          book.isRead = !book.isRead;
          displayBooks();
        }
      }

      // Function to remove a book
      function removeBook(bookId) {
        books = books.filter((b) => b.id !== bookId);
        displayBooks();
      }

      // Function to display all books
      function displayBooks() {
        const container = document.getElementById("books-container");
        const emptyState = document.getElementById("empty-state");

        if (books.length === 0) {
          container.innerHTML = "";
          emptyState.style.display = "block";
          return;
        }

        emptyState.style.display = "none";

        container.innerHTML = books
          .map(
            (book) => `
                <div class="book-card">
                    <div class="book-title">"${book.title}"</div>
                    <div class="book-author">${book.author}</div>
                    <div class="book-pages">${book.pages} pages</div>
                    <button class="read-btn ${
                      book.isRead ? "read" : "not-read"
                    }" 
                            onclick="toggleRead(${book.id})">
                        ${book.isRead ? "Read" : "Not read"}
                    </button>
                    <button class="remove-btn" onclick="removeBook(${book.id})">
                        Remove
                    </button>
                </div>
            `
          )
          .join("");
      }

      // Close modal when clicking outside of it
      window.onclick = function (event) {
        const modal = document.getElementById("bookModal");
        if (event.target === modal) {
          closeModal();
        }
      };


      displayBooks();