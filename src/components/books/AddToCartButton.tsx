"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

interface AddToCartButtonProps {
  bookId: string;
}

export function AddToCartButton({ bookId }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <Button type="button" onClick={() => addItem(bookId, "physical")}>
      <ShoppingCart className="h-4 w-4" aria-hidden />
      Add to Cart
    </Button>
  );
}
