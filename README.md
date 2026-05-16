# Prácticas de React: Formularios Controlados y No Controlados

Este proyecto contiene ejemplos prácticos de diferentes enfoques para manejar formularios en React, ideal para nivel inicial.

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

**Qué hace**: Muestra el enfoque controlado con manejo completo del estado.

**Conceptos clave**:
- `useState`: Almacena el estado del formulario
- `onChange`: Actualiza el estado en cada cambio
- `value`: El valor viene del estado de React
- Validación en tiempo real (botón deshabilitado)

**Uso ideal**: Formularios con validación compleja, campos dependientes, feedback inmediato.

### 2. Formulario No Controlado con useRef (`Formulario_no_controlado.tsx`)

**Qué hace**: Ejemplo simple usando `useRef` para acceder a los valores.

**Conceptos clave**:
- `useRef`: Crea referencias directas a los elementos DOM
- Acceso a valores solo al enviar el formulario
- No hay re-renderizados por cambios en inputs

**Uso ideal**: Formularios simples, pocos campos, sin necesidad de validación en tiempo real.

### 3. Formulario No Controlado con FormData (`Formulario_no_controlado_formData.tsx`)

**Qué hace**: Enfoque moderno usando la API `FormData` para formularios más complejos.

**Conceptos clave**:
- `FormData`: API nativa del navegador para manejar formularios
- `ref` al formulario completo
- Acceso a todos los campos con `formData.get()`
- Manejo correcto de checkboxes

**Uso ideal**: Formularios con muchos campos, integración con APIs, cuando necesitas enviar datos directamente.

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

- React 19
- TypeScript
- Vite
- CSS puro

---

Este proyecto es educativo y está diseñado para aprender los fundamentos del manejo de formularios en React.
