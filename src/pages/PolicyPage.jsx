// import { useState } from "react";
// import "../styles/PolicyPage.css";

// export default function PolicyPage() {
//   const [openFAQ, setOpenFAQ] = useState(null);

//   const faqs = [
//     {
//       question: "Can I claim above the reimbursement limit?",
//       answer:
//         "Yes. Claims above the company limit require Manager and Finance approval before reimbursement."
//     },
//     {
//       question: "Is receipt mandatory?",
//       answer:
//         "Yes. Original GST receipt or invoice is mandatory for every reimbursable expense."
//     },
//     {
//       question: "How many days do I have to submit claims?",
//       answer:
//         "Expense claims must be submitted within 30 days from the expense date."
//     },
//     {
//       question: "When will reimbursement happen?",
//       answer:
//         "Approved claims are reimbursed during the next payroll cycle or within 7 working days."
//     }
//   ];

//   return (
//     <div className="policy-page">

//       {/* Hero Section */}
//       <section className="policy-hero">
//         <div>
//           <h1>Expense Reimbursement Policy</h1>
//           <p>
//             Please review the company reimbursement policies before submitting
//             your expense claims.
//           </p>
//         </div>
// {/* <a
//   href="/policies/ExpensePolicy.pdf"
//   download
//   className="download-btn"
// >
//   📥 Download Policy PDF
// </a> */}
//       </section>

//       {/* Overview Cards */}

//       <div className="policy-cards">

//         <div className="policy-card blue">
//           <div className="icon">📄</div>
//           <h3>Receipt Required</h3>
//           <p>Original bill or GST invoice is mandatory.</p>
//         </div>

//         <div className="policy-card green">
//           <div className="icon">⏰</div>
//           <h3>30 Days</h3>
//           <p>Submit expenses within 30 days.</p>
//         </div>

//         <div className="policy-card orange">
//           <div className="icon">💰</div>
//           <h3>Expense Limits</h3>
//           <p>Each category has reimbursement limits.</p>
//         </div>

//         <div className="policy-card red">
//           <div className="icon">⚠</div>
//           <h3>Above Limit</h3>
//           <p>Manager & Finance approval required.</p>
//         </div>

//       </div>

//       {/* Expense Limits */}

//       <section className="policy-section">

//         <h2>Expense Limits</h2>

//         <table className="policy-table">

//           <thead>

//           <tr>
//             <th>Category</th>
//             <th>Maximum Limit</th>
//             <th>Receipt</th>
//           </tr>

//           </thead>

//           <tbody>

//           <tr>
//             <td>✈ Travel</td>
//             <td>₹5,000</td>
//             <td>Required</td>
//           </tr>

//           <tr>
//             <td>🍽 Meals</td>
//             <td>₹1,500</td>
//             <td>Required</td>
            
//           </tr>

//           <tr>
//             <td>🏨 Accommodation</td>
//             <td>₹3,500</td>
//             <td>Required</td>
            
//           </tr>

//           <tr>
//             <td>💊 Medical</td>
//             <td>₹5,000</td>
//             <td>Required</td>
            
//           </tr>

//           <tr>
//             <td>🎓 Training</td>
//             <td>₹10,000</td>
//             <td>Required</td>
            
//           </tr>

//           <tr>
//             <td>🖥 Office Supplies</td>
//             <td>₹2,000</td>
//             <td>Required</td>
           
//           </tr>

//           </tbody>

//         </table>

//       </section>

//       {/* Company Rules */}

//       <section className="policy-section">

//         <h2>Company Rules</h2>

//         <div className="timeline">

//           <div className="timeline-item">
//             <span>✔</span>
//             <div>
//               <h4>Original Receipt</h4>
//               <p><b>Every expense must include a valid receipt.</b></p>
//             </div>
//           </div>

//           <div className="timeline-item">
//             <span>✔</span>
//             <div>
//               <h4>30 Day Submission</h4>
//               <p><b>Late claims may not be reimbursed.</b></p>
//             </div>
//           </div>

//           <div className="timeline-item">
//             <span>✔</span>
//             <div>
//               <h4>No Duplicate Claims</h4>
//               <p><b>Duplicate reimbursements are strictly prohibited.</b></p>
//             </div>
//           </div>

//           <div className="timeline-item">
//             <span>✔</span>
//             <div>
//               <h4>Above Policy Limit</h4>
//               <p><b>Manager and Finance Team will review exceptional claims.</b></p>
//             </div>
//           </div>

//         </div>

//       </section>

//       {/* Workflow */}

//       <section className="policy-section">

//         <h2>Approval Workflow</h2>

//         <div className="workflow">

//           <div className="step">
//             👤
//             <h4>Employee</h4>
//           </div>

//           <div className="arrow">→</div>

//           <div className="step">
//             👨‍💼
//             <h4>Manager</h4>
//           </div>

//           <div className="arrow">→</div>

//           <div className="step">
//             💰
//             <h4>Finance</h4>
//           </div>

//           <div className="arrow">→</div>

//           <div className="step">
//             🏦
//             <h4>Reimbursement</h4>
//           </div>

//         </div>

//       </section>

//       {/* FAQ */}

//       <section className="policy-section">

//         <h2>Frequently Asked Questions</h2>

//         {faqs.map((faq, index) => (

//           <div
//             className="faq-item"
//             key={index}
//           >

//             <div
//               className="faq-question"
//               onClick={() =>
//                 setOpenFAQ(openFAQ === index ? null : index)
//               }
//             >

//               <span>{faq.question}</span>

//               <span>{openFAQ === index ? "-" : "+"}</span>

//             </div>

//             {openFAQ === index && (
//               <div className="faq-answer">
//                 {faq.answer}
//               </div>
//             )}

//           </div>

//         ))}

//       </section>

//       {/* Contact */}

//       <section className="contact-card">

//         <h2>Need Help?</h2>

//         <p>📧 finance@expenseflow.com</p>

//         <p>☎ +91 7666038650</p>

//         <p>🕘 Monday - Friday | 9:00 AM - 6:00 PM</p>

//       </section>

//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../styles/PolicyPage.css";

export default function PolicyPage() {
  const [policy, setPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFAQ, setOpenFAQ] = useState(null);

  useEffect(() => {
    loadPolicy();
  }, []);

  const loadPolicy = async () => {
    try {
      const response = await api.get("/policy");
      setPolicy(response.data);
    } catch (error) {
      console.error("Failed to load policy", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Loading Policy...</h2>
      </div>
    );
  }

  if (!policy) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Policy not found.</h2>
      </div>
    );
  }

  const rules =
    policy.rules
      ?.split("\n")
      .filter((r) => r.trim() !== "") || [];

  const faqs =
    policy.faq
      ?.split("\n\n")
      .map((item) => {
        const lines = item.split("\n");
        return {
          question: lines[0]?.replace("Q:", "").trim(),
          answer: lines[1]?.replace("A:", "").trim(),
        };
      }) || [];

  return (
    <div className="policy-page">

      {/* HERO */}

      <section className="policy-hero">
        <div>
          <h1>{policy.title}</h1>

          <p>
            Please review the latest company reimbursement policy before
            submitting any expense claims.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}

      <div className="policy-cards">

        <div className="policy-card blue">
          <div className="icon">📄</div>
          <h3>
            {policy.receiptRequired ? "Receipt Required" : "Receipt Optional"}
          </h3>
          <p>
            {policy.receiptRequired
              ? "Original receipt is mandatory."
              : "Receipt is optional."}
          </p>
        </div>

        <div className="policy-card green">
          <div className="icon">⏰</div>
          <h3>{policy.submissionDays} Days</h3>
          <p>Submit claims within {policy.submissionDays} days.</p>
        </div>

        <div className="policy-card orange">
          <div className="icon">💰</div>
          <h3>Expense Limits</h3>
          <p>Category-wise reimbursement limits.</p>
        </div>

        <div className="policy-card red">
          <div className="icon">⚠</div>
          <h3>Version {policy.version}</h3>
          <p>Current Company Policy</p>
        </div>

      </div>

      {/* EXPENSE LIMITS */}

      <section className="policy-section">

        <h2>Expense Limits</h2>

        <table className="policy-table">

          <thead>
            <tr>
              <th>Category</th>
              <th>Maximum Limit</th>
              <th>Receipt</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>✈ Travel</td>
              <td>₹{policy.travelLimit}</td>
              <td>{policy.receiptRequired ? "Required" : "Optional"}</td>
            </tr>

            <tr>
              <td>🍽 Meals</td>
              <td>₹{policy.mealLimit}</td>
              <td>{policy.receiptRequired ? "Required" : "Optional"}</td>
            </tr>

            <tr>
              <td>🏨 Accommodation</td>
              <td>₹{policy.accommodationLimit}</td>
              <td>{policy.receiptRequired ? "Required" : "Optional"}</td>
            </tr>

            <tr>
              <td>💊 Medical</td>
              <td>₹{policy.medicalLimit}</td>
              <td>{policy.receiptRequired ? "Required" : "Optional"}</td>
            </tr>

          </tbody>

        </table>

      </section>

      {/* COMPANY RULES */}

      <section className="policy-section">

        <h2>Company Rules</h2>

        <div className="timeline">

          {rules.map((rule, index) => (

            <div className="timeline-item" key={index}>

              <span>✔</span>

              <div>
                <p>
                  <strong>{rule}</strong>
                </p>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* WORKFLOW */}

      <section className="policy-section">

        <h2>Approval Workflow</h2>

        <div className="workflow">

          <div className="step">
            👤
            <h4>Employee</h4>
          </div>

          <div className="arrow">→</div>

          <div className="step">
            👨‍💼
            <h4>Manager</h4>
          </div>

          <div className="arrow">→</div>

          <div className="step">
            💰
            <h4>Finance</h4>
          </div>

          <div className="arrow">→</div>

          <div className="step">
            🏦
            <h4>Reimbursement</h4>
          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="policy-section">

        <h2>Frequently Asked Questions</h2>

        {faqs.map((faq, index) => (

          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() =>
                setOpenFAQ(openFAQ === index ? null : index)
              }
            >

              <span>{faq.question}</span>

              <span>{openFAQ === index ? "−" : "+"}</span>

            </div>

            {openFAQ === index && (

              <div className="faq-answer">
                {faq.answer}
              </div>

            )}

          </div>

        ))}

      </section>

      {/* CONTACT */}

      <section className="contact-card">

        <h2>Need Help?</h2>

        <p>📧 finance@expenseflow.com</p>

        <p>☎ +91 7666038650</p>

        <p>🕘 Monday - Friday | 9:00 AM - 6:00 PM</p>

      </section>

    </div>
  );
}