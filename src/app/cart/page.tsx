'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trash2, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Tu Carrito</h1>
          <p className="mt-2 text-muted-foreground">
            Tienes {itemCount} {itemCount === 1 ? 'producto' : 'productos'} en tu carrito.
          </p>
        </header>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-semibold">Tu carrito está vacío</h2>
            <p className="mt-2 text-muted-foreground">Parece que aún no has añadido nada. ¡Explora nuestros productos!</p>
            <Button asChild className="mt-6">
              <Link href="/jamones">Ver Jamones</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px] hidden md:table-cell">Imagen</TableHead>
                      <TableHead>Producto</TableHead>
                      <TableHead className="text-center">Cantidad</TableHead>
                      <TableHead className="text-right">Precio</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cartItems.map((item) => {
                      const image = PlaceHolderImages.find((p) => p.id === item.imageId);
                      return (
                        <TableRow key={item.id}>
                          <TableCell className="hidden md:table-cell">
                            {image && (
                              <Image
                                src={image.imageUrl}
                                alt={item.name}
                                width={64}
                                height={64}
                                className="rounded-md object-cover"
                                data-ai-hint={image.imageHint}
                              />
                            )}
                          </TableCell>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                              className="w-20 mx-auto text-center"
                            />
                          </TableCell>
                          <TableCell className="text-right">{item.price.toFixed(2)}€</TableCell>
                          <TableCell className="text-right">{(item.price * item.quantity).toFixed(2)}€</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4 text-muted-foreground" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="p-6 border rounded-lg bg-card sticky top-24">
                <h2 className="text-2xl font-headline font-semibold mb-4">Resumen del Pedido</h2>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{cartTotal.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío</span>
                    <span>Gratis</span>
                  </div>
                  <hr/>
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>{cartTotal.toFixed(2)}€</span>
                  </div>
                </div>
                <Button asChild size="lg" className="w-full mt-6">
                  <Link href="/checkout">Proceder al Pago</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
