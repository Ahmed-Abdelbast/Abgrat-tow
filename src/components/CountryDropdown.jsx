import React, { useState, useEffect, useRef } from 'react';

const countries = [
  { code: 'AF', en: 'Afghanistan', ar: 'أفغانستان', flag: 'https://flagcdn.com/w40/af.png' },
  { code: 'AL', en: 'Albania', ar: 'ألبانيا', flag: 'https://flagcdn.com/w40/al.png' },
  { code: 'DZ', en: 'Algeria', ar: 'الجزائر', flag: 'https://flagcdn.com/w40/dz.png' },
  { code: 'AD', en: 'Andorra', ar: 'أندورا', flag: 'https://flagcdn.com/w40/ad.png' },
  { code: 'AO', en: 'Angola', ar: 'أنغولا', flag: 'https://flagcdn.com/w40/ao.png' },
  { code: 'AR', en: 'Argentina', ar: 'الأرجنتين', flag: 'https://flagcdn.com/w40/ar.png' },
  { code: 'AM', en: 'Armenia', ar: 'أرمينيا', flag: 'https://flagcdn.com/w40/am.png' },
  { code: 'AU', en: 'Australia', ar: 'أستراليا', flag: 'https://flagcdn.com/w40/au.png' },
  { code: 'AT', en: 'Austria', ar: 'النمسا', flag: 'https://flagcdn.com/w40/at.png' },
  { code: 'AZ', en: 'Azerbaijan', ar: 'أذربيجان', flag: 'https://flagcdn.com/w40/az.png' },

  { code: 'BH', en: 'Bahrain', ar: 'البحرين', flag: 'https://flagcdn.com/w40/bh.png' },
  { code: 'BD', en: 'Bangladesh', ar: 'بنغلاديش', flag: 'https://flagcdn.com/w40/bd.png' },
  { code: 'BY', en: 'Belarus', ar: 'بيلاروسيا', flag: 'https://flagcdn.com/w40/by.png' },
  { code: 'BE', en: 'Belgium', ar: 'بلجيكا', flag: 'https://flagcdn.com/w40/be.png' },
  { code: 'BZ', en: 'Belize', ar: 'بليز', flag: 'https://flagcdn.com/w40/bz.png' },
  { code: 'BJ', en: 'Benin', ar: 'بنين', flag: 'https://flagcdn.com/w40/bj.png' },
  { code: 'BO', en: 'Bolivia', ar: 'بوليفيا', flag: 'https://flagcdn.com/w40/bo.png' },
  { code: 'BA', en: 'Bosnia and Herzegovina', ar: 'البوسنة والهرسك', flag: 'https://flagcdn.com/w40/ba.png' },
  { code: 'BW', en: 'Botswana', ar: 'بوتسوانا', flag: 'https://flagcdn.com/w40/bw.png' },
  { code: 'BR', en: 'Brazil', ar: 'البرازيل', flag: 'https://flagcdn.com/w40/br.png' },
  { code: 'BG', en: 'Bulgaria', ar: 'بلغاريا', flag: 'https://flagcdn.com/w40/bg.png' },

  { code: 'CA', en: 'Canada', ar: 'كندا', flag: 'https://flagcdn.com/w40/ca.png' },
  { code: 'CL', en: 'Chile', ar: 'تشيلي', flag: 'https://flagcdn.com/w40/cl.png' },
  { code: 'CN', en: 'China', ar: 'الصين', flag: 'https://flagcdn.com/w40/cn.png' },
  { code: 'CO', en: 'Colombia', ar: 'كولومبيا', flag: 'https://flagcdn.com/w40/co.png' },
  { code: 'CR', en: 'Costa Rica', ar: 'كوستاريكا', flag: 'https://flagcdn.com/w40/cr.png' },
  { code: 'HR', en: 'Croatia', ar: 'كرواتيا', flag: 'https://flagcdn.com/w40/hr.png' },
  { code: 'CU', en: 'Cuba', ar: 'كوبا', flag: 'https://flagcdn.com/w40/cu.png' },
  { code: 'CY', en: 'Cyprus', ar: 'قبرص', flag: 'https://flagcdn.com/w40/cy.png' },
  { code: 'CZ', en: 'Czech Republic', ar: 'التشيك', flag: 'https://flagcdn.com/w40/cz.png' },

  { code: 'DK', en: 'Denmark', ar: 'الدنمارك', flag: 'https://flagcdn.com/w40/dk.png' },
  { code: 'DO', en: 'Dominican Republic', ar: 'جمهورية الدومينيكان', flag: 'https://flagcdn.com/w40/do.png' },

  { code: 'EG', en: 'Egypt', ar: 'مصر', flag: 'https://flagcdn.com/w40/eg.png' },
  { code: 'SV', en: 'El Salvador', ar: 'السلفادور', flag: 'https://flagcdn.com/w40/sv.png' },
  { code: 'EE', en: 'Estonia', ar: 'إستونيا', flag: 'https://flagcdn.com/w40/ee.png' },
  { code: 'ET', en: 'Ethiopia', ar: 'إثيوبيا', flag: 'https://flagcdn.com/w40/et.png' },

  { code: 'FI', en: 'Finland', ar: 'فنلندا', flag: 'https://flagcdn.com/w40/fi.png' },
  { code: 'FR', en: 'France', ar: 'فرنسا', flag: 'https://flagcdn.com/w40/fr.png' },

  { code: 'GE', en: 'Georgia', ar: 'جورجيا', flag: 'https://flagcdn.com/w40/ge.png' },
  { code: 'DE', en: 'Germany', ar: 'ألمانيا', flag: 'https://flagcdn.com/w40/de.png' },
  { code: 'GH', en: 'Ghana', ar: 'غانا', flag: 'https://flagcdn.com/w40/gh.png' },
  { code: 'GR', en: 'Greece', ar: 'اليونان', flag: 'https://flagcdn.com/w40/gr.png' },

  { code: 'HU', en: 'Hungary', ar: 'المجر', flag: 'https://flagcdn.com/w40/hu.png' },

  { code: 'IS', en: 'Iceland', ar: 'آيسلندا', flag: 'https://flagcdn.com/w40/is.png' },
  { code: 'IN', en: 'India', ar: 'الهند', flag: 'https://flagcdn.com/w40/in.png' },
  { code: 'ID', en: 'Indonesia', ar: 'إندونيسيا', flag: 'https://flagcdn.com/w40/id.png' },
  { code: 'IR', en: 'Iran', ar: 'إيران', flag: 'https://flagcdn.com/w40/ir.png' },
  { code: 'IQ', en: 'Iraq', ar: 'العراق', flag: 'https://flagcdn.com/w40/iq.png' },
  { code: 'IE', en: 'Ireland', ar: 'أيرلندا', flag: 'https://flagcdn.com/w40/ie.png' },
  { code: 'IT', en: 'Italy', ar: 'إيطاليا', flag: 'https://flagcdn.com/w40/it.png' },

  { code: 'JP', en: 'Japan', ar: 'اليابان', flag: 'https://flagcdn.com/w40/jp.png' },
  { code: 'JO', en: 'Jordan', ar: 'الأردن', flag: 'https://flagcdn.com/w40/jo.png' },

  { code: 'KE', en: 'Kenya', ar: 'كينيا', flag: 'https://flagcdn.com/w40/ke.png' },
  { code: 'KW', en: 'Kuwait', ar: 'الكويت', flag: 'https://flagcdn.com/w40/kw.png' },

  { code: 'LB', en: 'Lebanon', ar: 'لبنان', flag: 'https://flagcdn.com/w40/lb.png' },
  { code: 'LY', en: 'Libya', ar: 'ليبيا', flag: 'https://flagcdn.com/w40/ly.png' },
  { code: 'LT', en: 'Lithuania', ar: 'ليتوانيا', flag: 'https://flagcdn.com/w40/lt.png' },

  { code: 'MY', en: 'Malaysia', ar: 'ماليزيا', flag: 'https://flagcdn.com/w40/my.png' },
  { code: 'MX', en: 'Mexico', ar: 'المكسيك', flag: 'https://flagcdn.com/w40/mx.png' },
  { code: 'MA', en: 'Morocco', ar: 'المغرب', flag: 'https://flagcdn.com/w40/ma.png' },

  { code: 'NL', en: 'Netherlands', ar: 'هولندا', flag: 'https://flagcdn.com/w40/nl.png' },
  { code: 'NZ', en: 'New Zealand', ar: 'نيوزيلندا', flag: 'https://flagcdn.com/w40/nz.png' },
  { code: 'NG', en: 'Nigeria', ar: 'نيجيريا', flag: 'https://flagcdn.com/w40/ng.png' },
  { code: 'NO', en: 'Norway', ar: 'النرويج', flag: 'https://flagcdn.com/w40/no.png' },

  { code: 'PK', en: 'Pakistan', ar: 'باكستان', flag: 'https://flagcdn.com/w40/pk.png' },
  { code: 'PS', en: 'Palestine', ar: 'فلسطين', flag: 'https://flagcdn.com/w40/ps.png' },
  { code: 'PH', en: 'Philippines', ar: 'الفلبين', flag: 'https://flagcdn.com/w40/ph.png' },
  { code: 'PL', en: 'Poland', ar: 'بولندا', flag: 'https://flagcdn.com/w40/pl.png' },
  { code: 'PT', en: 'Portugal', ar: 'البرتغال', flag: 'https://flagcdn.com/w40/pt.png' },

  { code: 'QA', en: 'Qatar', ar: 'قطر', flag: 'https://flagcdn.com/w40/qa.png' },
  { code: 'RO', en: 'Romania', ar: 'رومانيا', flag: 'https://flagcdn.com/w40/ro.png' },
  { code: 'RU', en: 'Russia', ar: 'روسيا', flag: 'https://flagcdn.com/w40/ru.png' },

  { code: 'SA', en: 'Saudi Arabia', ar: 'السعودية', flag: 'https://flagcdn.com/w40/sa.png' },
  { code: 'RS', en: 'Serbia', ar: 'صربيا', flag: 'https://flagcdn.com/w40/rs.png' },
  { code: 'SG', en: 'Singapore', ar: 'سنغافورة', flag: 'https://flagcdn.com/w40/sg.png' },
  { code: 'ZA', en: 'South Africa', ar: 'جنوب أفريقيا', flag: 'https://flagcdn.com/w40/za.png' },
  { code: 'ES', en: 'Spain', ar: 'إسبانيا', flag: 'https://flagcdn.com/w40/es.png' },
  { code: 'SE', en: 'Sweden', ar: 'السويد', flag: 'https://flagcdn.com/w40/se.png' },
  { code: 'CH', en: 'Switzerland', ar: 'سويسرا', flag: 'https://flagcdn.com/w40/ch.png' },

  { code: 'TN', en: 'Tunisia', ar: 'تونس', flag: 'https://flagcdn.com/w40/tn.png' },
  { code: 'TR', en: 'Turkey', ar: 'تركيا', flag: 'https://flagcdn.com/w40/tr.png' },

  { code: 'UA', en: 'Ukraine', ar: 'أوكرانيا', flag: 'https://flagcdn.com/w40/ua.png' },
  { code: 'AE', en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة', flag: 'https://flagcdn.com/w40/ae.png' },
  { code: 'GB', en: 'United Kingdom', ar: 'المملكة المتحدة', flag: 'https://flagcdn.com/w40/gb.png' },
  { code: 'US', en: 'United States', ar: 'الولايات المتحدة', flag: 'https://flagcdn.com/w40/us.png' },

  { code: 'VE', en: 'Venezuela', ar: 'فنزويلا', flag: 'https://flagcdn.com/w40/ve.png' },
  { code: 'VN', en: 'Vietnam', ar: 'فيتنام', flag: 'https://flagcdn.com/w40/vn.png' },
  { code: 'YE', en: 'Yemen', ar: 'اليمن', flag: 'https://flagcdn.com/w40/ye.png' }
];

const CountryDropdown = ({ currentLang, onCountryChange, selectedCountryCode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const dropdownRef = useRef(null);
  const listRef = useRef(null);

  // تهيئة الدولة المحددة
  useEffect(() => {
    if (selectedCountryCode) {
      const country = countries.find(c => c.code === selectedCountryCode);
      if (country) {
        setSelectedCountry(country);
      }
    }
  }, [selectedCountryCode]);

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (country) => {
    setSelectedCountry(country);
    onCountryChange(country.code);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // حساب ارتفاع القائمة بناءً على عدد العناصر
  const getListHeight = () => {
    const itemHeight = 44; // ارتفاع كل عنصر بالبكسل
    const maxVisibleItems = 5;
    const totalItems = countries.length;
    const visibleItems = Math.min(totalItems, maxVisibleItems);
    return visibleItems * itemHeight;
  };

  return (
    <div className="country-dropdown" ref={dropdownRef}>
      <div 
        className="selected-country" 
        onClick={toggleDropdown}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {selectedCountry ? (
          <>
            <img 
              src={selectedCountry.flag} 
              alt={currentLang === 'ar' ? selectedCountry.ar : selectedCountry.en}
              width="22"
              height="16"
              loading="lazy"
            />
            <span id="country">
              {currentLang === 'ar' ? selectedCountry.ar : selectedCountry.en}
            </span>
          </>
        ) : (
          <span id="country">
            {currentLang === 'ar' ? 'اختر الدولة' : 'Select country'}
          </span>
        )}
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
      </div>

      <div 
        className="country-list"
        ref={listRef}
        style={{
          display: isOpen ? 'block' : 'none',
          maxHeight: `${getListHeight()}px`,
          overflowY: 'auto'
        }}
        role="listbox"
        aria-label={currentLang === 'ar' ? 'قائمة الدول' : 'Country list'}
      >
        {countries.map((country) => (
          <div
            key={country.code}
            className={`country-item ${selectedCountry?.code === country.code ? 'selected' : ''}`}
            onClick={() => handleSelect(country)}
            role="option"
            aria-selected={selectedCountry?.code === country.code}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleSelect(country);
              }
            }}
          >
            <img 
              src={country.flag} 
              alt={currentLang === 'ar' ? country.ar : country.en}
              width="22"
              height="16"
              loading="lazy"
            />
            <span>{currentLang === 'ar' ? country.ar : country.en}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryDropdown;