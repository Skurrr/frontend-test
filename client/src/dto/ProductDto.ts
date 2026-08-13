interface ProductDto {
  id: string;
  title: string;
  price: number;
  currency: string;
  condition: string;
  location: string;
  seller: string;
  pickupOnly: boolean;
  sourceUrl: string;
  description: string;
  specs: ProductSpecs;
}

interface ProductSpecs {
  chip: string;
  cpuCores: number;
  gpuCores: number;
  ram: string;
  storage: string;
  display: string;
  color: string;
  keyboard: string;
  ports: string[];
}

export type { ProductDto, ProductSpecs };
