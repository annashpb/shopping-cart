import { Link } from "react-router-dom";
import { fetchProducts } from "../api/products";
import { useAsync } from "../api/use-async";
import { formatPrice } from "../format";

const PERKS = [
	{
		icon: "🚚",
		title: "Free shipping",
		text: "On every order, no minimum. Imaginary, but generous.",
	},
	{
		icon: "↩️",
		title: "30-day returns",
		text: "Changed your mind? We never saw a thing.",
	},
	{
		icon: "✨",
		title: "Curated picks",
		text: "Clothing, jewelry and electronics worth a second look.",
	},
];

export function HomePage() {
	const { data } = useAsync(fetchProducts, "all");
	const featured = data
		? [...data].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4)
		: [];

	return (
		<>
			<section className="hero">
				<p className="hero__eyebrow">New season · Now live</p>
				<h1 className="hero__title">
					Things you didn't know
					<br />
					you <em>needed</em>.
				</h1>
				<p className="hero__lead">
					A hand-picked little corner of the internet: wearables, shiny things
					and gadgets, all in one cart.
				</p>
				<Link to="/shop" className="btn btn--primary btn--lg">
					Start shopping →
				</Link>
				<div className="hero__orb hero__orb--a" aria-hidden="true" />
				<div className="hero__orb hero__orb--b" aria-hidden="true" />
			</section>

			<section className="perks" aria-label="Why shop with us">
				{PERKS.map((p) => (
					<div key={p.title} className="perk">
						<span className="perk__icon" aria-hidden="true">
							{p.icon}
						</span>
						<h3>{p.title}</h3>
						<p>{p.text}</p>
					</div>
				))}
			</section>

			{featured.length > 0 && (
				<section>
					<h2 className="section-title">Top rated right now</h2>
					<div className="featured">
						{featured.map((p) => (
							<Link key={p.id} to={`/shop/${p.id}`} className="featured__item">
								<img src={p.image} alt="" />
								<span className="featured__title">{p.title}</span>
								<span className="featured__price">{formatPrice(p.price)}</span>
							</Link>
						))}
					</div>
				</section>
			)}
		</>
	);
}
