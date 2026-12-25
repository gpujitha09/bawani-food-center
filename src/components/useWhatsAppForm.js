import { useRef, useState } from 'react';
import { whatsappUrl } from '../lib/whatsapp.js';

// Shared behaviour of the checkout and bulk enquiry forms: values, validation,
// moving focus to the first error, and opening WhatsApp with the message.
export function useWhatsAppForm({ initialValues, validate, buildMessage }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [sentUrl, setSentUrl] = useState(null);
  const formRef = useRef(null);

  function onChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _fixed, ...rest }) => rest);
    setSentUrl(null);
  }

  function onSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = [...formRef.current.elements].find((element) => found[element.name]);
      firstInvalid?.focus();
      return;
    }
    const url = whatsappUrl(buildMessage(values));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  }

  const register = (name) => ({ name, value: values[name], error: errors[name], onChange });

  return { values, errors, formRef, onChange, onSubmit, register, sentUrl, clearSent: () => setSentUrl(null) };
}
