'use client';

import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ShoppingCart, ArrowLeft } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();

  const orderDetails = cartItems
    .map((item) => `${item.name} x ${item.quantity} (${(item.price * item.quantity).toFixed(2)}€)`)
    .join("\n");

  if (cartItems.length === 0) {
    return (
      <div className="bg-background min-h-[70vh] flex flex-col items-center justify-center p-4">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-bold mb-2">Tu carrito está vacío</h2>
        <p className="text-muted-foreground mb-6">No puedes finalizar una compra sin productos.</p>
        <Button asChild>
          <Link href="/jamones">Ir al catálogo</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="mb-12">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/cart">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver al carrito
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Finalizar Compra</h1>
        </header>
        
        <form action="https://formspree.io/f/xovgwkaq" method="POST" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hidden fields for order info */}
          <input type="hidden" name="_subject" value="Nuevo pedido en Jamón Delicatessen" />
          <input type="hidden" name="Detalle del Pedido" value={orderDetails} />
          <input type="hidden" name="Total Pedido" value={`${cartTotal.toFixed(2)}€`} />

          <div className="space-y-8">
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Información de Envío</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="tu@email.com" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Nombre</Label>
                    <Input id="firstName" name="nombre" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Apellidos</Label>
                    <Input id="lastName" name="apellidos" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Dirección Completa</Label>
                  <Input id="address" name="direccion" required />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="city">Ciudad</Label>
                    <Input id="city" name="ciudad" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">Código Postal</Label>
                    <Input id="zip" name="cp" required />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Información de Pago</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="card-number">Número de Tarjeta</Label>
                  <Input id="card-number" name="tarjeta" placeholder="•••• •••• •••• ••••" required />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="expiry">Fecha de Expiración</Label>
                    <Input id="expiry" name="expiracion" placeholder="MM / YY" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvc">CVC</Label>
                    <Input id="cvc" name="cvc" placeholder="•••" required />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 italic">
                  * Pago seguro procesado de forma simulada para esta demo.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky top-24 self-start">
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="bg-primary/5">
                <CardTitle className="font-headline text-2xl text-primary">Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} <span className="text-primary font-bold">x {item.quantity}</span>
                      </span>
                      <span className="font-medium">{(item.price * item.quantity).toFixed(2)}€</span>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{cartTotal.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío</span>
                    <span className="text-green-500 font-medium">Gratis</span>
                  </div>
                </div>
                <Separator className="bg-primary/20" />
                <div className="flex justify-between font-bold text-2xl text-primary">
                  <span>Total</span>
                  <span>{cartTotal.toFixed(2)}€</span>
                </div>
                <Button type="submit" size="lg" className="w-full mt-6 shadow-md hover:shadow-lg transition-all bg-primary text-primary-foreground">
                  Confirmar Pedido
                </Button>
                <p className="text-center text-xs text-muted-foreground pt-4">
                  Al confirmar, recibirás un correo con los detalles de tu compra.
                </p>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </div>
  );
}
