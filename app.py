from flask import Flask, render_template, request, jsonify
from pathlib import Path
from uuid import uuid4
import json

app = Flask(__name__)

data_file = Path("data/books.json")
data_file.parent.mkdir(exist_ok=True)


def load_books():
    if data_file.exists():
        return json.loads(data_file.read_text(encoding="utf-8"))
    return []


def save_books(books):
    data_file.write_text(
        json.dumps(books, indent=2),
        encoding="utf-8"
    )


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/books", methods=["GET", "POST"])
def book_api():
    books = load_books()

    if request.method == "POST":
        data = request.get_json()
        title = data.get("title", "").strip()
        author = data.get("author", "").strip()

        if not title or not author:
            return jsonify({"error": "Missing details"}), 400

        books.append({
            "id": str(uuid4()),
            "title": title,
            "author": author,
            "status": "Available"
        })

        save_books(books)

    return jsonify(books)


@app.route("/api/books/<book_id>", methods=["PATCH", "DELETE"])
def update_book(book_id):
    books = load_books()
    book = next((b for b in books if b["id"] == book_id), None)

    if book is None:
        return jsonify({"error": "Book not found"}), 404

    if request.method == "DELETE":
        books.remove(book)
    else:
        book["status"] = (
            "Issued" if book["status"] == "Available"
            else "Available"
        )

    save_books(books)
    return jsonify(books)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)