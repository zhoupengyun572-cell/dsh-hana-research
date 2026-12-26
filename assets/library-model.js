// 分页前和旧版全量接口使用同一套检索规则。排序稳定，同分时沿用入库列表的顺序。
export const libraryOrders = [
  ['year', '年份从新到旧'], ['cited', '被引次数最多'], ['priority', '优先级最高'], ['title', '标题 A–Z'],
];

export function selectPapers(papers, params) {
  const get = key => (params.get(key) || '').trim();
  const has = key => get(key) && get(key) !== '全部';
  const terms = [get('q'), get('customTag')].filter(Boolean).map(term => term.toLowerCase());
  const selected = papers.filter(paper => {
    if (has('topic') && paper.topic !== get('topic')) return false;
    if (has('venue') && paper.venue !== get('venue')) return false;
    if (has('readStatus') && (paper.readStatus || 'unread') !== get('readStatus')) return false;
    if (has('collection') && !paper.collectionIds?.includes(get('collection'))) return false;
    if (has('methodology') && !paper.methodology?.includes(get('methodology'))) return false;
    if (get('favorite') === '1' && !paper.favorite) return false;
    if (get('localPdf') === '1' && !paper.attachmentId) return false;
    if (!terms.length) return true;
    const text = [paper.title, paper.authors, paper.topic, paper.venue, paper.abstract, paper.doi].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  switch (get('order')) {
    case 'cited': return selected.sort((a, b) => (b.citedByCount ?? -1) - (a.citedByCount ?? -1));
    case 'priority': return selected.sort((a, b) => (a.priority || 'z').localeCompare(b.priority || 'z'));
    case 'title': return selected.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN', { numeric: true }));
    default: return selected.sort((a, b) => (b.year || 0) - (a.year || 0));
  }
}

export function libraryCounts(papers) {
  const counts = { unread: 0, reading: 0, read: 0, pdf: 0, favorite: 0 };
  for (const paper of papers) {
    if (paper.favorite) counts.favorite++;
    if (paper.attachmentId) counts.pdf++;
    if (paper.readStatus === 'read') counts.read++;
    else if (paper.readStatus === 'reading') counts.reading++;
    else counts.unread++;
  }
  return counts;
}
