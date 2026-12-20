
import { useEffect, useState } from "react";
import styles from "../css/Profile.module.css";

const API_URL = "https://api.getfitter.dk/api/profile/me";

const emptyProfile = {
    birthDate: "",
    startWeight: "",
    weight: "",
    height: "",
    gender: "",
    goalWeight: "",
    dailyCalorieGoal: "",
    dailyProteinGoal: ""
};

// Backend sender LocalDate som [år, måned, dag] ved GET.
// HTML date-input forventer formatet YYYY-MM-DD.
function formatBirthDate(date) {
    if (!date) return "";

    if (Array.isArray(date)) {
        const [year, month, day] = date;
        return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }

    return date;
}

function Profile() {
    const [profile, setProfile] = useState(emptyProfile);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        async function fetchProfile() {
            const token = localStorage.getItem("jwtToken");

            if (!token) {
                setError("Du skal være logget ind for at se din profil.");
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(API_URL, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Din profil blev ikke fundet."
                            : "Kunne ikke hente din profil."
                    );
                }

                const data = await response.json();

                setProfile({
                    ...data,
                    birthDate: formatBirthDate(data.birthDate),
                    startWeight: data.startWeight ?? "",
                    weight: data.weight ?? "",
                    height: data.height ?? "",
                    goalWeight: data.goalWeight ?? "",
                    dailyCalorieGoal: data.dailyCalorieGoal ?? "",
                    dailyProteinGoal: data.dailyProteinGoal ?? ""
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;

        setProfile(previousProfile => ({
            ...previousProfile,
            [name]: value
        }));

        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const token = localStorage.getItem("jwtToken");

        if (!token) {
            setError("Du skal være logget ind for at gemme din profil.");
            return;
        }

        setSaving(true);
        setError("");
        setSuccess("");

        const requestBody = {
            ...profile,
            startWeight: profile.startWeight === "" ? null : Number(profile.startWeight),
            weight: profile.weight === "" ? null : Number(profile.weight),
            height: profile.height === "" ? null : Number(profile.height),
            goalWeight: profile.goalWeight === "" ? null : Number(profile.goalWeight),
            dailyCalorieGoal: profile.dailyCalorieGoal === "" ? null : Number(profile.dailyCalorieGoal),
            dailyProteinGoal: profile.dailyProteinGoal === "" ? null : Number(profile.dailyProteinGoal)
        };

        try {
            const response = await fetch(API_URL, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(errorData?.message || "Kunne ikke gemme profilen.");
            }

            const savedData = await response.json();

            setProfile({
                ...savedData,
                birthDate: formatBirthDate(savedData.birthDate),
                startWeight: savedData.startWeight ?? "",
                weight: savedData.weight ?? "",
                height: savedData.height ?? "",
                goalWeight: savedData.goalWeight ?? "",
                dailyCalorieGoal: savedData.dailyCalorieGoal ?? "",
                dailyProteinGoal: savedData.dailyProteinGoal ?? ""
            });

            setSuccess("Din profil er blevet gemt!");
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <p className={styles.message}>Henter din profil...</p>;
    }

    return (
        <main className={styles.profilePage}>
            <section className={styles.profileCard}>
                <h1>Min profil</h1>
                <p className={styles.description}>
                    Her kan du se og opdatere dine personlige oplysninger og træningsmål.
                </p>

                {error && <p className={styles.error}>{error}</p>}
                {success && <p className={styles.success}>{success}</p>}

                <form onSubmit={handleSubmit}>
                    <h2>Personlige oplysninger</h2>

                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label htmlFor="birthDate">Fødselsdato</label>
                            <input
                                id="birthDate"
                                type="date"
                                name="birthDate"
                                value={profile.birthDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="gender">Køn</label>
                            <select
                                id="gender"
                                name="gender"
                                value={profile.gender}
                                onChange={handleChange}
                            >
                                <option value="">Vælg køn</option>
                                <option value="Male">Mand</option>
                                <option value="Female">Kvinde</option>
                                <option value="Other">Andet</option>
                            </select>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="height">Højde (cm)</label>
                            <input
                                id="height"
                                type="number"
                                name="height"
                                min="1"
                                value={profile.height}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <h2>Vægt</h2>

                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label htmlFor="startWeight">Startvægt (kg)</label>
                            <input
                                id="startWeight"
                                type="number"
                                name="startWeight"
                                min="1"
                                value={profile.startWeight}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="weight">Nuværende vægt (kg)</label>
                            <input
                                id="weight"
                                type="number"
                                name="weight"
                                min="1"
                                step="1"
                                value={profile.weight}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="goalWeight">Målvægt (kg)</label>
                            <input
                                id="goalWeight"
                                type="number"
                                name="goalWeight"
                                min="1"
                                step="1"
                                value={profile.goalWeight}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <h2>Daglige mål</h2>

                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label htmlFor="dailyCalorieGoal">Kalorier (kcal)</label>
                            <input
                                id="dailyCalorieGoal"
                                type="number"
                                name="dailyCalorieGoal"
                                min="1"
                                value={profile.dailyCalorieGoal}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="dailyProteinGoal">Protein (gram)</label>
                            <input
                                id="dailyProteinGoal"
                                type="number"
                                name="dailyProteinGoal"
                                min="1"
                                value={profile.dailyProteinGoal}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={styles.saveButton}
                        disabled={saving}
                    >
                        {saving ? "Gemmer..." : "Gem profil"}
                    </button>
                </form>
            </section>
        </main>
    );
}

export default Profile;
