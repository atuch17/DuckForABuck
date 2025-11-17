import React from 'react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  name: string;
  setName: (name: string) => void;
  amount: number;
  setAmount: (amount: number) => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose, onConfirm, name, setName, amount, setAmount }) => {
  if (!isOpen) return null;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) {
      value = 1;
    }
    if (value > 100) { // Performance cap
      value = 100;
    }
    setAmount(value);
  }

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(amount);
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleConfirm}>
          <h2 className="text-2xl font-bold text-cyan-800 mb-2">¡Casi listo!</h2>
          <p className="text-slate-600 mb-6">Ingresa tu nombre y la cantidad que quieres donar.</p>
          
          <div className="mb-4">
            <label htmlFor="donorName" className="block text-sm font-medium text-slate-700 mb-1">Tu Nombre</label>
            <input
              id="donorName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Pato Anónimo"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
              maxLength={30}
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label htmlFor="duckAmount" className="block text-sm font-medium text-slate-700 mb-1">Cantidad a Donar ($)</label>
            <input
              id="duckAmount"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              min="1"
              max="100"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition"
            />
          </div>

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-slate-700 bg-slate-100 rounded-lg font-semibold hover:bg-slate-200 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-white bg-cyan-600 rounded-lg font-semibold hover:bg-cyan-700 transition"
            >
              Donar ${amount}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};