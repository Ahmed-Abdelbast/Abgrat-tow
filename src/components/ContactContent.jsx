import React from 'react';

const ContactContent = ({ language }) => {
  const content = {
    en: {
      title: "Contact",
      subtitle: "We work with institutions, not individuals. If you represent a clinical or research organization, reach out directly.",
      cards: [
        {
          icon: "fa-solid fa-flask",
          title: "Research Partnerships",
          description: "Collaborate on advancing clinical reasoning systems and medical AI research.",
          email: "research@abgrat.com"
        },
        {
          icon: "fa-solid fa-hospital",
          title: "Clinical Institutions",
          description: "Explore integration opportunities for hospitals, clinics, and healthcare systems.",
          email: "clinical@abgrat.com"
        },
        {
          icon: "fa-solid fa-handshake",
          title: "Strategic Collaboration",
          description: "Partner with us on initiatives that advance medical intelligence.",
          email: "partnerships@abgrat.com"
        }
      ],
      note: {
        strong: "Direct Communication Only",
        text: "We believe in meaningful conversations, not automated responses. All inquiries are reviewed and responded to by our team. Please include your institutional affiliation when reaching out."
      }
    },
    ar: {
      title: "تواصل معنا",
      subtitle: "نحن نتعامل مع المؤسسات وليس الأفراد. إذا كنت تمثل منظمة بحثية أو طبية، تواصل معنا مباشرة.",
      cards: [
        {
          icon: "fa-solid fa-flask",
          title: "شراكات بحثية",
          description: "تعاون في تطوير أنظمة الاستدلال الطبي وأبحاث الذكاء الاصطناعي الطبي.",
          email: "research@abgrat.com"
        },
        {
          icon: "fa-solid fa-hospital",
          title: "المؤسسات الطبية",
          description: "استكشف فرص التكامل مع المستشفيات والعيادات وأنظمة الرعاية الصحية.",
          email: "clinical@abgrat.com"
        },
        {
          icon: "fa-solid fa-handshake",
          title: "التعاون الاستراتيجي",
          description: "شاركنا في المبادرات التي تعزز الذكاء الطبي.",
          email: "partnerships@abgrat.com"
        }
      ],
      note: {
        strong: "الاتصال المباشر فقط",
        text: "نحن نؤمن بالمحادثات الفعالة وليس بالردود الآلية. جميع الاستفسارات تتم مراجعتها والرد عليها من قبل فريقنا. يرجى تضمين الانتماء المؤسسي عند التواصل."
      }
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      <div className="contact-grid">
        {langContent.cards.map((card, index) => (
          <div key={index} className="contact-card">
            <i className={card.icon}></i>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <a href={`mailto:${card.email}`} className="email">{card.email}</a>
          </div>
        ))}
      </div>

      <p className="note">
        <strong>{langContent.note.strong}</strong><br /><br />
        {langContent.note.text}
      </p>
    </>
  );
};

export default ContactContent;