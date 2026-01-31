import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import CountryDropdown from './CountryDropdown';

const AccessRequestModal = () => {
  const { currentLang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    message: '',
    country: ''
  });
  
  // حالة السلايدر - مبسطة
  const [sliderValue, setSliderValue] = useState(0); // القيمة من 0 إلى 100
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [sliderVerified, setSliderVerified] = useState(false);
  
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  
  const sliderRef = useRef(null);
  const sliderHandleRef = useRef(null);
  const sliderProgressRef = useRef(null);
  const captchaStatusRef = useRef(null);
  const sliderTextRef = useRef(null);

  // حساب العرض الأقصى للسلايدر
  const getMaxPosition = () => {
    if (!sliderRef.current) return 0;
    return sliderRef.current.offsetWidth - 44;
  };

  // تحديد اللون بناءً على النسبة المئوية
  const getProgressColor = (percentage) => {
    if (percentage < 30) return '#ef4444'; // أحمر
    if (percentage < 70) return '#f59e0b'; // أصفر
    if (percentage < 100) return '#10b981'; // أخضر فاتح
    return '#059669'; // أخضر داكن (100%)
  };

  // تحديث واجهة السلايدر بناءً على القيمة
  const updateSliderUI = (percentage) => {
    if (!sliderHandleRef.current || !sliderProgressRef.current || !sliderRef.current) return;
    
    const maxPosition = getMaxPosition();
    const position = (percentage / 100) * maxPosition;
    
    // تحديث موضع المقبض
    sliderHandleRef.current.style.left = `${position}px`;
    
    // تحديث عرض ولون شريط التقدم
    sliderProgressRef.current.style.width = `${percentage}%`;
    sliderProgressRef.current.style.backgroundColor = getProgressColor(percentage);
    
    // تحديث نص التحقق
    if (sliderTextRef.current) {
      if (percentage >= 100) {
        sliderTextRef.current.textContent = currentLang === 'ar' ? 'تم التحقق' : 'Verified';
        sliderTextRef.current.style.color = '#059669';
      } else {
        sliderTextRef.current.textContent = currentLang === 'ar' ? 'اسحب للتحقق' : 'Slide to verify';
        sliderTextRef.current.style.color = '#6b7280';
      }
    }
    
    // تحديث حالة التحقق
    const isVerified = percentage >= 100;
    setSliderVerified(isVerified);
    
    if (captchaStatusRef.current) {
      if (isVerified) {
        captchaStatusRef.current.className = 'captcha-status success';
        captchaStatusRef.current.textContent = '✔';
        captchaStatusRef.current.style.color = '#059669';
      } else {
        captchaStatusRef.current.className = 'captcha-status';
        captchaStatusRef.current.textContent = '';
      }
    }
  };

  // بدء السحب
  const startDrag = (e) => {
    if (sliderVerified) return; // لا يمكن السحب إذا تم التحقق بالفعل
    
    e.preventDefault();
    setIsDragging(true);
    const clientX = e.clientX || e.touches[0].clientX;
    setStartX(clientX - ((sliderValue / 100) * getMaxPosition()));
    setCurrentX(clientX);
    
    // تغيير المؤشر أثناء السحب
    if (sliderHandleRef.current) {
      sliderHandleRef.current.style.cursor = 'grabbing';
    }
  };

  // أثناء السحب
  const onDrag = (e) => {
    if (!isDragging) return;
    
    e.preventDefault();
    const clientX = e.clientX || e.touches[0].clientX;
    setCurrentX(clientX);
    
    const maxPosition = getMaxPosition();
    const newPosition = clientX - startX;
    
    // حساب النسبة المئوية الجديدة
    let newPercentage = (newPosition / maxPosition) * 100;
    newPercentage = Math.max(0, Math.min(100, newPercentage));
    
    setSliderValue(newPercentage);
    updateSliderUI(newPercentage);
  };

  // إنهاء السحب
  const endDrag = () => {
    if (!isDragging) return;
    
    setIsDragging(false);
    
    // إعادة تعيين المؤشر
    if (sliderHandleRef.current) {
      sliderHandleRef.current.style.cursor = sliderVerified ? 'default' : 'grab';
    }
    
    // لا نعيد السلايدر للخلف - نبقيه حيث ترك المستخدم
    // فقط نحدد إذا كان قد تم التحقق أم لا
    if (sliderValue >= 100) {
      setSliderVerified(true);
    }
  };

  // إضافة event listeners للسحب
  useEffect(() => {
    const handleMouseMove = (e) => onDrag(e);
    const handleMouseUp = () => endDrag();
    const handleTouchMove = (e) => onDrag(e);
    const handleTouchEnd = () => endDrag();

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, startX, sliderValue]);

  // تهيئة السلايدر عند فتح المودال
  useEffect(() => {
    if (modalOpen) {
      setSliderValue(0);
      setSliderVerified(false);
      setIsDragging(false);
      
      // إعادة تعيين واجهة المستخدم بعد فترة قصيرة لضمان التحميل
      setTimeout(() => {
        updateSliderUI(0);
      }, 50);
    }
  }, [modalOpen]);

  // تحديث واجهة السلايدر عند تغيير القيمة
  useEffect(() => {
    updateSliderUI(sliderValue);
  }, [sliderValue]);

  const openModal = () => {
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const nameInput = document.getElementById('name');
      if (nameInput) nameInput.focus();
    }, 100);
  };

  const closeModal = () => {
    setModalOpen(false);
    setFormData({
      name: '',
      email: '',
      organization: '',
      role: '',
      message: '',
      country: ''
    });
    setFormStatus({ type: '', message: '' });
    setSliderValue(0);
    setSliderVerified(false);
    setIsDragging(false);
    document.body.style.overflow = 'auto';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCountryChange = (countryCode) => {
    setFormData(prev => ({
      ...prev,
      country: countryCode
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sliderVerified) {
      setFormStatus({
        type: 'error',
        message: currentLang === 'ar'
          ? 'يرجى إتمام السلايدر للتحقق.'
          : 'Please complete the slider verification.'
      });
      return;
    }

    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });
      formDataToSend.append('_subject', 'New Access Request - Abgrat');
      formDataToSend.append('_replyto', formData.email);
      formDataToSend.append('_cc', 'abgrat.ai@gmail.com');

      const response = await fetch('https://formspree.io/f/mpqwvvzp', {
        method: 'POST',
        body: formDataToSend,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message: currentLang === 'ar'
            ? 'تم إرسال طلبك بنجاح!'
            : 'Your request has been submitted successfully!'
        });
        
        // إعادة تعيين النموذج
        setFormData({
          name: '',
          email: '',
          organization: '',
          role: '',
          message: '',
          country: ''
        });
        
        setTimeout(() => {
          closeModal();
        }, 2000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: currentLang === 'ar'
          ? 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.'
          : 'Error submitting form. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  // إضافة event listeners لأزرار CTA
  useEffect(() => {
    const ctaButtons = document.querySelectorAll('.cta-button:not([type="submit"])');
    const handleCtaClick = (e) => {
      e.preventDefault();
      openModal();
    };

    ctaButtons.forEach(button => {
      button.addEventListener('click', handleCtaClick);
    });

    return () => {
      ctaButtons.forEach(button => {
        button.removeEventListener('click', handleCtaClick);
      });
    };
  }, []);

  // إغلاق المودال بـ Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && modalOpen) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [modalOpen]);

  return (
    <>
      <div 
        className={`access-modal ${modalOpen ? 'active' : ''}`} 
        id="accessModal"
        role="dialog"
        aria-labelledby="modalTitle"
        aria-hidden={!modalOpen}
      >
        <div className="access-form">
          <button 
            className="close-modal" 
            onClick={closeModal}
            aria-label={currentLang === 'ar' ? 'إغلاق النافذة' : 'Close modal'}
          >
            <i className="fas fa-times"></i>
          </button>
          
          <h3 id="modalTitle">
            <i className="fas fa-lock-open"></i>
            <span id="modalTitleTxt">
              {currentLang === 'ar' ? 'طلب الوصول إلى أبقراط' : 'Request Access to Abgrat'}
            </span>
          </h3>

          {formStatus.message && (
            <div className={`form-status ${formStatus.type}`}>
              {formStatus.message}
            </div>
          )}

          <form id="accessForm" onSubmit={handleSubmit}>
            {/* حقول النموذج */}
            <div className="form-group">
              <label htmlFor="name">
                <i className="fas fa-user"></i>
                <span id="nameLabel">
                  {currentLang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                </span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                aria-required="true"
                minLength="2"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <i className="fas fa-envelope"></i>
                <span id="emailLabel">
                  {currentLang === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                </span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="organization">
                <i className="fas fa-building"></i>
                <span id="orgLabel">
                  {currentLang === 'ar' ? 'المؤسسة' : 'Organization'}
                </span>
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">
                <i className="fas fa-briefcase"></i>
                <span id="roleLabel">
                  {currentLang === 'ar' ? 'الدور المهني *' : 'Professional Role *'}
                </span>
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                required
                aria-required="true"
              >
                <option value="">
                  {currentLang === 'ar' ? 'اختر الدور' : 'Select Role'}
                </option>
                <option value="physician">
                  {currentLang === 'ar' ? 'طبيب' : 'Physician'}
                </option>
                <option value="researcher">
                  {currentLang === 'ar' ? 'باحث' : 'Researcher'}
                </option>
                <option value="administrator">
                  {currentLang === 'ar' ? 'مدير مستشفى' : 'Hospital Administrator'}
                </option>
                <option value="student">
                  {currentLang === 'ar' ? 'طالب طب' : 'Medical Student'}
                </option>
                <option value="other">
                  {currentLang === 'ar' ? 'آخر' : 'Other'}
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>
                <i className="fas fa-globe"></i>
                <span id="countryLabel">
                  {currentLang === 'ar' ? 'الدولة' : 'Country'}
                </span>
              </label>
              <CountryDropdown 
                currentLang={currentLang}
                onCountryChange={handleCountryChange}
                selectedCountryCode={formData.country}
              />
            </div>

            {/* CAPTCHA Section */}
            <div className="slider-captcha">
              <span 
                className="slider-text" 
                id="sliderText" 
                ref={sliderTextRef}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  marginBottom: '1rem',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  transition: 'color 0.3s ease'
                }}
              >
                {sliderVerified 
                  ? (currentLang === 'ar' ? 'تم التحقق' : 'Verified')
                  : (currentLang === 'ar' ? 'اسحب للتحقق' : 'Slide to verify')
                }
              </span>

              <div 
                className="slider-track" 
                id="sliderTrack"
                ref={sliderRef}
                style={{
                  position: 'relative',
                  height: '44px',
                  background: '#e5e7eb',
                  borderRadius: '30px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: '2px solid transparent',
                  transition: 'border-color 0.3s ease'
                }}
                onMouseEnter={() => {
                  if (sliderRef.current && !sliderVerified) {
                    sliderRef.current.style.borderColor = 'rgba(0, 217, 255, 0.3)';
                  }
                }}
                onMouseLeave={() => {
                  if (sliderRef.current) {
                    sliderRef.current.style.borderColor = 'transparent';
                  }
                }}
              >
                <div 
                  className="slider-progress" 
                  id="sliderProgress"
                  ref={sliderProgressRef}
                  style={{
                    position: 'absolute',
                    height: '100%',
                    width: '0%',
                    borderRadius: '30px',
                    transition: 'width 0.1s ease, background-color 0.3s ease'
                  }}
                ></div>
                <div 
                  className="slider-handle" 
                  id="sliderHandle"
                  ref={sliderHandleRef}
                  onMouseDown={startDrag}
                  onTouchStart={startDrag}
                  style={{
                    position: 'absolute',
                    width: '44px',
                    height: '44px',
                    background: '#fff',
                    borderRadius: '50%',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: sliderVerified ? 'default' : 'grab',
                    left: '0px',
                    top: '0px',
                    transition: 'left 0.1s ease, transform 0.2s ease',
                    userSelect: 'none'
                  }}
                  onMouseEnter={() => {
                    if (sliderHandleRef.current && !sliderVerified) {
                      sliderHandleRef.current.style.transform = 'scale(1.05)';
                    }
                  }}
                  onMouseLeave={() => {
                    if (sliderHandleRef.current && !sliderVerified) {
                      sliderHandleRef.current.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <i 
                    className="fas fa-arrow-right"
                    style={{
                      color: '#666',
                      transition: 'transform 0.3s ease'
                    }}
                  ></i>
                </div>
              </div>

              <div 
                className="captcha-status" 
                id="captchaStatus" 
                ref={captchaStatusRef}
                style={{
                  marginTop: '5px',
                  fontSize: '0.8rem',
                  textAlign: 'center',
                  fontWeight: 600
                }}
              ></div>
              
              <p className="verifytext" id="verifyText">
                {currentLang === 'ar'
                  ? 'نسعى لضمان تواصل بشري حقيقي، يرجى سحب الشريط للإرسال'
                  : 'Try to contact a real person; please use the message to send it.'
                }
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="message">
                <i className="fas fa-comment"></i>
                <span id="messageLabel">
                  {currentLang === 'ar' ? 'معلومات إضافية' : 'Additional Information'}
                </span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="cta-button" 
              id="submitBtn"
              disabled={submitting || !sliderVerified}
              style={{
                opacity: sliderVerified ? 1 : 0.6,
                cursor: sliderVerified ? 'pointer' : 'not-allowed'
              }}
            >
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>
                    {currentLang === 'ar' ? 'جاري الإرسال...' : 'Processing...'}
                  </span>
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i>
                  <span id="submitBtnTxt">
                    {currentLang === 'ar' ? 'إرسال الطلب' : 'Submit Request'}
                  </span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AccessRequestModal;