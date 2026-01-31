import React, { useState } from 'react';

const ApiContent = ({ currentLang }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: '', type: '' });

  const content = {
    en: {
      title: "API Access",
      subtitle: "Clinical-grade reasoning delivered via secure APIs.",
      features: [
        {
          title: "Read-only Clinical Inference",
          text: "Secure clinical inference without patient data exposure."
        },
        {
          title: "Explainable Outputs",
          text: "Every response includes transparent reasoning steps."
        },
        {
          title: "Enterprise Documentation",
          text: "Full clinical logic documentation for integration."
        }
      ],
      formTitle: "Request Access",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "your@email.com",
      buttonText: "Request API Access",
      successMessage: "✅ Message sent successfully",
      errorMessage: "❌ Submission failed. Please try again."
    },
    ar: {
      title: "الوصول إلى API",
      subtitle: "تحليل سريري متقدم عبر واجهات برمجية آمنة.",
      features: [
        {
          title: "تحليل سريري للقراءة فقط",
          text: "استنتاجات طبية دون كشف بيانات المرضى."
        },
        {
          title: "نتائج قابلة للتفسير",
          text: "كل استجابة تتضمن شرحًا منطقيًا واضحًا."
        },
        {
          title: "توثيق مؤسسي كامل",
          text: "توثيق شامل للمنطق الطبي والتكامل."
        }
      ],
      formTitle: "طلب الوصول",
      nameLabel: "الاسم",
      namePlaceholder: "اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "بريدك الإلكتروني",
      buttonText: "طلب الوصول إلى API",
      successMessage: "✅ تم إرسال الرسالة بنجاح",
      errorMessage: "❌ فشل الإرسال. حاول مرة أخرى."
    }
  };

  const langContent = content[currentLang];

  const showPopup = (message, type = 'success') => {
    setPopup({ show: true, message, type });
    setTimeout(() => {
      setPopup({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('_subject', 'API Access Request - Abgrat');
      formDataToSend.append('_replyto', formData.email);

      const response = await fetch('https://formspree.io/f/mpqwvvzp', {
        method: 'POST',
        body: formDataToSend,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        showPopup(langContent.successMessage, 'success');
        setFormData({ name: '', email: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      showPopup(langContent.errorMessage, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="api-page-content">
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      <div className="features">
        {langContent.features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <h3>{langContent.formTitle}</h3>
        <label>{langContent.nameLabel}</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder={langContent.namePlaceholder}
          required
        />
        <label>{langContent.emailLabel}</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder={langContent.emailPlaceholder}
          required
        />
        <button type="submit" disabled={submitting}>
          {submitting ? (currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...') : langContent.buttonText}
        </button>
      </form>

      {popup.show && (
        <div className={`popup-message ${popup.type}`}>
          {popup.message}
        </div>
      )}
    </main>
  );
};

export default ApiContent;