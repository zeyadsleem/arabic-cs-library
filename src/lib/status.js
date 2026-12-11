// One home for the book status labels and their badge classes.
//
// The same five labels were written out twice, once on the catalogue and once on
// the book landing page, so a wording change had to be made in two places and the
// second one was easy to miss. The labels are English-first now, like the pages
// they lead to.

export const statusLabels = {
  translated: 'Translated (مترجم)',
  'in-progress': 'In progress (قيد الإنجاز)',
  planned: 'Planned (قيد الترجمة)',
  blocked: 'Not translatable (غير قابل للترجمة)',
  reference: 'Reference (مرجع للقراءة)',
};

export const statusClasses = {
  translated: 'badge--done',
  'in-progress': 'badge--progress',
  planned: 'badge--planned',
  blocked: 'badge--blocked',
  reference: 'badge--reference',
};

// Accepts a book object or a bare status string, because the two callers differ.
export const statusLabel = (value) => {
  if (value && typeof value === 'object') {
    return value.statusText || statusLabels[value.status] || value.status;
  }
  return statusLabels[value] || value;
};

export const statusClass = (value) => {
  const status = value && typeof value === 'object' ? value.status : value;
  return statusClasses[status] || 'badge--planned';
};
