function CreateDailylog({ onCreate }) {

    function handleCreate() {

        const newLog = {
            id: Date.now(),
            date: "2026-11-20",
            calories: 2000
        };

        onCreate(newLog);
    }

    return (
        <button onClick={handleCreate}>
            Create DailyLog
        </button>
    );
}
export default CreateDailylog