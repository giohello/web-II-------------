export default function Sidebar({ guessHistory }: { guessHistory: number[] }) {
  return (
    <div className="sidebar">
      <h3>Guess Amount: {guessHistory.length}</h3>
      <h4>Guess History</h4>
      {guessHistory.map((guess, index) => (
        <p key={index}>{guess}</p>
      ))}
    </div>
  );
}
