import useSWR from "swr";
import { ProductDto } from "../../dto/ProductDto";
import * as URL from "../url";

export const useProduct = (
  id: string | undefined
): {
  product: ProductDto | undefined;
  isLoading: boolean;
  isError: any;
} => {
  const { data, error } = useSWR<ProductDto>(
    id ? `${URL.LOCAL_HOST}${URL.PRODUCTS_API}/${id}` : null
  );

  return {
    product: data || undefined,
    isLoading: !error && !data,
    isError: error,
  };
};
