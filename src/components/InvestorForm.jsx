import React, { useState } from 'react';

const InvestorForm = ({ language, showPopupMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    firm: '',
    email: '',
    focus: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    en: {
      title: "Request Access",
      description: "Investor materials are available on a private, evaluation basis. We work with investors who understand the healthcare landscape and share our long-term vision.",
      fields: {
        name: "Name",
        firm: "Firm",
        email: "Email",
        focus: "Investment Focus"
      },
      placeholders: {
        name: "Your name",
        firm: "Investment firm",
        email: "your@email.com",
        focus: "Healthcare, AI, deep tech..."
      },
      button: "Request Materials",
      successMessage: "✅ Qualified requests receive access to architecture overview, validation approach, and roadmap",
      errorMessage: "❌ Submission failed. Please try again."
    },
    ar: {
      title: "طلب الوصول",
      description: "مواد المستثمرين متاحة على أساس تقييم خاص. نحن نتعاون مع المستثمرين الذين يفهمون مشهد الرعاية الصحية ويشاركوننا رؤيتنا طويلة المدى.",
      fields: {
        name: "الاسم",
        firm: "الشركة",
        email: "البريد الإلكتروني",
        focus: "مجال الاستثمار"
      },
      placeholders: {
        name: "اسمك",
        firm: "اسم الشركة",
        email: "بريدك الإلكتروني",
        focus: "الرعاية الصحية، الذكاء الاصطناعي..."
      },
      button: "طلب المواد",
      successMessage: "✅ الطلبات المؤهلة تتلقى الوصول إلى نظرة عامة على البنية، نهج التحقق، وخطة الطريق",
      errorMessage: "❌ فشل الإرسال. يرجى المحاولة مرة أخرى."
    }
  };

  const langContent = content[language];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mpqwvvzp', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showPopupMessage(langContent.successMessage, 'success');
        setFormData({
          name: '',
          firm: '',
          email: '',
          focus: ''
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      showPopupMessage(langContent.errorMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="form">
      <h3>{langContent.title}</h3>
      <p>{langContent.description}</p>
      <form onSubmit={handleSubmit}>
        <div className="fields">
          <div className="field">
            <label>{langContent.fields.name}</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={langContent.placeholders.name}
              required
            />
          </div>
          <div className="field">
            <label>{langContent.fields.firm}</label>
            <input
              type="text"
              name="firm"
              value={formData.firm}
              onChange={handleChange}
              placeholder={langContent.placeholders.firm}
              required
            />
          </div>
          <div className="field">
            <label>{langContent.fields.email}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={langContent.placeholders.email}
              required
            />
          </div>
          <div className="field">
            <label>{langContent.fields.focus}</label>
            <input
              type="text"
              name="focus"
              value={formData.focus}
              onChange={handleChange}
              placeholder={langContent.placeholders.focus}
              required
            />
          </div>
        </div>
        <div className="submit">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> {language === 'ar' ? 'جارٍ المعالجة...' : 'Processing...'}
              </>
            ) : (
              langContent.button
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

export default InvestorForm;