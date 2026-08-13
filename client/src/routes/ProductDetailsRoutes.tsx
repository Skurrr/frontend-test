import { Suspense } from "react";
import { ViewProductDetails } from "../components/Product";

const ProductDetailsRoutes = () => {
  return (
    <Suspense fallback={"loading..."}>
      <ViewProductDetails />
    </Suspense>
  );
};

export default ProductDetailsRoutes;
