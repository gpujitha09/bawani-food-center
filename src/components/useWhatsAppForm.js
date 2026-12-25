import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappUrl } from '../lib/whatsapp.js';

// Shared behaviour of the checkout and bulk enquiry forms: values, validation,
// moving focus to the first error, and opening WhatsApp with the message.
// Errors are kept as codes, so messages on screen follow a language change.
export function useWhatsAppForm({ initialValues, validate, buildMessage }) {
  const { language, t } = useLanguage();
  const [values, setValues] = useState(initialValues);
  const [errorCodes, setErrorCodes] = useState({});
  const [sentUrl, setSentUrl] = useState(null);
  const formRef = useRef(null);

  // The prepared message is in the previous language, so stop offering it.
  useEffect(() => setSentUrl(null), [language]);

  function onChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrorCodes(({ [name]: _fixed, ...rest }) => rest);
    setSentUrl(null);
  }

  function onSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrorCodes(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = [...formRef.current.elements].find((element) => found[element.name]);
      firstInvalid?.focus();
      return;
    }
    const url = whatsappUrl(buildMessage(values, language));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  }

  const register = (name) => ({ name, value: values[name], error: t.errors[errorCodes[name]], onChange });

  return { formRef, onSubmit, register, sentUrl, clearSent: () => setSentUrl(null) };
}
