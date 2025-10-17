import { GoPlus } from "react-icons/go";
import { HiMiniMinusSmall } from "react-icons/hi2";
import { GrPowerReset } from "react-icons/gr";
import { useEffect, useState } from "react";

const Counter = () => {
	const [number, setNumber] = useState(0);
	// const [items, setItems] = useState([]);

	const handleAdd = () => {
		const value = number + 1;
		setNumber(value);
		localStorage.setItem("value", JSON.stringify(value));
	};
	const handleMinus = () => {
		const value = number - 1;
		if (value === 0) {
			setNumber(0);
			localStorage.setItem("value", JSON.stringify(value));

			console.log("number is zero");
		} else if (value > 0) {
			setNumber(value);
			localStorage.setItem("value", JSON.stringify(value));
			console.log("number greater than 0");
		}
	};
	const handleReset = () => {
		setNumber(0);
		localStorage.setItem("value", JSON.stringify(0));
	};

	useEffect(() => {
		// localStorage.setItem("value", JSON.stringify(number));
		const storageNumber = localStorage.getItem("value");
		console.log(storageNumber);
		setNumber(storageNumber);
	}, []);

	return (
		<div className="w-full flex items-center justify-center">
			<div className="w-3xl mx-auto bg-gray-100 shadow-xl py-5 px-7 my-7 ">
				<h1 className="text-center">This is {number || 0}</h1>
				<div className="flex flex-row justify-center gap-x-7 pt-5">
					<button
						onClick={handleAdd}
						className="px-5 py-3 bg-[#f1356d] text-white rounded-lg"
					>
						<GoPlus />
					</button>
					<button
						onClick={handleMinus}
						className="px-5 py-3 bg-[#f1356d] text-white rounded-lg"
					>
						<HiMiniMinusSmall />
					</button>
					<button
						onClick={handleReset}
						className="px-5 py-3 bg-[#f1356d] text-white rounded-lg"
					>
						<GrPowerReset />
					</button>
				</div>
			</div>
		</div>
	);
};

export default Counter;
