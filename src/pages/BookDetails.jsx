import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function BookDetails() {
	const { id } = useParams();
	const [book, setBook] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		axios
			.get(`https://openlibrary.org/works/${id}.json`)
			.then((res) => {
				setBook(res.data);
				setLoading(false);
			})
			.catch((requestError) => {
				console.log("ERROR");
			})
	}, []);

	return (
		<>
			{loading ?
				<p>Loading...</p> :
				<>
					<h1>{book.title}</h1>
					<p>{description || "No description available."}</p>
					{coverId ? (
						<img
							src={`https://covers.openlibrary.org/b/id/${coverId}-L.jpg`}
							alt={`Cover of ${book.title}`}
						/>
					) : (
						<p>No cover available.</p>
					)}
				</>
			}
			<Link to="/books">Back to Books</Link>
		</>
	);
}
