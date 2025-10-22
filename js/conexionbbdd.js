// This file is a browser-friendly ES module that exports iniciarSesion(email, password).
// It uses Firebase's modular SDK. When loading in the browser directly (via <script type="module">)
// it's simpler to import Firebase from the official CDN in the HTML. However, many browsers
// support direct ESM imports from node_modules only when served by a bundler. To keep this
// project minimal we will assume the login page includes Firebase via the CDN and that
// the global `firebase` namespace is NOT present. Instead we will dynamically import
// the modular SDK from the official firebase CDN endpoints which support ESM.

// Exported function contract:
// - iniciarSesion(email: string, password: string) -> Promise<void>
// - Shows errors in #errorMessage and logs to console.

// NOTE: This module dynamically imports only the auth functions it needs so the file
// can be used in the browser without a build step.

let authInstance = null;

async function ensureFirebaseInitialized() {
    if (authInstance) return authInstance;

    try {
        // Load only the parts of the Firebase JS SDK we need using the CDN ESM entrypoints.
        // These URLs are stable for Firebase v9+ modular SDK. If you need a specific
        // version pin it (e.g. 9.22.1) like .../9.22.1/firebase-app.js
        const [{ initializeApp }, { getAuth }] = await Promise.all([
            import('https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js'),
            import('https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js')
        ]);

        const firebaseConfig = {
            apiKey: "AIzaSyAMB4PTSyv_CXh4xTNLxdPLHup2VqJN054",
            authDomain: "hydroflow-8ce02.firebaseapp.com",
            projectId: "hydroflow-8ce02",
            storageBucket: "hydroflow-8ce02.firebasestorage.app",
            messagingSenderId: "426192239633",
            appId: "1:426192239633:web:00ecaafab68caca0ae85b0",
            measurementId: "G-ZK0GLDZ1EB"
        };

        console.log('Inicializando Firebase desde CDN...');
        const app = initializeApp(firebaseConfig);
        authInstance = getAuth(app);
        console.log('Firebase Auth inicializado.');
        return authInstance;

    } catch (err) {
        console.error('Error al cargar Firebase desde CDN:', err);
        throw err;
    }
}

// Helper to map Firebase auth error codes to friendly Spanish messages
function friendlyAuthMessage(code, fallback) {
    switch (code) {
        case 'auth/invalid-email': return 'El formato del correo electrónico no es válido.';
        case 'auth/user-not-found':
        case 'auth/wrong-password': return 'Correo electrónico o contraseña incorrectos.';
        case 'auth/user-disabled': return 'Tu cuenta ha sido deshabilitada.';
        case 'auth/network-request-failed': return 'Problema de conexión a la red. Revisa tu internet.';
        default: return fallback || code;
    }
}

// Exported function used by login.html
export async function iniciarSesion(email, password) {
    const errorMessageDisplay = document.getElementById('errorMessage');
    if (!errorMessageDisplay) {
        console.warn('No se encontró #errorMessage en el DOM. Creando uno temporal.');
        // create a temporary display area near the top of body so user sees messages
        const p = document.createElement('p');
        p.id = 'errorMessage';
        p.style.color = 'red';
        p.style.marginTop = '10px';
        document.body.prepend(p);
    }

    const display = document.getElementById('errorMessage');
    if (display) display.textContent = '';

    if (!email || !password) {
        if (display) display.textContent = 'Por favor, ingresa tu correo y contraseña.';
        return;
    }

    try {
        const auth = await ensureFirebaseInitialized();
        // import signInWithEmailAndPassword lazily
        const { signInWithEmailAndPassword } = await import('https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js');
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('Usuario autenticado:', user.email);
        if (display) display.textContent = '';
        // For now show a friendly alert; in production redirect to main page
        alert(`Bienvenido, ${user.email}!`);
        // window.location.href = 'main.html';
    } catch (err) {
        console.error('Error en iniciarSesion:', err);
        const code = err.code || 'unknown';
        const message = friendlyAuthMessage(code, err.message || String(err));
        const displayEl = document.getElementById('errorMessage');
        if (displayEl) displayEl.textContent = `Error: ${message}`;
    }
}

// Optional: attach a default event listener if the page includes the standard IDs
// This helps when developer forgets to wire up the import; it's a small convenience.
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('loginButton');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    if (btn && emailInput && passwordInput) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            iniciarSesion(emailInput.value.trim(), passwordInput.value);
        });
    }
});
