import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Books() {
	const [books, setBooks] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		axios.get("https://openlibrary.org/search.json?q=programming")
			.then((res) => {
				setBooks(res.data.docs);
				setLoading(false);
			})
			.catch((error) => {
				console.error("Failed to fetch books:", error);
			});

	}, []);

	return (
		<>
			<p>Books</p>
			{/* {loading ? <p>Loading...</p> : <p>Total: {books.length}</p>} */}
			{loading ? (
				<p>Loading...</p>
			) : (
				<ul>
					{books.map((book) => {
						const id = book.key.split("/").pop();

						return (
							<li className="book-card" key={book.key}>
								<Link to={`/books/${id}`}>
									<h2>{book.title}</h2>
								</Link>
								<p>{book.author_name[0]}</p>
								{book.cover_i ? (
									<img
										src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
										alt={`Cover of ${book.title}`}
									/>
								) : (
									<p>No cover</p>
								)}
							</li>
						);
					})}
				</ul>
			)}
		</>
	);
}