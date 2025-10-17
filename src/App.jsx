import Navbar from "./Navbar";
import Home from "./Home";
import Create from "./Create";
import { Routes, Route, Link } from "react-router";
import Posts from "./Posts";
import BlogDetails from "./BlogDetails";
import NotFound from "./NotFound";
import Counter from "./counter";
import Form from "./Form";
import User from "./User";

function App() {
	return (
		<>
			<div className="App">
				<Navbar />
			</div>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/create" element={<Create />} />
				<Route path="/posts" element={<Posts />} />
				<Route path="blogs/:id" element={<BlogDetails />} />
				<Route path="*" element={<NotFound />} />
				<Route path="/counter" element={<Counter />} />
				<Route path="/form" element={<Form />} />
				<Route path="/user" element={<User />} />
			</Routes>
		</>
	);
}

export default App;
