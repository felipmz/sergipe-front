import { useEffect, useState } from 'react';

export default function useReadingPreferences() {
  const [size, setSize] = useState(localStorage.getItem('texto') || 'normal');
  const [contrast, setContrast] = useState(localStorage.getItem('contraste') === 'true');
  const [motion, setMotion] = useState(localStorage.getItem('semMovimento') === 'true');

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.size = size;
    root.classList.toggle('alto-contraste', contrast);
    root.classList.toggle('sem-movimento', motion);
    localStorage.setItem('texto', size);
    localStorage.setItem('contraste', contrast);
    localStorage.setItem('semMovimento', motion);
  }, [size, contrast, motion]);

  return { size, setSize, contrast, setContrast, motion, setMotion };
}
