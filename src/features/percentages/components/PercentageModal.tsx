import type { ReactNode } from "react";

interface IPercentageModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

function PercentageModal({
  title,
  children,
  onClose,
}: IPercentageModalProps) {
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

export default PercentageModal;