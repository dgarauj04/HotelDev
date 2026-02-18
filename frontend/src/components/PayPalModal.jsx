import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { X } from "lucide-react";

export default function PayPalModal({ isOpen, onClose }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="paypal-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-medium">
            Apoiar Via PayPal
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Sua contribuição nos ajuda a continuar oferecendo experiências únicas.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="text-center space-y-4">
            <p className="text-sm font-light">
              Para fazer uma doação, envie para nossa conta PayPal:
            </p>
            <div className="bg-secondary p-4 border border-accent-gold">
              <p className="text-accent-gold font-medium tracking-wide">
                donations@hoteldev.com
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Ou escaneie o QR code abaixo com o aplicativo PayPal:
            </p>
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-secondary border  flex items-center justify-center">
                <span className="text-xs text-muted-foreground text-center px-4">
                  [QR Code PayPal]
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            data-testid="close-paypal-modal"
            className="btn-primary"
          >
            Fechar
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}