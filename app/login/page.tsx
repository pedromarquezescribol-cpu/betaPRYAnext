import Link from "next/link";
import { Lock, ShieldCheck, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue text-white shadow-md">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">PrestamosYA</h1>
        <Badge className="bg-brand-lime text-slate-900 hover:bg-brand-lime/90">
          Web Superadministrador · Plataforma Multinegocio
        </Badge>
      </div>

      <Card className="w-full max-w-md border-border shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Acceso Superadmin</CardTitle>
          <CardDescription>
            Gestión centralizada de cuentas Admin y monitoreo global en solo
            lectura.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Usuario Superadmin</Label>
            <div className="relative">
              <User className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Input
                id="username"
                name="username"
                autoComplete="username"
                spellCheck={false}
                defaultValue="superadmin"
                className="pl-9"
                readOnly
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Lock className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                defaultValue="••••••••••••"
                className="pl-9"
                readOnly
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Link href="/" className="w-full">
            <Button className="w-full bg-brand-blue text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
              Ingresar al Dashboard Global
            </Button>
          </Link>
          <p className="text-center text-xs text-muted-foreground">
            Vista demostrativa sin autenticación activa · Rol{" "}
            <code className="font-mono text-foreground">Superadministrador</code>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
