import { useState } from "react";

interface Estados {
  icon: string;
  estado: string;
  user: string;
}

interface ButtonProps {
  estados: Estados[];
  userName: string;
}

const Button = ({ estados, userName }: ButtonProps) => {
  const estadosUsuario = (estados, userName) => {
    return estados.find((estado) => estado.user === userName);
  };

  const elemento = estadosUsuario(estados, userName);

  const [click, setClick] = useState(false);

  const handleClick = () => {
    return setClick(!click);
  };
  return (
    <button
      type="submit"
      style={{
        backgroundColor: "#252531",
        border: "0.1em solid #eeeeff",
        color: "#eeeeff",
        width: "200px",
        height: "40px",
        textAlign: "center",
        borderRadius: "5px",
        fontSize: "1.4em",
        cursor: "pointer",
        margin: "10px 10px",
      }}
      onClick={handleClick}
    >
      {click
        ? elemento
          ? elemento?.estado + elemento.icon
          : "No registrado"
        : "Estado"}
    </button>
  );
};

export default Button;
