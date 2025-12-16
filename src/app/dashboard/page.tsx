'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Building, Briefcase } from 'lucide-react';

type UserData = {
  nom: string;
  empresa: string;
  rol: string;
};

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null);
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
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userData');
    router.push('/login');
  };

  if (!userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Redirigint a l'inici de sessió...</p>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Benvingut a la teva zona privada, {userData.nom}</h1>
          <p className="mt-4 text-lg text-muted-foreground">Gestiona la teva informació i preferències.</p>
        </header>

        <main className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Les Teves Dades</CardTitle>
              <CardDescription>Aquesta és la informació associada al teu compte.</CardDescription>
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
                Sortir
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
