import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactoPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold font-headline text-primary mb-6">Informació de Contacte</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">Adreça</h3>
                  <p>Carrer Fictici, 123, 08001 Barcelona, Espanya</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">Correu Electrònic</h3>
                  <p>contacte@fct-gourmet.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground">Telèfon</h3>
                  <p>+34 931 234 567</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline">Envia'ns un Missatge</CardTitle>
              <CardDescription>
                Tens alguna pregunta? Omple el formulari.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input id="name" placeholder="El teu nom" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correu Electrònic</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Assumpte</Label>
                  <Input id="subject" placeholder="Assumpte del teu missatge" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Missatge</Label>
                  <Textarea id="message" placeholder="Escriu el teu missatge aquí..." rows={5} />
                </div>
                <Button type="submit" className="w-full" size="lg">Enviar Missatge</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
