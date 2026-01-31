import React from 'react';
import { Link } from 'react-router-dom';

const HowItWorksContent = ({ language }) => {
  const content = {
    en: {
      title: "How It Works",
      description: "Abgrat operates as a clinical reasoning system — not a predictive AI. It ingests medical inputs, constructs a temporal patient model, and applies multi-step clinical inference with full explainability.",
      cards: [
        { icon: "📥", title: "Input - Clinical Data Ingestion", description: "Patient history, lab results, imaging data, and clinical notes are structured and normalized." },
        { icon: "🧬", title: "MODEL - Temporal Model Construction", description: "Data is organized into a temporal patient model that preserves clinical context over time." },
        { icon: "🧠", title: "Reason - Multi-Step Inference", description: "The reasoning engine applies clinical logic through multiple inference steps, mirroring expert thinking." },
        { icon: "📊", title: "Output - Explainable Results", description: "Conclusions are delivered with full reasoning chains, confidence levels, and supporting evidence. This is a decision-support output, not an autonomous diagnosis." }
      ],
      sectionTitle: "Clinical Reasoning Flow",
      sectionDescription: "From input to explainable output — see how Abgrat processes clinical information through its reasoning pipeline.",
      flowCards: [
        { icon: "🧬", title: "Temporal Context Engine", description: "Patient data isn't a snapshot — it's a timeline. Our engine understands how conditions evolve and interact over time." },
        { icon: "🧠", title: "Explainability by Design", description: "Every output includes the complete reasoning chain. Clinicians see not just answers, but why those answers make sense." },
        { icon: "👩‍⚕️", title: "Human-in-the-Loop Architecture", description: "Designed to augment, not replace. The system integrates seamlessly with clinical workflows and decision points." },
        { icon: "📂", title: "See Reasoning in Action", description: "A simplified demonstration showing how clinical input flows through inference to produce explainable output." }
      ],
      demoTitle: "Interactive Reasoning Demo",
      demoCards: [
        { title: "Input", content: "• 65yo male<br>• Chest pain (3 days)<br>• Troponin: elevated<br>• History: T2DM, HTN" },
        { title: "Inference Steps", content: "→ Elevated troponin suggests myocardial injury<br>→ Duration + risk factors increase ACS probability<br>→ Recommend urgent cardiology evaluation" },
        { title: "Explainable Output", content: "Assessment: NSTEMI likely<br>Confidence: High (based on 3 clinical indicators)<br>Reasoning chain: 4 steps documented" }
      ],
      ctaButtons: [
        { text: "Technical Documentation", link: "/documentation" },
        { text: "Request API Access", link: "/api" }
      ]
    },
    ar: {
      title: "كيف تعمل المنصة",
      description: "تعمل Abgrat كنظام للتفكير السريري — وليست ذكاء اصطناعي تنبؤي. تستقبل البيانات الطبية، وتبني نموذجًا زمنيًا للمريض، وتطبق استدلالًا سريريًا متعدد الخطوات مع قابلية التفسير الكاملة.",
      cards: [
        { icon: "📥", title: "المدخلات - استيعاب البيانات السريرية", description: "تُهيكل البيانات الطبية، نتائج المختبرات، الصور الطبية، والملاحظات السريرية." },
        { icon: "🧬", title: "النموذج - بناء النموذج الزمني", description: "يتم تنظيم البيانات في نموذج زمني يحافظ على السياق السريري مع مرور الوقت." },
        { icon: "🧠", title: "الاستدلال - خطوات متعددة", description: "يطبق محرك الاستدلال المنطق السريري عبر عدة خطوات، محاكيًا طريقة تفكير الخبراء." },
        { icon: "📊", title: "المخرجات - نتائج قابلة للتفسير", description: "تُعرض النتائج مع سلسلة الاستدلال الكاملة، مستويات الثقة، والأدلة الداعمة. هذه مخرجات لدعم القرار وليست تشخيصًا تلقائيًا." }
      ],
      sectionTitle: "سير التفكير السريري",
      sectionDescription: "من المدخلات إلى النتائج القابلة للتفسير — شاهد كيف تعالج Abgrat المعلومات السريرية عبر خط الاستدلال.",
      flowCards: [
        { icon: "🧬", title: "محرك السياق الزمني", description: "بيانات المريض ليست لقطة ثابتة — بل خط زمني. محركنا يفهم كيف تتطور الحالات وتتفاعل مع مرور الوقت." },
        { icon: "🧠", title: "قابلية التفسير حسب التصميم", description: "تتضمن كل نتيجة سلسلة الاستدلال الكاملة. يطلع الأطباء على السبب وراء كل نتيجة." },
        { icon: "👩‍⚕️", title: "هيكلية الإنسان ضمن العملية", description: "مصمم لدعم العمل البشري وليس الاستبدال. النظام يتكامل بسلاسة مع سير العمل السريري." },
        { icon: "📂", title: "شاهد الاستدلال أثناء العمل", description: "عرض مبسط يوضح كيفية تدفق المدخلات السريرية خلال الاستدلال لإنتاج نتائج قابلة للتفسير." }
      ],
      demoTitle: "تجربة استدلال تفاعلية",
      demoCards: [
        { title: "المدخلات", content: "• رجل 65 سنة<br>• ألم بالصدر (3 أيام)<br>• ترونوبين مرتفع<br>• التاريخ الطبي: T2DM، HTN" },
        { title: "خطوات الاستدلال", content: "→ الترونوبين المرتفع يشير إلى إصابة قلبية<br>→ المدة + عوامل الخطر تزيد احتمال ACS<br>→ يُوصى بتقييم عاجل لأمراض القلب" },
        { title: "النتائج القابلة للتفسير", content: "التقييم: NSTEMI محتمل<br>الثقة: عالية (بناءً على 3 مؤشرات سريرية)<br>سلسلة الاستدلال: موثقة في 4 خطوات" }
      ],
      ctaButtons: [
        { text: "الوثائق التقنية", link: "/documentation" },
        { text: "طلب وصول API", link: "/api" }
      ]
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1 className="main-title">{langContent.title}</h1>
      <p className="section-text">{langContent.description}</p>

      <div className="cards-grid">
        {langContent.cards.map((card, index) => (
          <div key={index} className="card">
            <div className="icon-container">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title">{langContent.sectionTitle}</h2>
      <p className="section-text">{langContent.sectionDescription}</p>

      <div className="cards-grid">
        {langContent.flowCards.map((card, index) => (
          <div key={index} className="card">
            <div className="icon-container">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>

      <div className="demo-section">
        <h2>{langContent.demoTitle}</h2>
        <div className="demo-cards">
          {langContent.demoCards.map((card, index) => (
            <div key={index} className="demo-card">
              <h3>{card.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: card.content }} />
            </div>
          ))}
        </div>
      </div>

      <div className="cta-container">
        {langContent.ctaButtons.map((button, index) => (
          <Link key={index} to={button.link} className="cta-primary">
            {button.text}
          </Link>
        ))}
      </div>
    </>
  );
};

export default HowItWorksContent;