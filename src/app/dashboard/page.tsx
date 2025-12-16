'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Building, Briefcase, LogOut, Truck } from 'lucide-react';
import Link from 'next/link';
import { AllShipments } from '@/components/all-shipments';

type UserData = {
  nom: string;
  empresa: string;
  rol: string;
};

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('userData');
      if (storedData) {
        setUserData(JSON.parse(storedData));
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

  const handleLogout = () => {
    localStorage.removeItem('userData');
    router.push('/login');
  };

  if (isLoading || !userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Carregant dades...</p>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Benvingut, {userData.nom}</h1>
          <p className="mt-4 text-lg text-muted-foreground">Gestiona la teva informació i activitat.</p>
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
                    <p className="font-semibold">{userData.nom}</p>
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
            {userData.rol.toLowerCase() === 'treballador' ? (
                <AllShipments />
            ) : (
              <Card className="h-full flex flex-col items-center justify-center text-center p-8">
                  <Truck className="h-16 w-16 text-primary mb-4" />
                  <CardTitle className="font-headline text-2xl mb-2">Consulta els teus enviaments</CardTitle>
                  <CardDescription className="mb-6 max-w-sm">
                    Introdueix el teu codi de seguiment per veure l'estat actual del teu pernil.
                  </CardDescription>
                  <Button asChild size="lg">
                    <Link href="/tracking">Anar a Seguiment d'Enviaments</Link>
                  </Button>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
