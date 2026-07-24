const authState = {
  user: null,
  loading: false,
  listeners: [],
};

function onAuthChange(callback) {
  authState.listeners.push(callback);
  return () => {
    authState.listeners = authState.listeners.filter(fn => fn !== callback);
  };
}

async function signIn(email, password) {
  if (email === 'admin@isra.com' && password === 'admin123') {
    authState.user = { id: '1', email, role: 'admin' };
    authState.loading = false;
    authState.listeners.forEach(fn => fn(authState.user));
    return;
  }
  throw new Error('Invalid email or password');
}

async function signOut() {
  authState.user = null;
  authState.listeners.forEach(fn => fn(null));
}
