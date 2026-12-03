import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {

	return (
		<>
			<Router>

				<Navbar />

				<Routes>
					<Route path="/" element={<Home />}/>
					<Route path="/books" element={<Books />}/>
					<Route path="/books/:id" element={<BookDetails />}/>
				</Routes>

				<Footer />

			</Router>
		</>
	)
}

export default App;
