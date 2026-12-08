export const DOCS = {
  resume: { title: 'Résumé', file: '/Manas_resume.pdf', download: 'Manas_Dasari_resume.pdf' },
};

export const openDoc = (id, from) => window.dispatchEvent(new CustomEvent('open-doc', { detail: { id, from } }));
