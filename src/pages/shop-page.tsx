import { fetchProducts } from "../api/products";
import { useAsync } from "../api/use-async";
import { ProductCard } from "../components/product-card";
import { ErrorMessage, Loading } from "../components/status";

export function ShopPage() {
	const { data, loading, error } = useAsync(fetchProducts, "all");

	return (
		<section>
			<h1 className="page-title">Shop</h1>
			{loading && <Loading label="Loading products…" />}
			{error && <ErrorMessage message={error} />}
			{data && (
				<div className="grid">
					{data.map((p) => (
						<ProductCard key={p.id} product={p} />
					))}
				</div>
			)}
		</section>
	);
}
