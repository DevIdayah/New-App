import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
	const {
		data: blogs,
		isPending,
		error,
	} = useFetch("http://localhost:8000/blogs");
	// const [blogs, setBlogs] = useState([
	// 	{ title: "My new website", body: "lorem ipsum...", author: "mario", id: 1 },
	// 	{ title: "Welcome party!", body: "lorem ipsum...", author: "yoshi", id: 2 },
	// 	{
	// 		title: "Web dev top tips",
	// 		body: "lorem ipsum...",
	// 		author: "mario",
	// 		id: 3,
	// 	},
	// ]);

	// const [name, setName] = useState("mario");

	// const handleDelete = (id) => {
	// 	const newBlogs = blogs.filter((blog) => blog.id !== id);
	// 	setBlogs(newBlogs);
	// };

	// const [name, setName] = useState("Hidayat");
	// const [age, setAge] = useState(25);

	// const handleClick = () => {
	// 	setName("Zakariyah");
	// 	setAge(30);
	// };

	return (
		<div className="Home">
			{error && <div>{error}</div>}
			{isPending && <div>Loading....</div>}
			{blogs && <BlogList blogs={blogs} title="All blogs!" />}
			{/* <BlogList
				blogs={blogs.filter((blog) => blog.author === "mario")}
				title="Mario's blog"
			/> */}
			{/* <button onClick={() => setName("Maryam")}>Change Name</button> */}

			{/* <div>
				<h1>{blogs[0].title}</h1>
				<p>{blogs[0].author}</p>
			</div> */}

			{/* <p>
				{name} is {age} years old
			</p>
			<button onClick={handleClick}>Click Me</button> */}
		</div>
	);
};

export default Home;
