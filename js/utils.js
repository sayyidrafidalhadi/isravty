function createElement(tag, attrs = {}, children = '') {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') el.className = value;
    else if (key === 'style' && typeof value === 'object') Object.assign(el.style, value);
    else if (key.startsWith('on')) el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value);
  }
  if (typeof children === 'string') el.innerHTML = children;
  else if (children instanceof HTMLElement) el.appendChild(children);
  else if (Array.isArray(children)) children.forEach(c => el.appendChild(c));
  return el;
}

function $(selector, parent = document) {
  return parent.querySelector(selector);
}

function $$(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

function html(strings, ...values) {
  let result = '';
  strings.forEach((str, i) => {
    result += str + (values[i] !== undefined ? values[i] : '');
  });
  const template = document.createElement('template');
  template.innerHTML = result.trim();
  return template.content.firstChild;
}

function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}
