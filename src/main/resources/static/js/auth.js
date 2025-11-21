// Estado de autenticación
let usuario = null;

// Elementos del DOM para auth
const elementos = {
    formLogin: document.getElementById('formLogin'),
    formRegistro: document.getElementById('formRegistro'),
    authTabs: document.querySelectorAll('.auth-tab'),
    authLinks: document.querySelectorAll('.auth-link')
};

// Patrones de validación (iguales que backend)
const PATTERNS = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    nombre: /^(?!.*(.)\1{2,})[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/
};

// Nombres no válidos
const INVALID_NAMES = [
    'jiji', 'jojo', 'papa', 'mama', 'aaaa', 'bbbb', 'cccc', 'dddd', 'eeee',
    'ffff', 'gggg', 'hhhh', 'iiii', 'jjjj', 'kkkk', 'llll', 'mmmm', 'nnnn',
    'oooo', 'pppp', 'qqqq', 'rrrr', 'ssss', 'tttt', 'uuuu', 'vvvv', 'wwww',
    'xxxx', 'yyyy', 'zzzz', 'test', 'admin', 'user', 'usuario', 'nombre',
    'abcde', 'qwert', 'asdfg', 'zxcvb', '12345', '00000', '11111', '22222',
    'pepe', 'lolo', 'lala', 'coco', 'kaka', 'pipi', 'popo', 'pupu', 'toto',
    'zozo', 'fofo', 'vovo', 'bobo', 'nono', 'momo', 'roro', 'soso', 'yoyo'
];

// Inicializar auth
function inicializarAuth() {
    // Verificar si ya está autenticado
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
        window.location.href = '/index.html';
        return;
    }
    
    inicializarAuthListeners();
    inicializarValidacionesAuth();
    aplicarModoOscuroAuth();
}

// Inicializar event listeners para auth
function inicializarAuthListeners() {
    // Tabs de login/registro
    elementos.authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabType = tab.getAttribute('data-tab');
            cambiarTabAuth(tabType);
        });
    });
    
    // Links de cambio entre login/registro
    elementos.authLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabType = link.getAttribute('data-tab');
            cambiarTabAuth(tabType);
        });
    });
    
    // Formulario login
    elementos.formLogin.addEventListener('submit', async (e) => {
        e.preventDefault();
        await iniciarSesion();
    });
    
    // Formulario registro
    elementos.formRegistro.addEventListener('submit', async (e) => {
        e.preventDefault();
        await registrarUsuario();
    });
}

// Aplicar modo oscuro en auth
function aplicarModoOscuroAuth() {
    const preferencia = localStorage.getItem('modoOscuro');
    if (preferencia === 'false') {
        document.body.classList.add('modo-claro');
    }
}

// ✅ VALIDACIONES MEJORADAS EN TIEMPO REAL
function inicializarValidacionesAuth() {
    const campos = ['loginEmail', 'loginPassword', 'regNombre', 'regEmail', 'regPassword', 'regConfirmPassword'];
    
    campos.forEach(campoId => {
        const input = document.getElementById(campoId);
        if (input) {
            // Validar en tiempo real mientras escribe
            input.addEventListener('input', function(e) {
                validarCampoAuthEnTiempoReal(e);
            });
            
            // Validar al perder el foco
            input.addEventListener('blur', validarCampoAuthEnTiempoReal);
            
            // Para contraseña, agregar indicador de fortaleza
            if (campoId === 'regPassword') {
                input.addEventListener('input', mostrarFortalezaPassword);
            }
        }
    });
}

function validarCampoAuthEnTiempoReal(event) {
    const campo = event.target;
    const valor = campo.value.trim();
    const formGroup = campo.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    // Limpiar estados anteriores
    formGroup.classList.remove('error', 'success');
    if (errorElement) errorElement.textContent = '';
    
    let esValido = true;
    let mensajeError = '';
    
    // Solo validar si hay contenido
    if (valor.length > 0) {
        switch(campo.id) {
            case 'regNombre':
                if (!validarNombre(valor)) {
                    mensajeError = 'El nombre debe contener solo letras y espacios, sin caracteres repetitivos o sin sentido';
                    esValido = false;
                }
                break;
                
            case 'regEmail':
            case 'loginEmail':
                if (!validarEmail(valor)) {
                    mensajeError = 'El email debe seguir el formato internacional estándar (ejemplo@dominio.com)';
                    esValido = false;
                }
                break;
                
            case 'regPassword':
                if (!validarPassword(valor)) {
                    mensajeError = 'La contraseña debe tener al menos 6 caracteres, incluyendo una mayúscula, una minúscula y un número';
                    esValido = false;
                }
                break;
                
            case 'regConfirmPassword':
                const password = document.getElementById('regPassword').value;
                if (valor !== password) {
                    mensajeError = 'Las contraseñas no coinciden';
                    esValido = false;
                }
                break;
        }
    }
    
    // Aplicar estilos visuales
    if (valor.length > 0) {
        if (!esValido) {
            formGroup.classList.add('error');
            if (errorElement) errorElement.textContent = mensajeError;
        } else {
            formGroup.classList.add('success');
        }
    }
    
    return esValido;
}

// ✅ FUNCIÓN PARA MOSTRAR FORTALEZA DE CONTRASEÑA
function mostrarFortalezaPassword(event) {
    const password = event.target.value;
    const strengthBar = document.getElementById('passwordStrengthBar');
    const strengthText = document.getElementById('passwordStrengthText');
    
    if (!strengthBar || !strengthText) return;
    
    let strength = 0;
    let text = '';
    let className = '';
    
    if (password.length >= 6) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    switch(strength) {
        case 0:
        case 1:
            text = 'Muy débil';
            className = 'strength-weak';
            break;
        case 2:
            text = 'Débil';
            className = 'strength-weak';
            break;
        case 3:
            text = 'Media';
            className = 'strength-medium';
            break;
        case 4:
            text = 'Fuerte';
            className = 'strength-strong';
            break;
        case 5:
            text = 'Muy fuerte';
            className = 'strength-strong';
            break;
    }
    
    strengthBar.className = 'strength-fill ' + className;
    strengthText.textContent = 'Fortaleza: ' + text;
}

// ✅ VALIDACIÓN AVANZADA DE NOMBRE
function validarNombre(nombre) {
    if (!nombre || nombre.trim().length < 2) return false;
    
    // Verificar patrón básico
    if (!PATTERNS.nombre.test(nombre)) return false;
    
    const nombreLower = nombre.toLowerCase().trim();
    
    // Verificar contra lista de nombres no válidos
    if (INVALID_NAMES.includes(nombreLower)) return false;
    
    // Verificar que tenga al menos 2 caracteres diferentes
    const caracteresUnicos = new Set(nombreLower.replace(/\s/g, ''));
    if (caracteresUnicos.size < 2) return false;
    
    // Verificar que no tenga más de 2 espacios consecutivos
    if (nombre.includes('   ')) return false;
    
    // Verificar que no sea solo números
    if (/^\d+$/.test(nombre.replace(/\s/g, ''))) return false;
    
    // Verificar que no tenga palabras repetidas
    const palabras = nombreLower.split(/\s+/);
    const palabrasUnicas = new Set(palabras);
    if (palabras.length !== palabrasUnicas.size) return false;
    
    return true;
}

// ✅ VALIDACIÓN AVANZADA DE EMAIL
function validarEmail(email) {
    if (!email) return false;
    return PATTERNS.email.test(email);
}

// ✅ VALIDACIÓN DE CONTRASEÑA
function validarPassword(password) {
    if (!password || password.length < 6) return false;
    return PATTERNS.password.test(password);
}

// Cambiar entre login y registro
function cambiarTabAuth(tab) {
    // Actualizar tabs
    elementos.authTabs.forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Actualizar formularios
    elementos.formLogin.classList.remove('active');
    elementos.formRegistro.classList.remove('active');
    document.getElementById(`form${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
    
    // Limpiar errores
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error', 'success');
        const errorElement = group.querySelector('.error-message');
        if (errorElement) errorElement.textContent = '';
    });
    
    // Limpiar formularios
    if (tab === 'login') {
        elementos.formLogin.reset();
    } else {
        elementos.formRegistro.reset();
        // Resetear indicador de fortaleza de contraseña
        const strengthBar = document.getElementById('passwordStrengthBar');
        const strengthText = document.getElementById('passwordStrengthText');
        if (strengthBar && strengthText) {
            strengthBar.className = 'strength-fill';
            strengthText.textContent = 'Fortaleza: ';
        }
    }
}

// Función para iniciar sesión
async function iniciarSesion() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Validar campos
    if (!email || !password) {
        mostrarNotificacion('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Validar email
    if (!validarEmail(email)) {
        mostrarNotificacion('El email no cumple con el formato internacional estándar', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('usuario', JSON.stringify(data.usuario));
            mostrarNotificacion('¡Bienvenido!', 'success');
            setTimeout(() => {
                window.location.href = '/index.html';
            }, 1000);
        } else {
            mostrarNotificacion(data.error || 'Credenciales inválidas', 'error');
        }
    } catch (error) {
        console.error('Error en login:', error);
        mostrarNotificacion('Error de conexión', 'error');
    }
}

// Función para registrar usuario
async function registrarUsuario() {
    // Validar todos los campos antes de enviar
    const campos = ['regNombre', 'regEmail', 'regPassword', 'regConfirmPassword'];
    let todosValidos = true;
    
    campos.forEach(campoId => {
        const input = document.getElementById(campoId);
        const event = new Event('blur');
        input.dispatchEvent(event);
        
        if (input.value.trim().length > 0 && !validarCampoAuthEnTiempoReal({ target: input })) {
            todosValidos = false;
        }
    });
    
    if (!todosValidos) {
        mostrarNotificacion('Por favor, corrige los errores en el formulario', 'error');
        return;
    }
    
    const nombre = document.getElementById('regNombre').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Validaciones finales
    if (!nombre || !email || !password || !confirmPassword) {
        mostrarNotificacion('Por favor, completa todos los campos', 'error');
        return;
    }
    
    if (!validarNombre(nombre)) {
        mostrarNotificacion('El nombre contiene caracteres no permitidos, es repetitivo o no tiene sentido', 'error');
        return;
    }
    
    if (!validarEmail(email)) {
        mostrarNotificacion('El email no cumple con el formato internacional estándar', 'error');
        return;
    }
    
    if (!validarPassword(password)) {
        mostrarNotificacion('La contraseña debe tener al menos 6 caracteres, incluyendo una mayúscula, una minúscula y un número', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        mostrarNotificacion('Las contraseñas no coinciden', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/auth/registro', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            mostrarNotificacion('¡Cuenta creada exitosamente!', 'success');
            cambiarTabAuth('login');
            elementos.formRegistro.reset();
            
            // Limpiar indicadores de validación
            document.querySelectorAll('#formRegistro .form-group').forEach(group => {
                group.classList.remove('error', 'success');
            });
            
            // Resetear indicador de fortaleza
            const strengthBar = document.getElementById('passwordStrengthBar');
            const strengthText = document.getElementById('passwordStrengthText');
            if (strengthBar && strengthText) {
                strengthBar.className = 'strength-fill';
                strengthText.textContent = 'Fortaleza: ';
            }
        } else {
            mostrarNotificacion(data.error || 'Error en el registro', 'error');
        }
    } catch (error) {
        console.error('Error en registro:', error);
        mostrarNotificacion('Error de conexión', 'error');
    }
}

// Sistema de notificaciones
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo === 'error' ? 'notificacion-error' : ''}`;
    notificacion.innerHTML = `
        <div class="notificacion-contenido">
            <span class="notificacion-icono">${tipo === 'success' ? '✅' : '❌'}</span>
            <span class="notificacion-mensaje">${mensaje}</span>
            <button class="notificacion-cerrar" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        if (notificacion.parentElement) {
            notificacion.remove();
        }
    }, 5000);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarAuth);