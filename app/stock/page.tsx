import StockTable from "../components/StockTable";
import CartSummary from "../components/CartSummary";
import { api } from "../libs/useAxios";
import { Istock } from "../model/stock";

async function getProducts(): Promise<Istock[]> {
  const res = await api.get("/stock");
  return res.data;
}

export default async function StockPage() {
  const products = await getProducts();

  return (
    <div style={{ padding: 40 }}>
      <h1>Stock Products</h1>
      <StockTable products={products} />
      <CartSummary />
    </div>
  );
}