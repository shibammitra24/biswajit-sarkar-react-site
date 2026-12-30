import { useRef, useState } from 'react';

/* The popup shows "sending" at least this long, so that it does not flash past. */
const SHORTEST_SENDING = 1200;

/* Sends a form to one of the scripts in api/ and follows how it goes.
   toBody: makes the request body from the FormData; without it the form is sent as it is, with its files.
   Give formProps to the <form> and dialogProps to <SendDialog>. */
export default function useSendForm(address, toBody = (data) => data) {
  const [status, setStatus] = useState('idle'); /* idle, sending, sent or failed */
  const ref = useRef(null);

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    setStatus('sending');
    const shown = new Promise((resolve) => setTimeout(resolve, SHORTEST_SENDING));
    let ok = false;
    try {
      const response = await fetch(address, { method: 'POST', body: toBody(new FormData(form)) });
      ({ ok } = await response.json());
    } catch {
      /* No connection, or a host without the script: ok stays false. */
    }
    await shown;
    if (ok) form.reset(); /* otherwise what the visitor wrote stays in the form */
    setStatus(ok ? 'sent' : 'failed');
  }

  return {
    formProps: { ref, onSubmit },
    dialogProps: {
      status,
      onClose: () => setStatus('idle'),
      onRetry: () => ref.current.requestSubmit(),
    },
  };
}
