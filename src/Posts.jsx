import React, { useState, useEffect } from "react";

const Posts = () => {
	const [posts, setPosts] = useState(null);
	const [isPending, setIsPending] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		fetch("https://jsonplaceholder.typicode.com/posts")
			.then((res) => {
				if (!res.ok) {
					throw Error("Could not fetch the data for that resource");
				}
				return res.json();
			})
			.then((posts) => {
				setPosts(posts);
				console.log(posts);
				setIsPending(false);
				setError(null);
			})
			.catch((err) => {
				setIsPending(false);
				setError(err.message);
			});
	}, []);
	return (
		<div>
			{error && <div>{error}</div>}
			{isPending && <div>Loading....</div>}
			{posts && (
				<div className="flex flex-col gap-5">
					{posts.map((post) => (
						<div className="shadow px-5 py-5 hover:scale-105">
							<h4 className="text-xl font-semibold hover:bg-pink-400">
								{post.title}
							</h4>
							<p className="text-normal font-medium text-neutral-200">
								{post.body}
							</p>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default Posts;
