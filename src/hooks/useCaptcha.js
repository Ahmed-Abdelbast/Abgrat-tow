import { useState, useRef, useEffect } from 'react';

export const generateCaptcha = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const useCaptcha = () => {
  const [captchaCode, setCaptchaCode] = useState('');
  const [captchaStatus, setCaptchaStatus] = useState('');
  const [captchaValid, setCaptchaValid] = useState(false);

  const generateNewCaptcha = () => {
    const code = generateCaptcha();
    setCaptchaCode(code);
    setCaptchaStatus('');
    setCaptchaValid(false);
    return code;
  };

  const validateCaptcha = (input) => {
    if (input.toUpperCase() === captchaCode.toUpperCase()) {
      setCaptchaStatus('valid');
      setCaptchaValid(true);
      return true;
    } else {
      setCaptchaStatus('invalid');
      setCaptchaValid(false);
      generateNewCaptcha();
      return false;
    }
  };

  useEffect(() => {
    generateNewCaptcha();
  }, []);

  return {
    captchaCode,
    captchaStatus,
    captchaValid,
    generateNewCaptcha,
    validateCaptcha
  };
};