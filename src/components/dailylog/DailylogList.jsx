function DaiylogList({ dailylogs }) {
  return (
    <div>
      <h1>Alle daglige logge</h1>
      {dailylogs.map((log) => (
        <div key={log.id}>
          <p>Date: {log.date}</p>
          <p>Calories: {log.calories}</p>
        </div>
      ))}
    </div>
  );
}
export default DaiylogList;
