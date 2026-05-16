import { useState, type SyntheticEvent } from "react";

interface DataForm {
  username: string;
  password: string;
  color: string;
  accepted: boolean;
}

const Formulario_controlado = () => {
  const [dataForm, setDataForm] = useState<DataForm>({
    username: "",
    password: "",
    color: "",
    accepted: false,
  });

  // metodo para el submit
  const handleForm = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(`El formulario envió los siguientes datos
      usuario: ${dataForm.username},
      password: ${dataForm.password}
      color: ${dataForm.color}
      accepted: ${dataForm.accepted}
      `);
  };

  // metodo para los eventos controlados.
  const handleEvents = (
    e: SyntheticEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const elemento = e.currentTarget;
    const { name, value } = elemento;
    if (elemento.type === "checkbox") {
      setDataForm((prev) => ({ ...prev, [name]: elemento.checked }));
    } else {
      setDataForm((prev) => ({ ...prev, [name]: value }));
    }
    console.log(name, value);
  };

  return (
    <form onSubmit={handleForm}>
      <div className="form-elements">
        <h1>Formulario Controlado</h1>
        <div className="inputs-elements">
          <label className="form-label">Usuario</label>
          <input
            className="form-control"
            type="text"
            name="username"
            value={dataForm.username}
            onChange={handleEvents}
          />
        </div>
        <div className="inputs-elements">
          <label>Password</label>
          <input
            className="form-control"
            type="password"
            name="password"
            value={dataForm.password}
            onChange={handleEvents}
          />
        </div>
        <div className="inputs-elements">
          <label className="form-label"> Color</label>
          <select
            className="form-select"
            name="color"
            value={dataForm.color}
            onChange={handleEvents}
          >
            <option
              value=""
              disabled
            >
              Selecciona color
            </option>
            <option value="rojo">Rojo</option>
            <option value="azul">Azul</option>
            <option value="amarillo">Amarillo</option>
            <option value="Verde">Verde</option>
          </select>
        </div>
        <div className="inputs-elements">
          <label>Acepto lo terminos y condiciones</label>
          <input
            type="checkbox"
            name="accepted"
            checked={dataForm.accepted}
            onChange={handleEvents}
          />
        </div>
        <div className="container-button">
          <button
            type="submit"
            disabled={!dataForm.accepted}
          >
            Aceptar
          </button>
        </div>
      </div>
    </form>
  );
};
export default Formulario_controlado;
