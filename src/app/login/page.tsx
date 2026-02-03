'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [usuari, setUsuari] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const sanitizeObjectKeys = (obj: any) => {
    const sanitizedObj: any = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            sanitizedObj[key.trim().toLowerCase()] = obj[key];
        }
    }
    return sanitizedObj;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/da08cqikrhmpb/search?usuari=${usuari}&password=${password}&sheet=usuaris`);
      
      if (!response.ok) {
        throw new Error('Error de connexió amb el servidor.');
      }
      
      const data = await response.json();

      if (data.length > 0) {
        const user = sanitizeObjectKeys(data[0]);
        const userDataToStore = {
            treballador: user.treballador || 'Usuari',
            empresa: user.empresa || '',
            rol: user.rol || 'client',
            usuari: (user.usuari || usuari).toString().trim()
        };
        localStorage.setItem('userData', JSON.stringify(userDataToStore));
        window.dispatchEvent(new Event('storage'));
        router.push('/dashboard');
      } else {
        setError('Dades incorrectes');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Hi ha hagut un error inesperat.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background">
      <div className="container flex items-center justify-center min-h-[calc(100vh-8rem)] py-12">
        <Card className="w-full max-w-md border-primary/20 bg-card/50 backdrop-blur">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold font-headline text-primary">Inicia Sessió</CardTitle>
            <CardDescription>Accedeix al teu panell de control gourmet.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="usuari">Usuari</Label>
                <Input
                  id="usuari"
                  type="text"
                  placeholder="El teu usuari"
                  value={usuari}
                  onChange={(e) => setUsuari(e.target.value)}
                  required
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contrasenya</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-background/50 border-primary/20 focus:border-primary"
                />
              </div>
              
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" disabled={isLoading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Entrant...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-5 w-5" />
                    Entrar
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}