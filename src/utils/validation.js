export function validateTodoTitle(title) {
  if (!title || typeof title !== 'string') return { valid: false, error: 'Title is required' };
  const trimmed = title.trim();
  if (trimmed.length === 0) return { valid: false, error: 'Title cannot be empty' };
  if (trimmed.length > 200) return { valid: false, error: 'Title must be under 200 characters' };
  return { valid: true, value: trimmed };
}

export function sanitizeInput(str) {
  return str.replace(/[<>'"&]/g, c => ({ '<':'&lt;', '>':'&gt;', "'": '&#39;', '"':'&quot;', '&':'&amp;' }[c]));
}
