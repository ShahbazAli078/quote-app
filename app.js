let quotes = JSON.parse(localStorage.getItem("quotes")) || [];

        function saveToStorage() {
            localStorage.setItem("quotes", JSON.stringify(quotes));
        }

        function renderQuotes() {
            const container = document.getElementById("quotes");
            container.innerHTML = "";

            quotes.forEach((q, index) => {
                container.innerHTML += `
        <div class="card">
          <p>"${q.text}"</p>
          <small>- ${q.author}</small>
          <button class="delete" onclick="deleteQuote(${index})">Delete</button>
        </div>
      `;
            });
        }

        function addQuote() {
            const quote = document.getElementById("quote").value;
            const author = document.getElementById("author").value;

            const error = document.getElementById("error");

            if (!quote || !author) {
            error.innerText = "Please fill all fields";
            return;
            }

            error.innerText = "";

            quotes.push({ text: quote, author: author });

            saveToStorage();
            renderQuotes();

            document.getElementById("quote").value = "";
            document.getElementById("author").value = "";
        }

        function deleteQuote(index) {
            quotes.splice(index, 1);
            saveToStorage();
            renderQuotes();
        }

        renderQuotes();