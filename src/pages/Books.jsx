import axios from "axios";
import { useEffect, useState } from "react";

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
					{
						books.map((book) => (
							<li className="book-card" key={book.key}>
								<h2>{book.title}</h2>
							</li>
						))
					}
				</ul>
			)}
		</>
	);
}