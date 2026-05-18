import { useState, type SyntheticEvent } from "react";

interface DataForm {
  username: string;
  password: string;
  color: string;
  accepted: boolean;
}

interface Validation {
  username: boolean | null;
  password: boolean | null;
  color: boolean | null;
  accepted: boolean | null;
}

const Formulario_boostrap = () => {
  const [data, setData] = useState<DataForm>({
    username: "",
    password: "",
    color: "",
    accepted: false,
  });

  const [valid, setValid] = useState<Validation>({
    username: null,
    password: null,
    color: null,
    accepted: null,
  });

  const handleData = (
    e: SyntheticEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const elemento = e.currentTarget;
    const { name, value } = elemento;
    console.log(name, value);

    switch (name) {
      case "username": {
        const validUsername = value.length >= 3 ? true : false;
        updateData(name, value);
        updateValid(name, validUsername);
        break;
      }
      case "password": {
        const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        const validPassword = regex.test(value);
        updateData(name, value);
        updateValid(name, validPassword);
        break;
      }
      case "color": {
        const validColor = value == "" ? false : true;
        updateData(name, value);
        updateValid(name, validColor);
        break;
      }
      case "accepted": {
        console.log("Esto en el checkbox");
        const checked = (elemento as HTMLInputElement).checked;
        updateData(name, checked);
        updateValid(name, checked);
        break;
      }
      default: {
        return;
      }
    }

    console.log("Este es el usario: " + data.username);
    console.log("Este es el password: " + data.password);
    console.log("Este es el color: " + data.color);
    console.log("Este es el checkbox: " + data.accepted);
  };

  const updateData = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }));
    console.log(name, value);
  };

  const updateValid = (name, value) => {
    setValid((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(
      `El usuario ${data.username} y la key ingresada ${data.password}. El color de su nick es ${data.color} `
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Formulario controlado con Bootstrap</h1>
      <div className="mb-3">
        {/* CAMPO USUARIO  */}
        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            type="text"
            className={`form-control ${
              valid.username === null
                ? " "
                : valid.username
                ? "is-valid"
                : "is-invalid"
            }`}
            placeholder="Ingresa tu usuario"
            name="username"
            value={data.username}
            onChange={handleData}
          />
          <div
            className={valid.username ? "valid-feedback" : "invalid-feedback"}
          >
            {valid.username
              ? "El nombre es correcto"
              : "El nombre no cumple con los requisitos"}
          </div>
        </div>
        {/* CAMPO PASSWORD  */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div>
            <input
              className={`form-control ${
                valid.password === null
                  ? " "
                  : valid.password
                  ? "is-valid"
                  : "is-invalid"
              }`}
              type="password"
              name="password"
              placeholder="Ingrese su contraseña"
              value={data.password}
              onChange={handleData}
            />
            <div
              className={valid.password ? "valid-feedback" : "invalid-feedback"}
            >
              {valid.password
                ? "La constraseña cumple con los requisitos"
                : "La constraseña no cumple con los requisitos minimos de 8 caracteres alfanuméricos"}
            </div>
          </div>
        </div>
        {/* CAMPO COLOR  */}
        <div className="mb-3">
          <label className="form-label">Color de su nick</label>
          <select
            className={`form-select ${
              valid.color === null
                ? " "
                : valid.color
                ? "is-valid"
                : "is-invalid"
            }`}
            name="color"
            value={data.color}
            onChange={handleData}
          >
            <option value="">Selecione una opción</option>
            <option value="rojo">Rojo</option>
            <option value="Amarillo">Amarillo</option>
            <option value="verde">Verde</option>
            <option value="azul">Azul</option>
          </select>
          <div className={valid.color ? "valid-feedback" : "invalid-feedback"}>
            {valid.color ? "Gracias por tu elección" : "Debes elegir un color"}
          </div>
        </div>
        {/* CAMPO CHECKBOX  */}
        <div
          className={`form-check ${
            valid.accepted === null
              ? " "
              : valid.accepted
              ? "is-valid"
              : "is-invalid"
          }`}
        >
          <input
            type="checkbox"
            className="form-check-input"
            name="accepted"
            checked={data.accepted}
            onChange={handleData}
          />
          <label className="form-label"> Acepto terminos y condiciones </label>
        </div>
        <div className={valid.accepted ? "valid-feedback" : "invalid-feedback"}>
          {" "}
          {valid.accepted
            ? "Gracias por aceptar las condiciones"
            : "Debe aceptar los terminos y condiciones para continuar"}
        </div>
      </div>
      {/* CAMPO BTN  */}
      <button
        className="btn btn-tertiary"
        type="submit"
        disabled={
          !valid.username || !valid.color || !valid.password || !valid.accepted
        }
      >
        ENVIAR
      </button>
    </form>
  );
};
export default Formulario_boostrap;
