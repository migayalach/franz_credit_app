import type { ReactNode } from "react";

interface IStateModalProps {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

function StateModal({ title, children, onClose }: IStateModalProps) {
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

export default StateModal;