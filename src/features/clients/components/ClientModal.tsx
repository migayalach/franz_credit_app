import type { ReactNode } from "react";

interface IClientModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

function ClientModal({
  title,
  children,
  onClose,
}: IClientModalProps) {
  return (
    <div>
      <div>
        <h2>{title}</h2>

        <button type="button" onClick={onClose}>
          Cerrar
        </button>
      </div>

      {children}
    </div>
  );
}

export default ClientModal;