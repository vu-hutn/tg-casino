export function BetInput({ value, onChange, disabled }: {
  value: number; onChange: (v: number) => void; disabled?: boolean;
}) {
  return (
    <input type="number" className="bet-input" value={value}
      onChange={e => onChange(Math.max(0, Number(e.target.value) || 0))}
      disabled={disabled} />
  );
}

export function QuickBets({ onPick, balance, disabled }: {
  onPick: (v: number) => void; balance: number; disabled?: boolean;
}) {
  const opts = [30, 100, 250, Math.min(1000, Math.max(30, balance))];
  return (
    <div className="bet-controls">
      {opts.map(o => (
        <button key={o} disabled={disabled} onClick={() => onPick(o)}>+{o}</button>
      ))}
    </div>
  );
}
