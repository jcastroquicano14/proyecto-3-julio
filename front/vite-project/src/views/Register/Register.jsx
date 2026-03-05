import axios from "axios";
import { registerFormaValidates } from "../../helpers/validate";
import styles from "./Register.module.css";
import { useFormik } from "formik";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";


function Register() {

     const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            birthdate: "",
            nDni: "",
            username: "",
            password: "",
        },
        initialErrors: {
            name: "El nombre es requerido",
            email: "El email es requerido",
            birthdate: "La fecha de nacimiento es requerida",
            nDni: "El DNI es requerido",
            username: "El nombre de usuario es requerido",
            password: "La contraseña es requerida",
        },
        validate: registerFormaValidates,
        onSubmit: (values) => {
            axios.post("http://localhost:3000/users/register", values)
            .then((res) => {                
                Swal.fire({
                    icon: "success",
                    title: res.data.msg
                })

            })
            .catch((error) => {
                if(error.response.data.msg.includes("username")) {
                    Swal.fire({
                        icon: "error",
                        title: error.response.data.msg,
                        Text: "El nombre de usuario ya existe, por favor elige otro"
                    })
                }
                if(error.response.data.msg.includes("email")) {
                    Swal.fire({
                        icon: "error",
                        title: `El email ${formik.values.email} ya existe, por favor elige otro`,
                        Text: "El email ya existe, por favor elige otro"
                    })
                }
                if(error.response.data.msg.includes("nDni")) {
                    Swal.fire({
                        icon: "error",
                        title: `El DNI ${formik.values.nDni} ya existe, por favor elige otro`,
                        Text: "El DNI ya existe, por favor elige otro"
                    })
                }

                
            });
        },
    });

return(
    <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
    <h2 className={styles.formTitle}>Formulario De Registro</h2>

    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Nombre:</label>
      <input
        className={styles.formInput}
        type="text"
        name="name"
        placeholder="Tu nombre"
        onChange={formik.handleChange}

      />
      {formik.errors.name && formik.errors.name ? (
        <label className={styles.errorLabel}>{formik.errors.name}</label>
      ) : null}
    </div>

    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Email:</label>
      <input
        className={styles.formInput}
        type="text"
        name="email"
        placeholder="mail@mail.com"
        onChange={formik.handleChange}
      />
        {formik.errors.email && formik.errors.email ? (
          <label className={styles.errorLabel}>{formik.errors.email}</label>
        ) : null}
      </div>
    
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Fecha de nacimiento:</label>
      <input
        className={styles.formInput}
        type="date"
        name="birthdate"
        onChange={formik.handleChange}
      />
      {formik.errors.birthdate && formik.errors.birthdate ? (
        <label className={styles.errorLabel}>{formik.errors.birthdate}</label>
      ) : null}
    </div>


    <div className={styles.formGroup}>
      <label className={styles.formLabel}>nDni:</label>
      <input
        className={styles.formInput}
        type="text"
        name="nDni"
        onChange={formik.handleChange}
        />
        {formik.errors.nDni && formik.errors.nDni ? (
            <label className={styles.errorLabel}>{formik.errors.nDni}</label>
        ) : null}
    </div>
        <div className={styles.formGroup}>
      <label className={styles.formLabel}>Username:</label>
      <input
        className={styles.formInput}
        type="text"
        name="username"
        placeholder="Tu nombre de usuario"
        autoComplete="username"
        onChange={formik.handleChange}
      />
      {formik.errors.username && formik.errors.username ? (
        <label className={styles.errorLabel}>{formik.errors.username}</label>
      ) : null}
    </div>

    <div className={styles.formGroup}>
      <label className={styles.formLabel}>Password:</label>
      <input
        className={styles.formInput}
        type="password"
        name="password"
        placeholder="○○○○○"
        autoComplete="new-password"
        onChange={formik.handleChange}
      />
      {formik.errors.password && formik.errors.password ? (
        <label className={styles.errorLabel}>{formik.errors.password}</label>
      ) : null}
    </div>
    
              <button
                  className={styles.formButton}w
                  type="submit"
                  disabled={
                      Object.keys(formik.errors).length > 0 ||
                      !formik.values.name ||
                      !formik.values.email ||
                      !formik.values.birthdate ||
                      !formik.values.nDni ||
                      !formik.values.username ||
                      !formik.values.password
                  }
              >
        submit
     </button>
      <label>
        Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
      </label>
    </form>
    )
}

export default Register