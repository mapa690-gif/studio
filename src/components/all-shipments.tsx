'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type Shipment = {
  tracking_code: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  eta: string;
};

const statusVariant: Record<string, "default" | "secondary" | "destructive"> = {
  'LLIURAT': 'default',
  'EN CIRCULACIÓ': 'secondary',
  'MAGATZEM': 'destructive',
};

export function AllShipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchShipments = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('https://sheetdb.io/api/v1/da08cqikrhmpb');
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
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Panell de Control d'Enviaments</CardTitle>
        <CardDescription>Aquí pots veure l'estat de tots els enviaments registrats.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Carregant enviaments...</p>
          </div>
        ) : error ? (
           <Alert variant="destructive">
             <AlertTitle>Error</AlertTitle>
             <AlertDescription>{error}</AlertDescription>
           </Alert>
        ) : (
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
        )}
      </CardContent>
    </Card>
  );
}
