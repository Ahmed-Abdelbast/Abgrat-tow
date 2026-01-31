import React from 'react';
import { Link } from 'react-router-dom';

const CareersContent = ({ currentLang }) => {
  const content = {
    en: {
      title: "Careers",
      subtitle: "We're not building a product. We're building a new layer of medical intelligence.",
      jobs: [
        {
          icon: "fas fa-brain",
          title: "Clinical AI Researcher",
          meta: "Research · Remote · Full-time",
          description: "Research and develop clinical reasoning algorithms with explainable outputs.",
          buttonText: "Apply Now"
        },
        {
          icon: "fas fa-server",
          title: "Medical Systems Engineer",
          meta: "Engineering · Remote · Full-time",
          description: "Build scalable, reliable infrastructure for clinical-grade AI inference.",
          buttonText: "Apply Now"
        },
        {
          icon: "fas fa-shield-heart",
          title: "Clinical AI Safety & Ethics Lead",
          meta: "Safety · Remote · Full-time",
          description: "Define and implement safety and ethics frameworks for medical AI.",
          buttonText: "Apply Now"
        }
      ],
      whyTitle: "Why Abgrat?",
      whyText: "We're building AI that thinks the way physicians do.",
      extraTitle: "Don't see your role?",
      extraText: "Reach out directly — we're always interested in exceptional people.",
      extraButton: "Contact Us",
      extraLink: "/contact"
    },
    ar: {
      title: "الوظائف",
      subtitle: "نحن لا نبني منتجًا فقط، بل نؤسس طبقة جديدة من الذكاء الطبي.",
      jobs: [
        {
          icon: "fas fa-brain",
          title: "باحث ذكاء اصطناعي طبي",
          meta: "بحث · عن بُعد · دوام كامل",
          description: "تطوير خوارزميات الاستدلال الطبي مع مخرجات قابلة للتفسير والعمل مباشرة مع الأطباء.",
          buttonText: "قدّم الآن"
        },
        {
          icon: "fas fa-server",
          title: "مهندس أنظمة طبية",
          meta: "هندسة · عن بُعد · دوام كامل",
          description: "بناء بنية تحتية قوية وقابلة للتوسع لدعم أنظمة الذكاء الاصطناعي الطبية.",
          buttonText: "قدّم الآن"
        },
        {
          icon: "fas fa-shield-heart",
          title: "قائد السلامة والأخلاقيات للذكاء الاصطناعي الطبي",
          meta: "السلامة · عن بُعد · دوام كامل",
          description: "وضع وتطبيق أطر الأمان والأخلاقيات لضمان استخدام مسؤول للذكاء الاصطناعي الطبي.",
          buttonText: "قدّم الآن"
        }
      ],
      whyTitle: "لماذا Abgrat؟",
      whyText: "نحن نطوّر ذكاءً اصطناعيًا يفكّر بنفس منهجية الأطباء.",
      extraTitle: "لم تجد دورك؟",
      extraText: "تواصل معنا مباشرة، نحن دائمًا نبحث عن أشخاص مميزين.",
      extraButton: "تواصل معنا",
      extraLink: "/contact"
    }
  };

  const langContent = content[currentLang];

  const handleApply = (jobTitle) => {
    // يمكنك هنا إضافة منطق التقديم على الوظيفة
    alert(currentLang === 'ar' 
      ? `سيتم توجيهك للتقديم على وظيفة: ${jobTitle}`
      : `You will be redirected to apply for: ${jobTitle}`
    );
    // في الواقع، قد تريد توجيه المستخدم إلى صفحة تقديم أو نموذج
  };

  return (
    <main className="careers-container">
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      {langContent.jobs.map((job, index) => (
        <div className="job-card" key={index}>
          <i className={job.icon}></i>
          <h3>{job.title}</h3>
          <div className="meta">{job.meta}</div>
          <p>{job.description}</p>
          <button 
            className="btn-apply" 
            onClick={() => handleApply(job.title)}
          >
            {job.buttonText}
          </button>
        </div>
      ))}

      <div className="why-section">
        <h2>{langContent.whyTitle}</h2>
        <p>{langContent.whyText}</p>
      </div>

      <div className="extra-section">
        <h3>{langContent.extraTitle}</h3>
        <p>{langContent.extraText}</p>
        <Link to={langContent.extraLink} className="btn-contact">
          {langContent.extraButton}
        </Link>
      </div>
    </main>
  );
};

export default CareersContent;