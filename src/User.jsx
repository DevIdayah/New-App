import axios from "axios";
import React, { useEffect, useState } from "react";

const User = () => {
	const [user, setUser] = useState({});
	async function getUser() {
		try {
			const response = await axios.get("https://dummyjson.com/auth/me", {
				headers: {
					Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
				},
			});
			console.log(response.data);
			setUser(response.data);
			console.log(user);
		} catch (error) {
			console.error(error);
		}
	}

	useEffect(() => {
		getUser();
	}, []);
	return (
		<div className="w-full flex items-center justify-center my-20">
			<div className=" mx-auto px-5 py-7 shadow bg-gray-100">
				<div>
					<img src={user.image} alt="" />
					<div>
						<h1 className="text-xl font-semibold">{`${user.firstName} ${user.lastName}`}</h1>
						<p className="text-xs font-thin">{user.email}</p>
					</div>
				</div>
				<div className="pt-7">
					<div className="pb-3">
						<h1 className="font-semibold text-xl">Personal Details</h1>
					</div>
					<p className="">
						Fullname:{" "}
						<span className="">{`${user?.firstName} ${user?.lastName}`}</span>
					</p>
					<p className="">
						Date Of Birth: <span className="">{user?.birthDate}</span>
					</p>
					<p className="">
						Gender: <span className="">{user?.gender}</span>
					</p>
					<p className="">
						State: <span className="">{user?.address?.state}</span>
					</p>
					<p className="">
						Address: <span className="">{user?.address?.address}</span>
					</p>
					<p className="">
						Phone Number: <span className="">{user?.phone}</span>
					</p>
					{/* <img src={user.image} alt="" /> */}
				</div>
			</div>
		</div>
	);
};

export default User;
