import { Suspense } from "react";
import { ProductsTable } from "../components/Product";

const ProductsRoutes = () => {
  return (
    <Suspense fallback={"loading..."}>
      <ProductsTable />
    </Suspense>
  );
};

export default ProductsRoutes;
