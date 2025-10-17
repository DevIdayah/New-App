import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [token, setToken] = useState("");
	const navigate = useNavigate();
	// const [lastName, setLastName] = useState("");
	// const [middleName, setMiddleName] = useState("");
	// const [email, setEmail] = useState("");
	// const [gender, setGender] = useState("");

	// const handleSubmit = (e) => {
	// 	e.preventDefault();
	// 	const register = { username, password };
	// 	fetch("https://dummyjson.com/auth/login", {
	// 		method: "POST",
	// 		headers: { "Content-Type": "application/json" },
	// 		body: JSON.stringify(register),
	// 	})
	// 		.then((res) => res.json())
	// 		.then((register) => {
	// 			console.log(register);
	// 			console.log(register.accessToken);
	// 			localStorage.setItem("token", JSON.stringify(register.accessToken));
	// 		});
	// };

	async function login(e) {
		e.preventDefault();
		const payload = { username, password };
		try {
			const response = await axios.post(
				"https://dummyjson.com/auth/login",
				payload
			);
			const accessToken = localStorage.setItem(
				"token",
				JSON.stringify(response.data.accessToken)
			);
			setToken(accessToken);
			console.log(response);
		} catch (error) {
			console.error(error);
		} finally {
			navigate("/user");
		}
	}

	return (
		<div className="create">
			<h1>Register here</h1>
			<form onSubmit={login}>
				<label>USERNAME</label>
				<input
					type="text"
					value={username}
					required
					onChange={(e) => setUsername(e.target.value)}
				/>
				<label>PASSWORD</label>
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				{/* <label>LASTNAME</label>
				<input
					type="text"
					value={lastName}
					required
					onChange={(e) => setLastName(e.target.value)}
				/>
				<label>MIDDLENAME</label>
				<input
					type="text"
					value={middleName}
					required
					onChange={(e) => setMiddleName(e.target.value)}
				/>
				<label>EMAIL</label>
				<input
					type="email"
					value={email}
					required
					onChange={(e) => setEmail(e.target.value)}
				/>
				<label>GENDER</label>
				<select value={gender} onChange={(e) => setGender(e.target.value)}>
					<option value="Male">Male</option>
					<option value="Female">Female</option>
				</select> */}
				<button>Submit</button>
			</form>
		</div>
	);
};

export default Form;
