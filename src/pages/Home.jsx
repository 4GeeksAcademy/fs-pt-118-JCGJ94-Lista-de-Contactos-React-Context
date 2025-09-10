import { Link } from "react-router-dom";
import contacListImgUrl from "../assets/img/contact-list.png"


export const Home = () => {

	return (
		<div className="bg- text-center mt-5">
			<p className="fs-1 text-primary p-2 mb-2 fw-bolder"> Contact list using React & Context <JC-->©</JC-->!!!</p>
			<Link className='btn btn-primary' to={'/contact/'}>CLick Here</Link>
			<p className="mt-5">
				<img className='img-thumbnail shadow mb-4' style={{ width: 'auto', height: '300px' }} src={contacListImgUrl} />
			</p>

		</div>
	);
}; 