'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Truck } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import Link from 'next/link';
import { Button } from './ui/button';

type Shipment = {
  tracking_code: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
  client: string;
};

const statusVariant: Record<string, "default" | "secondary" | "destructive"> = {
  'LLIURAT': 'default',
  'EN CIRCULACIÓ': 'secondary',
  'MAGATZEM': 'destructive',
};

type ClientShipmentsProps = {
    userName: string;
};

export function ClientShipments({ userName }: ClientShipmentsProps) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userName) return;

    const fetchShipments = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://sheetdb.io/api/v1/da08cqikrhmpb/search?client=${userName}`);
        if (!response.ok) {
          throw new Error('No s\'ha pogut connectar amb la base de dades.');
        }
        const data: Shipment[] = await response.json();
        setShipments(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ha ocorregut un error inesperat.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchShipments();
  }, [userName]);

  if (isLoading) {
    return (
        <Card>
            <CardContent className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Carregant els teus enviaments...</p>
            </CardContent>
        </Card>
    );
  }

  if (error) {
    return (
       <Alert variant="destructive">
         <AlertTitle>Error</AlertTitle>
         <AlertDescription>{error}</AlertDescription>
       </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Els Teus Enviaments</CardTitle>
        <CardDescription>Aquí pots veure l'estat dels teus enviaments actuals.</CardDescription>
      </CardHeader>
      <CardContent>
        {shipments.length > 0 ? (
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Codi</TableHead>
                  <TableHead>Origen</TableHead>
                  <TableHead>Destí</TableHead>
                  <TableHead>Estat</TableHead>
                  <TableHead>Ubicació</TableHead>
                  <TableHead className="text-right">ETA</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shipments.map((shipment) => (
                  <TableRow key={shipment.tracking_code}>
                    <TableCell className="font-mono text-xs">{shipment.tracking_code}</TableCell>
                    <TableCell>{shipment.origin}</TableCell>
                    <TableCell>{shipment.destination}</TableCell>
                    <TableCell>
                       <Badge variant={statusVariant[shipment.status.toUpperCase()] || 'secondary'}>
                        {shipment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{shipment.location}</TableCell>
                    <TableCell className="text-right">{shipment.eta}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
            <div className="text-center py-12">
                <Truck className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">No tens cap enviament actiu</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                    Quan facis una comanda, aquí podràs veure el seu estat.
                </p>
                <Button asChild className="mt-6">
                    <Link href="/jamones">Explorar Productes</Link>
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
