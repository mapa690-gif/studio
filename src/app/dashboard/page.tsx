'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Building, Briefcase, LogOut, Loader2, FileText, Printer, ArrowLeft, AlertCircle } from 'lucide-react';
import { AllShipments } from '@/components/all-shipments';
import { ClientShipments } from '@/components/client-shipments';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

// Types from documents/page.tsx
type UserData = {
  treballador: string;
  empresa: string;
  rol: string;
  usuari: string;
  fiscalid?: string;
  adreca?: string;
  telefon?: string;
};

type DocumentLine = {
  id: string;
  num_factura: string;
  data: string;
  usuari: string;
  fpagament: string;
  concepte: string;
  preu_unitari: string;
  unitats: string;
  iva: string;
  dte: string;
  albara: string;
};

type Invoice = {
  invoiceNumber: string;
  date: string;
  paymentMethod: string;
  client: UserData;
  lines: {
    concept: string;
    unitPrice: number;
    quantity: number;
    discount: number;
    netTotal: number;
  }[];
  subtotal: number;
  taxBreakdown: {
    rate: number;
    base: number;
    amount: number;
  }[];
  grandTotal: number;
};

// Constants from documents/page.tsx
const OUR_COMPANY_DETAILS = {
  name: 'FCT Gourmet S.L.',
  nif: 'B-12345678',
  address: 'Calle Ficticia, 123, 08001 Barcelona, España',
  email: 'contacto@fct-gourmet.com',
  logoUrl: '/logomarc.png'
};

const LEGAL_FOOTER_TEXT = 'FCT Gourmet S.L. inscrita en el Registro Mercantil de Barcelona. En cumplimiento de la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales, le informamos que sus datos serán tratados con la finalidad de gestionar la relación comercial.';


export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // State from documents/page.tsx
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isLoadingInvoices, setIsLoadingInvoices] = useState(true);
  const [invoicesError, setInvoicesError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('userData');
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        setUserData(parsedData);
      } else {
        router.push('/login');
      }
    } catch (error) {
      console.error('Failed to parse user data from localStorage', error);
      router.push('/login');
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  // useEffect from documents/page.tsx, adapted for here
  useEffect(() => {
    if (!userData) return;

    const fetchInvoices = async () => {
      setIsLoadingInvoices(true);
      setInvoicesError(null);
      try {
        const [docsRes, usersRes] = await Promise.all([
          fetch('https://sheetdb.io/api/v1/da08cqikrhmpb?sheet=documents'),
          fetch('https://sheetdb.io/api/v1/da08cqikrhmpb?sheet=usuaris'),
        ]);

        if (!docsRes.ok || !usersRes.ok) {
          throw new Error('Error en la connexió amb la base de dades.');
        }

        const documentsRaw: any[] = await docsRes.json();
        const usersRaw: any[] = await usersRes.json();

        const sanitizeObjectKeys = <T extends {}>(data: any): T[] => {
          if (!Array.isArray(data)) return [];
          return data.map(item => {
            const sanitizedItem: any = {};
            for (const key in item) {
              if (Object.prototype.hasOwnProperty.call(item, key)) {
                sanitizedItem[key.trim()] = item[key];
              }
            }
            return sanitizedItem as T;
          });
        };
        
        const documents: DocumentLine[] = sanitizeObjectKeys<DocumentLine>(documentsRaw);
        const users: UserData[] = sanitizeObjectKeys<UserData>(usersRaw);
        
        const validDocuments = documents.filter(doc => doc.id && doc.num_factura);

        const userMap = new Map(users.map(u => [u.usuari.trim(), u]));
        
        const authorizedRoles = ['treballador', 'admin', 'administrador'];
        const isAdmin = userData && userData.rol && authorizedRoles.includes(userData.rol.trim().toLowerCase());

        const filteredDocs = isAdmin
          ? validDocuments
          : validDocuments.filter(doc => doc.usuari?.trim() === userData.usuari?.trim());

        const groupedByInvoice = filteredDocs.reduce((acc, doc) => {
          if (!doc.num_factura) return acc;
          const group = acc.get(doc.num_factura) || [];
          group.push(doc);
          acc.set(doc.num_factura, group);
          return acc;
        }, new Map<string, DocumentLine[]>());


        const processedInvoices: Invoice[] = Array.from(groupedByInvoice.values()).map(group => {
          const firstLine = group[0];
          const clientData = userMap.get(firstLine.usuari.trim());

          if (!clientData) {
            console.warn(`Client not found for user: ${firstLine.usuari}`);
            return null;
          }

          let subtotal = 0;
          const taxBreakdownAgg: Record<number, { base: number, amount: number }> = {};

          const lines = group.map(line => {
            const quantity = parseFloat(line.unitats) || 0;
            const unitPrice = parseFloat(line.preu_unitari) || 0;
            const discount = parseFloat(line.dte) || 0;
            const taxRate = parseFloat(line.iva) || 0;

            const lineTotal = quantity * unitPrice;
            const discountAmount = lineTotal * (discount / 100);
            const taxableAmount = lineTotal - discountAmount;
            const taxAmount = taxableAmount * (taxRate / 100);

            subtotal += taxableAmount;
            
            if (!taxBreakdownAgg[taxRate]) {
              taxBreakdownAgg[taxRate] = { base: 0, amount: 0 };
            }
            taxBreakdownAgg[taxRate].base += taxableAmount;
            taxBreakdownAgg[taxRate].amount += taxAmount;

            return {
              concept: line.concepte,
              quantity,
              unitPrice,
              discount,
              taxRate,
              netTotal: taxableAmount,
            };
          });

          const taxBreakdown = Object.entries(taxBreakdownAgg).map(([rate, values]) => ({
            rate: parseFloat(rate),
            ...values
          }));

          const grandTotal = subtotal + taxBreakdown.reduce((acc, tax) => acc + tax.amount, 0);

          return {
            invoiceNumber: firstLine.num_factura,
            date: firstLine.data,
            paymentMethod: firstLine.fpagament,
            client: clientData,
            lines,
            subtotal,
            taxBreakdown,
            grandTotal,
          };
        }).filter((invoice): invoice is Invoice => invoice !== null);
        
        setInvoices(processedInvoices.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

      } catch (err) {
        setInvoicesError(err instanceof Error ? err.message : 'Ha ocorregut un error inesperat.');
        console.error(err);
      } finally {
        setIsLoadingInvoices(false);
      }
    };

    fetchInvoices();
  }, [userData]);


  const handleLogout = () => {
    localStorage.removeItem('userData');
    router.push('/login');
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading || !userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-4">Carregant dades...</p>
      </div>
    );
  }

  if (selectedInvoice) {
    return (
      <div className="container py-12 md:py-16 bg-background">
        <div className="mb-8 flex justify-between items-center print:hidden">
            <Button variant="outline" onClick={() => setSelectedInvoice(null)}>
                <ArrowLeft className="mr-2" /> Tornar a l'Àrea Client
            </Button>
            <Button onClick={handlePrint}>
                <Printer className="mr-2" /> Imprimir PDF
            </Button>
        </div>
        <Card id="zona-factura" className="p-8 mx-auto bg-white text-black font-sans shadow-lg max-w-4xl">
            <header className="grid grid-cols-2 gap-8 mb-10">
                <div>
                    <Image src={OUR_COMPANY_DETAILS.logoUrl} alt="Logo FCT Gourmet" width={180} height={50} className="object-contain"/>
                    <div className="mt-4 text-sm">
                        <p className="font-bold">{OUR_COMPANY_DETAILS.name}</p>
                        <p>{OUR_COMPANY_DETAILS.address}</p>
                        <p>NIF: {OUR_COMPANY_DETAILS.nif}</p>
                        <p>{OUR_COMPANY_DETAILS.email}</p>
                    </div>
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-bold text-gray-800">FACTURA</h2>
                    <p className="text-lg mt-2">#{selectedInvoice.invoiceNumber}</p>
                    <p className="text-sm text-gray-600 mt-1">Data: {new Date(selectedInvoice.date).toLocaleDateString('es-ES')}</p>
                </div>
            </header>

            <section className="bg-gray-100 p-4 rounded-lg mb-10">
                <h3 className="font-semibold text-gray-600 mb-2">Client:</h3>
                <p className="font-bold text-lg">{selectedInvoice.client.empresa}</p>
                <p>NIF: {selectedInvoice.client.fiscalid}</p>
                <p>{selectedInvoice.client.adreca}</p>
                <p>Tel: {selectedInvoice.client.telefon}</p>
            </section>
            
            <main>
              <Table className="text-sm">
                  <TableHeader>
                      <TableRow className="bg-gray-200">
                          <TableHead className="w-[50%]">Concepte</TableHead>
                          <TableHead className="text-right">P. Unitari</TableHead>
                          <TableHead className="text-center">Uds.</TableHead>
                          <TableHead className="text-right">Dte.</TableHead>
                          <TableHead className="text-right">Total Net</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {selectedInvoice.lines.map((line, index) => (
                          <TableRow key={index} className="border-b border-gray-200">
                              <TableCell className="font-medium py-2">{line.concept}</TableCell>
                              <TableCell className="text-right py-2">{line.unitPrice.toFixed(2)}€</TableCell>
                              <TableCell className="text-center py-2">{line.quantity}</TableCell>
                              <TableCell className="text-right py-2">{line.discount > 0 ? `${line.discount.toFixed(2)}%` : '-'}</TableCell>
                              <TableCell className="text-right py-2 font-medium">{line.netTotal.toFixed(2)}€</TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
            </main>
            
            <section className="flex justify-end mt-8">
                <div className="w-full max-w-sm">
                    <div className="grid grid-cols-2 gap-y-2 text-sm mb-2">
                        <p>Base Imposable:</p><p className="text-right font-medium">{selectedInvoice.subtotal.toFixed(2)}€</p>
                    </div>
                    <Separator className="my-2 bg-gray-300" />
                     <div className="grid grid-cols-2 gap-y-2 text-sm">
                        {selectedInvoice.taxBreakdown.map(tax => (
                          <div key={tax.rate} className="contents">
                            <p>Quota IVA ({tax.rate}% sobre {tax.base.toFixed(2)}€):</p>
                            <p className="text-right">{tax.amount.toFixed(2)}€</p>
                          </div>
                        ))}
                    </div>
                    <Separator className="my-2 bg-gray-300" />
                    <div className="grid grid-cols-2 gap-y-2 text-lg font-bold">
                        <p>TOTAL A PAGAR:</p><p className="text-right">{selectedInvoice.grandTotal.toFixed(2)}€</p>
                    </div>
                </div>
            </section>

            <section className="mt-10 text-sm text-gray-600">
                <p><span className="font-semibold">Mètode de pagament:</span> {selectedInvoice.paymentMethod}</p>
            </section>

            <footer className="mt-12 pt-4 border-t border-gray-300 text-xs text-gray-500 text-center">
                <p>{LEGAL_FOOTER_TEXT}</p>
            </footer>
        </Card>
      </div>
    );
  }

  const userRole = userData.rol.toLowerCase().trim();
  const isAdminOrWorker = ['treballador', 'admin', 'administrador'].includes(userRole);

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Àrea Client</h1>
          <p className="mt-4 text-lg text-muted-foreground">Benvingut, {userData.treballador}. Gestiona la teva informació i activitat.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">El Teu Perfil</CardTitle>
                <CardDescription>Aquestes són les dades del teu compte.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <User className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Nom Complet</p>
                    <p className="font-semibold">{userData.treballador}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Building className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Empresa</p>
                    <p className="font-semibold">{userData.empresa}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Briefcase className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Rol</p>
                    <p className="font-semibold capitalize">{userData.rol}</p>
                  </div>
                </div>
                <Button onClick={handleLogout} variant="outline" className="w-full mt-4">
                  <LogOut className="mr-2 h-4 w-4" />
                  Tancar Sessió
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <main className="lg:col-span-2">
            <Tabs defaultValue="shipments">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="shipments">Els Teus Enviaments</TabsTrigger>
                <TabsTrigger value="invoices">Les Teves Factures</TabsTrigger>
              </TabsList>
              <TabsContent value="shipments" className="mt-6">
                {isAdminOrWorker ? (
                    <AllShipments />
                ) : (
                  <ClientShipments userName={userData.usuari} />
                )}
              </TabsContent>
              <TabsContent value="invoices" className="mt-6">
                 {isLoadingInvoices ? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="ml-4 text-muted-foreground">Carregant factures...</p>
                    </div>
                ) : invoicesError ? (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{invoicesError}</AlertDescription>
                    </Alert>
                ) : invoices.length === 0 ? (
                    <Card className="text-center py-20">
                        <CardContent>
                            <FileText className="mx-auto h-16 w-16 text-muted-foreground" />
                            <h2 className="mt-6 text-2xl font-semibold">No s'han trobat factures</h2>
                            <p className="mt-2 text-muted-foreground">Actualment no hi ha cap factura per mostrar.</p>
                        </CardContent>
                    </Card>
                ) : (
                  <div className="space-y-4">
                    {invoices.map(invoice => (
                      <Card key={invoice.invoiceNumber} className="hover:bg-card/80 transition-colors">
                        <CardHeader>
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                                <div>
                                    <CardTitle className="font-headline text-2xl text-primary">Factura #{invoice.invoiceNumber}</CardTitle>
                                    <CardDescription>Data: {new Date(invoice.date).toLocaleDateString('es-ES')}</CardDescription>
                                    {isAdminOrWorker && (
                                        <CardDescription>Client: {invoice.client.empresa}</CardDescription>
                                    )}
                                </div>
                                <div className="text-left md:text-right">
                                    <p className="text-2xl font-bold">{invoice.grandTotal.toFixed(2)}€</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Button onClick={() => setSelectedInvoice(invoice)}>
                                <FileText className="mr-2 h-4 w-4" /> Veure Detall
                            </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  );
}
