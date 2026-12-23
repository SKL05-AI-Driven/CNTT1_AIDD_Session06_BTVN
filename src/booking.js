import {useEffect, useState} from 'react';

export function today() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatDate(isoDate) {
  return isoDate.split('-').reverse().join('/');
}

export function parseDate(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return '';
  const isoDate = value.split('/').reverse().join('-');
  const date = new Date(`${isoDate}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === isoDate ? isoDate : '';
}

export async function requestJson(url, failureMessage, options) {
  const response = await fetch(url, options).catch((error) => {
    if (error.name === 'AbortError') throw error;
    throw new Error(failureMessage);
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) throw new Error(body?.error || failureMessage);
  return body;
}

export function useList(url, failureMessage) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    setResult(null);
    if (!url) return;
    const controller = new AbortController();
    requestJson(url, failureMessage, {signal: controller.signal})
      .then((data) => {
        if (!controller.signal.aborted) setResult({url, data});
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({url, error: error.message});
      });
    return () => controller.abort();
  }, [url, failureMessage]);

  return result?.url === url ? result : {loading: Boolean(url)};
}
