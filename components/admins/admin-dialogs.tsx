"use client";

import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminTenant } from "@/lib/mock-data";

export type AdminModalState =
  | { type: "none" }
  | { type: "create" }
  | { type: "edit"; admin: AdminTenant }
  | { type: "password"; admin: AdminTenant }
  | { type: "toggle"; admin: AdminTenant };

interface AdminDialogsProps {
  modal: AdminModalState;
  onClose: () => void;
}

/**
 * Diálogos de gestión de cuentas Admin (alta, edición, reseteo de clave y activación).
 */
export function AdminDialogs({ modal, onClose }: AdminDialogsProps) {
  return (
    <>
      <Dialog
        open={modal.type === "create"}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl">
              Crear Nuevo Administrador
            </DialogTitle>
            <DialogDescription className="text-sm">
              Crea una cuenta para que un prestamista ingrese a la aplicación
              móvil PrestamosYA.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="create-name" className="text-sm font-semibold">
                Nombre completo
              </Label>
              <Input
                id="create-name"
                name="name"
                autoComplete="name"
                placeholder="Ej. Patricia Morales"
                className="h-11 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-username" className="text-sm font-semibold">
                Usuario de ingreso (3 a 20 letras)
              </Label>
              <Input
                id="create-username"
                name="username"
                autoComplete="username"
                spellCheck={false}
                placeholder="Ej. pmorales"
                className="h-11 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-pass" className="text-sm font-semibold">
                Contraseña inicial
              </Label>
              <Input
                id="create-pass"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                className="h-11 text-base"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              className="h-11 px-5 text-base"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              className="h-11 bg-brand-blue px-5 text-base text-white dark:bg-brand-sky dark:text-slate-950"
              onClick={onClose}
            >
              Crear Cuenta
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={modal.type === "edit"}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl">Editar Administrador</DialogTitle>
            <DialogDescription className="text-sm">
              Modifica el nombre o usuario con el que inicia sesión en su
              celular.
            </DialogDescription>
          </DialogHeader>
          {modal.type === "edit" && (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-sm font-semibold">
                  Nombre completo
                </Label>
                <Input
                  id="edit-name"
                  defaultValue={modal.admin.name}
                  className="h-11 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="edit-username"
                  className="text-sm font-semibold"
                >
                  Usuario
                </Label>
                <Input
                  id="edit-username"
                  defaultValue={modal.admin.username}
                  className="h-11 text-base"
                />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              className="h-11 px-5 text-base"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              className="h-11 bg-brand-blue px-5 text-base text-white dark:bg-brand-sky dark:text-slate-950"
              onClick={onClose}
            >
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={modal.type === "password"}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl">Cambiar Contraseña</DialogTitle>
            <DialogDescription className="text-sm">
              Asigna una nueva contraseña temporal para{" "}
              {modal.type === "password" ? modal.admin.name : ""}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="new-pass" className="text-sm font-semibold">
                Nueva contraseña temporal
              </Label>
              <Input
                id="new-pass"
                name="new-password"
                type="password"
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                className="h-11 text-base"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              className="h-11 px-5 text-base"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              className="h-11 bg-brand-blue px-5 text-base text-white dark:bg-brand-sky dark:text-slate-950"
              onClick={onClose}
            >
              Guardar Contraseña
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={modal.type === "toggle"}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <ShieldAlert className="h-6 w-6 text-amber-500" />
              {modal.type === "toggle" && modal.admin.isActive
                ? "¿Desactivar esta cuenta?"
                : "¿Volver a activar esta cuenta?"}
            </DialogTitle>
            <DialogDescription className="pt-2 text-base">
              {modal.type === "toggle" && modal.admin.isActive
                ? `Si desactivas a ${modal.admin.name} (${modal.admin.businessName}), se cerrará su sesión en la aplicación móvil y no podrá ingresar hasta que la actives de nuevo.`
                : modal.type === "toggle"
                  ? `Se habilitará nuevamente el acceso a la aplicación móvil para ${modal.admin.name}.`
                  : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              className="h-11 px-5 text-base"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              variant={
                modal.type === "toggle" && modal.admin.isActive
                  ? "destructive"
                  : "default"
              }
              className="h-11 px-5 text-base"
              onClick={onClose}
            >
              Sí, confirmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
