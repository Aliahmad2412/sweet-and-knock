export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    category: string;
    image_url: string;
    is_featured: boolean;
    in_stock: boolean;
  }
  
  export interface CartItem extends Product {
    quantity: number;
  }