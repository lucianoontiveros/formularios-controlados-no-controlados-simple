import { useRef, type SyntheticEvent } from "react";

//fomrulario no controlado. con poco datos.
const Formulario_no_controlado = () => {
  const user = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    console.log(`Este es el usuario ${user.current?.value}`);
    console.log(`Este es la key ${password.current?.value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-elements">
        <div>
          <h1>Formulario no controlado: UseRef</h1>
        </div>
        <div className="inputs-elements">
          <label className="form-label">Usuario</label>
          <input
            className="form-control"
            type="text"
            name="user"
            ref={user}
          />
        </div>
        <div className="inputs-elements">
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            name="password"
            ref={password}
          />
        </div>
        <div className="container-button ">
          <button type="submit">Enviar</button>
        </div>
      </div>
    </form>
  );
};
export default Formulario_no_controlado;
