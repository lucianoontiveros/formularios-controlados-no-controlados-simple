import Button from "./components/Button";
import "./app.css";
import Formulario_no_controlado from "./components/forms/Formulario_no_controlado";
import Formulario_no_controlado_formData from "./components/forms/Formulario_no_controlado_formData";
import Formulario_controlado from "./components/forms/Formulario_controlado";
import Formulario_boostrap from "./components/forms/Formulario_boostrap";
const App = () => {
  const user = {
    name: "Lucia",
    age: 25,
    city: "Madrid",
    image:
      "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png",
  };

  const { name, age, city, image } = user;

  const estados = [
    { icon: "😶", estado: "me siento mal", user: "Juan" },
    { icon: "🥲", estado: "Estoy llorando", user: "Lucia" },
    { icon: "😐", estado: "Neutro", user: "Marcos" },
  ];
  return (
    <div>
      <div className="container-profile">
        <div className="container-profiles-elements">
          <div className="image-container ">
            <img
              className="profile-image"
              src={image}
              alt={`imagen-${name}`}
            />
          </div>
          <div className="profile-element-data">
            <h1>{name}</h1>
            <p className="badge">Edad: {age}</p>
            <p className="badge">Ciudad: {city}</p>
          </div>
        </div>
        <div className="button-container">
          <Button
            estados={estados}
            userName={name}
          />
        </div>
      </div>

      <div>
        <div className="container-form">
          <Formulario_no_controlado />
        </div>
        <div className="container-form">
          <Formulario_no_controlado_formData />
        </div>
        <div className="container-form">
          <Formulario_controlado />
        </div>
        <div className="container-form">
          <Formulario_boostrap />
        </div>
      </div>
    </div>
  );
};

export default App;
