# Prácticas de React: Formularios Controlados y No Controlados

Este proyecto contiene ejemplos prácticos de diferentes enfoques para manejar formularios en React, ideal para nivel inicial. Incluye implementaciones con CSS puro y con Bootstrap 5, además de componentes interactivos de perfil de usuario.

## 🚀 Instalación y Ejecución

```bash
npm install
npm run dev
```

## 📚 Conceptos Principales

### Formularios Controlados vs No Controlados

#### **Formularios Controlados**
- **Definición**: React controla el estado de cada input mediante `useState`
- **Características**:
  - Cada cambio en el input actualiza el estado
  - El valor del input viene del estado de React
  - Mayor control y validación en tiempo real
  - Más código pero más predecible

#### **Formularios No Controlados**
- **Definición**: El DOM maneja el estado, React solo accede cuando es necesario
- **Características**:
  - Los inputs mantienen su propio estado interno
  - Se accede a los valores solo al enviar el formulario
  - Menos código, menos renderizados
  - Menor control en tiempo real

## 📁 Estructura de Componentes

### 1. Formulario Controlado (`Formulario_controlado.tsx`)

**Qué hace**: Muestra el enfoque controlado con manejo completo del estado usando CSS puro.

**Conceptos clave**:
- `useState`: Almacena el estado del formulario
- `onChange`: Actualiza el estado en cada cambio
- `value`: El valor viene del estado de React
- Validación en tiempo real (botón deshabilitado hasta aceptar términos)

**Campos**: Usuario, Password, Color (select), Aceptación de términos (checkbox)

**Uso ideal**: Formularios con validación compleja, campos dependientes, feedback inmediato.

### 2. Formulario No Controlado con useRef (`Formulario_no_controlado.tsx`)

**Qué hace**: Ejemplo simple usando `useRef` para acceder a los valores.

**Conceptos clave**:
- `useRef`: Crea referencias directas a los elementos DOM
- Acceso a valores solo al enviar el formulario
- No hay re-renderizados por cambios en inputs

**Campos**: Usuario, Password

**Uso ideal**: Formularios simples, pocos campos, sin necesidad de validación en tiempo real.

### 3. Formulario No Controlado con FormData (`Formulario_no_controlado_formData.tsx`)

**Qué hace**: Enfoque moderno usando la API `FormData` para formularios más complejos.

**Conceptos clave**:
- `FormData`: API nativa del navegador para manejar formularios
- `ref` al formulario completo
- Acceso a todos los campos con `formData.get()`
- Manejo correcto de checkboxes con conversión a booleano

**Campos**: Usuario, Password, Color (select), Aceptación de términos (checkbox)

**Uso ideal**: Formularios con muchos campos, integración con APIs, cuando necesitas enviar datos directamente.

### 4. Formulario Controlado con Bootstrap (`Formulario_boostrap.tsx`) ⭐ NUEVO

**Qué hace**: Implementación avanzada de formulario controlado usando Bootstrap 5 con validación en tiempo real y feedback visual.

**Conceptos clave**:
- `useState` doble: uno para datos del formulario, otro para estado de validación
- Validación con regex para password (mínimo 8 caracteres, alfanumérico)
- Clases de Bootstrap: `is-valid`, `is-invalid`, `valid-feedback`, `invalid-feedback`
- Switch statement para manejar diferentes tipos de campos
- Botón deshabilitado hasta que todos los campos sean válidos

**Validaciones**:
- Usuario: mínimo 3 caracteres
- Password: regex `/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/`
- Color: campo requerido
- Términos: debe estar marcado

**Campos**: Usuario, Password, Color (select), Aceptación de términos (checkbox)

**Uso ideal**: Formularios profesionales con validación robusta, feedback visual inmediato, integración con frameworks CSS.

### 5. Componente Button (`Button.tsx`)

**Qué hace**: Botón interactivo que muestra el estado emocional de un usuario.

**Conceptos clave**:
- `useState`: Alterna entre mostrar "Estado" y el estado del usuario
- Búsqueda en array de estados por nombre de usuario
- Renderizado condicional con operador ternario
- Estilos inline personalizados

**Props**:
- `estados`: Array de objetos con icono, estado y nombre de usuario
- `userName`: Nombre del usuario actual

**Uso ideal**: Mostrar información contextual del usuario, estados interactivos, perfiles de usuario.

### 6. Componente Principal (`App.tsx`)

**Qué hace**: Componente principal que integra el perfil de usuario y todos los formularios de ejemplo.

**Características**:
- Perfil de usuario con imagen, nombre, edad y ciudad
- Integración del componente Button con estados de usuario
- Renderizado de los 4 formularios en contenedores separados
- Datos de usuario hardcodeados para demostración

**Estructura**:
- Sección de perfil con imagen y datos personales
- Botón de estado emocional
- Contenedores para cada tipo de formulario

## 🔑 Conceptos Técnicos Importantes

### Hooks Utilizados

**useState**
```typescript
const [dataForm, setDataForm] = useState<DataForm>({...});
```
- Almacena y actualiza el estado del componente
- Provoca re-renderizado cuando cambia

**useRef**
```typescript
const inputRef = useRef<HTMLInputElement>(null);
```
- Crea referencias que persisten entre renderizados
- No provoca re-renderizados
- Acceso directo al DOM

### TypeScript en Formularios

**Interfaces para tipado**
```typescript
interface DataForm {
  username: string;
  password: string;
  color: string;
  accepted: boolean;
}
```
- Define la estructura de los datos
- Proporciona autocompletado y validación de tipos
- Hace el código más mantenible

### Manejo de Eventos

**SyntheticEvent**
```typescript
const handleEvents = (e: SyntheticEvent<HTMLInputElement>) => {
  const elemento = e.currentTarget;
  const { name, value } = elemento;
};
```
- Eventos sintéticos de React (wrapper de eventos nativos)
- `currentTarget`: Elemento que tiene el event listener
- `target`: Elemento que disparó el evento

## 🎯 Cuándo Usar Cada Enfoque

### Usa Formularios Controlados cuando:
- Necesitas validación en tiempo real
- Los campos dependen unos de otros
- Quieres feedback inmediato al usuario
- El formulario es complejo con muchas reglas

### Usa Formularios No Controlados cuando:
- El formulario es simple
- No necesitas validación en tiempo real
- Quieres minimizar re-renderizados
- Solo necesitas los datos al enviar

## 📖 Recursos Adicionales

- [Documentación oficial de React - Formularios](https://react.dev/reference/react-dom/components/input)
- [TypeScript para React](https://www.typescriptlang.org/docs/handbook/react.html)
- [API FormData](https://developer.mozilla.org/es/docs/Web/API/FormData)

## 🛠️ Tecnologías

- React 19.2.5
- TypeScript 6.0.2
- Vite 8.0.10
- Bootstrap 5.3.8
- CSS puro

---

Este proyecto es educativo y está diseñado para aprender los fundamentos del manejo de formularios en React.
