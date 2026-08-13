import useSWR from "swr";
import { ProductDto } from "../../dto/ProductDto";
import * as URL from "../url";

export const useProducts = (): {
  products: ProductDto[];
  isLoading: boolean;
  isError: any;
} => {
  const { data, error } = useSWR<ProductDto[]>(
    `${URL.LOCAL_HOST}${URL.PRODUCTS_API}`
  );

  return {
    products: data ?? [],
    isLoading: !error && !data,
    isError: error,
  };
};
