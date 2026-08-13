import React from "react";
import { useParams } from "react-router-dom";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { useProduct } from "../../api/products/useProduct";
import { formatPrice } from "./formatPrice";
import "./ProductDetails.css";

// TODO: move data fetch to page/view component
const ViewProductDetails = () => {
  const { id } = useParams();
  const { product, isError, isLoading } = useProduct(id);

  // TODO: add Loading component
  if (isLoading) {
    return <div>Loading....</div>;
  }

  // TODO: add error bounduary or error handler
  if (isError) {
    return <div>Error</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="ProductDetails--container">
      <div className="ProductDetails--header">
        <h1>{product.title}</h1>
        <div className="ProductDetails--price">
          {formatPrice(product.price, product.currency)}
        </div>
        <div className="ProductDetails--tags">
          <Chip label={product.condition} color="success" size="small" />
          {product.pickupOnly && (
            <Chip label="Pickup only" variant="outlined" size="small" />
          )}
        </div>
      </div>

      <div className="ProductDetails--main">
        <div className="ProductDetails--specs">
          <h2>Specifications</h2>
          <ul>
            <li>Chip: {product.specs.chip}</li>
            <li>
              CPU / GPU: {product.specs.cpuCores}-core CPU,{" "}
              {product.specs.gpuCores}-core GPU
            </li>
            <li>Memory: {product.specs.ram}</li>
            <li>Storage: {product.specs.storage}</li>
            <li>Display: {product.specs.display}</li>
            <li>Color: {product.specs.color}</li>
            <li>Keyboard: {product.specs.keyboard}</li>
            <li>Ports: {product.specs.ports.join(", ")}</li>
          </ul>
        </div>

        <div className="ProductDetails--info">
          <h2>Listing Details</h2>
          <ul>
            <li>Seller: {product.seller}</li>
            <li>Location: {product.location}</li>
            <li>Condition: {product.condition}</li>
          </ul>
          <p className="ProductDetails--description">{product.description}</p>
          <Button
            href={product.sourceUrl}
            target="_blank"
            rel="noreferrer"
            variant="contained"
          >
            View original listing
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ViewProductDetails;
