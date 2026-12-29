
type HeaderProps = {
  openCount: number;
};

export default function Header({ openCount }: HeaderProps) {
  return (
    <header className="app-header">
      <div>
        <h1>TaskFlow</h1>
        <p>Plan less. Do more.</p>
      </div>

      <div className="task-summary">
        <strong>{openCount}</strong>
        <span>tasks left</span>
      </div>
    </header>
  );
}
