'use client';

import { useState, type FormEvent } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Search, Package, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type ShipmentStatus = 'En magatzem' | 'En trànsit' | 'Lliurat';

type ShipmentData = {
  tracking_code: string;
  origen: string;
  desti: string;
  eta: string;
  estat: ShipmentStatus;
  ubicacio_actual: string;
};

const statusConfig: Record<ShipmentStatus, { progress: number; color: string; label: string }> = {
  'En magatzem': { progress: 10, color: 'bg-yellow-500', label: 'En almacén' },
  'En trànsit': { progress: 50, color: 'bg-blue-500', label: 'En tránsito' },
  'Lliurat': { progress: 100, color: 'bg-green-500', label: 'Entregado' },
};

export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!trackingCode) {
      setError('Por favor, introduce un código de seguimiento.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setShipment(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/da08cqikrhmpb/search?tracking_code=${trackingCode}`);
      if (!response.ok) {
        throw new Error('Error al contactar con el servidor.');
      }
      const data: ShipmentData[] = await response.json();

      if (data.length > 0) {
        setShipment(data[0]);
      } else {
        setError('Codi no trobat. Revisa el código e inténtalo de nuevo.');
      }
    } catch (err) {
      setError('Ha ocurrido un error inesperado. Por favor, inténtalo más tarde.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatus = shipment ? statusConfig[shipment.estat] : null;
  
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-4xl py-12 md:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Localiza el teu enviament</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Introduce tu código de seguimiento para ver el estado actual de tu pedido.
          </p>
        </header>

        <Card className="max-w-2xl mx-auto mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <Input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Ej: FCTG-12345"
                className="flex-grow text-lg"
              />
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Buscando...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" />
                    Cercar
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {shipment && currentStatus && (
          <Card className="max-w-2xl mx-auto animate-in fade-in-50 duration-500">
            <CardHeader>
              <CardTitle className="flex items-center justify-between font-headline text-2xl">
                <span>Resultado del Envío</span>
                <span className="text-sm font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                  {shipment.tracking_code}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-muted-foreground text-sm">
                  <span>En almacén</span>
                  <span>En tránsito</span>
                  <span>Entregado</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full transition-all duration-700 ${currentStatus.color}`} 
                    style={{ width: `${currentStatus.progress}%` }}>
                  </div>
                </div>
                <div className="text-center font-semibold text-primary text-lg">
                  {currentStatus.label}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Origen</p>
                    <p className="font-medium">{shipment.origen}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Destino</p>
                    <p className="font-medium">{shipment.desti}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Ubicación Actual</p>
                    <p className="font-medium">{shipment.ubicacio_actual}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-muted-foreground">Data prevista (ETA)</p>
                    <p className="font-medium">{shipment.eta}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
