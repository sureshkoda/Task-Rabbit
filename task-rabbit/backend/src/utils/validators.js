const banned = ['sex','porn','adult','xxx'];
export function containsAdultContent(text=''){
  const t = text.toLowerCase();
  return banned.some(w => t.includes(w));
}
