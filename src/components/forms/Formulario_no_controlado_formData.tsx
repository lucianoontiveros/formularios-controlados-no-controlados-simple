import { useRef, type SyntheticEvent } from "react";

const Formulario_no_controlado_formData = () => {
  const formulario = useRef<HTMLFormElement>(null);
  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    // esto es super necesario, validar si el current es null o esta entregando un HTMLFormElement
    if (!formulario.current) return;
    const formData = new FormData(formulario.current);
    const user = formData.get("user");
    const password = formData.get("password");
    const color = formData.get("color");
    const accepted = !!formData.get("accepted");

    console.log(
      `Este es el usuario: ${user} que tiene la key ${password} y eligió el color  ${color} y en cuanto a los terminos y condiciones ${
        accepted
          ? "acepto los terminos y condiciones"
          : "No acepto los terminos y condiciones"
      }`
    );
  };
  return (
    <form
      onSubmit={handleSubmit}
      ref={formulario}
    >
      <div className="form-elements">
        <h1>Formulario no controlado: formData </h1>
        <div className="inputs-elements">
          <label className="label-form"> Usuario </label>
          <input
            className="form-control"
            type="text"
            name="user"
          />
        </div>
        <div className="inputs-elements">
          <label className="label-form">Password</label>
          <input
            className="form-control"
            type="password"
            name="password"
          />
        </div>
        <div className="inputs-elements">
          <label className="label-form">Color</label>
          <select
            className="form-select"
            name="color"
          >
            <option value="">Seleccione color</option>
            <option value="rojo">Rojo</option>
            <option value="amarillo">Amarillo</option>
            <option value="azul">Azul</option>
            <option value="verde">Verde</option>
          </select>
        </div>
        <div className="inputs-elements">
          <input
            type="checkbox"
            name="accepted"
          />
          <label className="label-form">Acepto los terminos y conciones</label>
        </div>
        <div>
          <button type="submit">Enviar</button>
        </div>
      </div>
    </form>
  );
};
export default Formulario_no_controlado_formData;
