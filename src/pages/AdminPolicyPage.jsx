import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../styles/AdminPolicyPage.css";

export default function AdminPolicyPage() {

    const [policy, setPolicy] = useState({
        title: "",
        version: "",
        effectiveDate: "",
        receiptRequired: true,
        submissionDays: 30,
        travelLimit: 0,
        mealLimit: 0,
        accommodationLimit: 0,
        medicalLimit: 0,
        rules: "",
        faq: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadPolicy();
    }, []);

    async function loadPolicy() {
        try {
            const res = await api.get("/policy");
            setPolicy(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setPolicy(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    async function savePolicy() {

        try {

            setSaving(true);

            await api.put("/policy", policy);

            alert("Policy Updated Successfully");

        } catch (err) {

            console.error(err);

            alert("Failed to update policy");

        } finally {

            setSaving(false);

        }

    }

    if (loading)
        return <h2 style={{ padding: 40 }}>Loading Policy...</h2>;

    return (

        <div className="admin-policy-page">

            <div className="policy-header">

                <div>
                    <h1>Policy Management</h1>
                    <p>Only administrators can edit company reimbursement policy.</p>
                </div>

                <button
                    className="save-btn"
                    onClick={savePolicy}
                >
                    {saving ? "Saving..." : "💾 Save Policy"}
                </button>

            </div>

            <div className="policy-form">

                <div className="form-grid">

                    <div className="form-group">
                        <label>Policy Title</label>
                        <input
                            name="title"
                            value={policy.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Version</label>
                        <input
                            name="version"
                            value={policy.version}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Effective Date</label>
                        <input
                            type="date"
                            name="effectiveDate"
                            value={policy.effectiveDate || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Submission Days</label>
                        <input
                            type="number"
                            name="submissionDays"
                            value={policy.submissionDays}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Travel Limit</label>
                        <input
                            type="number"
                            name="travelLimit"
                            value={policy.travelLimit}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Meal Limit</label>
                        <input
                            type="number"
                            name="mealLimit"
                            value={policy.mealLimit}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Accommodation Limit</label>
                        <input
                            type="number"
                            name="accommodationLimit"
                            value={policy.accommodationLimit}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Medical Limit</label>
                        <input
                            type="number"
                            name="medicalLimit"
                            value={policy.medicalLimit}
                            onChange={handleChange}
                        />
                    </div>

                </div>

                <div className="checkbox-area">

                    <label>

                        <input
                            type="checkbox"
                            name="receiptRequired"
                            checked={policy.receiptRequired}
                            onChange={handleChange}
                        />

                        Receipt Required

                    </label>

                </div>

                <div className="form-group">

                    <label>Company Rules</label>

                    <textarea
                        rows={10}
                        name="rules"
                        value={policy.rules}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>FAQ</label>

                    <textarea
                        rows={8}
                        name="faq"
                        value={policy.faq}
                        onChange={handleChange}
                    />

                </div>

            </div>

        </div>

    );

}