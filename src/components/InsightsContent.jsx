import React from 'react';
import { Link } from 'react-router-dom';

const InsightsContent = ({ language }) => {
  const content = {
    en: {
      title: "Insights",
      subtitle: "Research & Thinking on Clinical AI<br>Perspectives on building clinical AI systems that reason, explain, and earn trust.",
      posts: [
        { icon: "fas fa-brain", title: "Why Prediction is Not Reasoning", description: "Exploring the fundamental difference between pattern matching and clinical reasoning, and why it matters for medical AI.", link: "#" },
        { icon: "fas fa-chart-line", title: "The Limits of Black-Box Medical AI", description: "Why unexplainable AI systems fail to gain clinician trust, and what it takes to build systems that work in practice.", link: "#" },
        { icon: "fas fa-lightbulb", title: "Explainability as a Clinical Necessity", description: "How transparent reasoning chains transform AI from a liability to an asset in clinical decision-making.", link: "#" },
        { icon: "fas fa-user-shield", title: "Ethical AI in Medicine", description: "Principles for developing medical AI that prioritizes patient safety, clinician autonomy, and institutional trust.", link: "#" }
      ],
      cta: {
        title: "See reasoning in practice",
        description: "Explore our clinical scenarios to see how Abgrat applies these principles to real-world cases.",
        buttonText: "View Clinical Scenarios",
        buttonLink: "/"
      }
    },
    ar: {
      title: "رؤى",
      subtitle: "البحث والتفكير في الذكاء الاصطناعي السريري<br>وجهات نظر حول بناء أنظمة الذكاء الاصطناعي التي تفكر وتفسر وتكسب الثقة.",
      posts: [
        { icon: "fas fa-brain", title: "لماذا التنبؤ ليس تفكيرًا", description: "استكشاف الفرق الأساسي بين مطابقة الأنماط والتفكير السريري، ولماذا يهم الذكاء الاصطناعي الطبي.", link: "#" },
        { icon: "fas fa-chart-line", title: "حدود الذكاء الاصطناعي المغلق", description: "لماذا تفشل أنظمة الذكاء الاصطناعي غير القابلة للتفسير في كسب ثقة الأطباء، وما يلزم لبناء أنظمة تعمل عمليًا.", link: "#" },
        { icon: "fas fa-lightbulb", title: "القابلية للتفسير كضرورة سريرية", description: "كيف تحول سلاسل الاستدلال الشفافة الذكاء الاصطناعي من مسؤولية إلى أداة قيمة في اتخاذ القرار السريري.", link: "#" },
        { icon: "fas fa-user-shield", title: "الذكاء الاصطناعي الأخلاقي في الطب", description: "مبادئ تطوير الذكاء الاصطناعي الطبي الذي يعطي أولوية لسلامة المرضى، واستقلالية الأطباء، وثقة المؤسسات.", link: "#" }
      ],
      cta: {
        title: "شاهد الاستدلال عمليًا",
        description: "استكشف السيناريوهات السريرية لدينا لترى كيف تطبق Abgrat هذه المبادئ على الحالات الواقعية.",
        buttonText: "عرض السيناريوهات السريرية",
        buttonLink: "/"
      }
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle" dangerouslySetInnerHTML={{ __html: langContent.subtitle }} />
      
      <div className="posts-grid">
        {langContent.posts.map((post, index) => (
          <div key={index} className="post">
            <div className="icon">
              <i className={post.icon}></i>
            </div>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            <a href={post.link} className="read">
              {language === 'ar' ? 'قراءة →' : 'Read →'}
            </a>
          </div>
        ))}
      </div>
      
      <div className="cta">
        <h3>{langContent.cta.title}</h3>
        <p>{langContent.cta.description}</p>
        <Link to={langContent.cta.buttonLink}>{langContent.cta.buttonText}</Link>
      </div>
    </>
  );
};

export default InsightsContent;