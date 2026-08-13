import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../api/products/useProducts";
import { formatPrice } from "./formatPrice";
import "./ProductsTable.css";

export default function ProductsTable() {
  const { products, isLoading, isError } = useProducts();
  let navigate = useNavigate();

  // TODO: add Loading component
  if (isLoading) {
    return <div>Loading....</div>;
  }

  // TODO: add error bounduary or error handler
  if (isError) {
    return <div>Error</div>;
  }

  return (
    <div className="Products-table">
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="products table">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Condition</TableCell>
              <TableCell align="right">Location</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow
                key={product.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {product.title}
                </TableCell>
                <TableCell align="right">
                  {formatPrice(product.price, product.currency)}
                </TableCell>
                <TableCell align="right">{product.condition}</TableCell>
                <TableCell align="right">{product.location}</TableCell>
                <TableCell align="right">
                  <Button
                    onClick={() => {
                      navigate(`/products/${product.id}`);
                    }}
                    variant="contained"
                  >
                    Go to detail page
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
