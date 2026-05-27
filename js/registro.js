function registrar() {

    let nombre = document.getElementById("nombre").value;

    let correo = document.getElementById("correo").value;

    let password = document.getElementById("password").value;

    // VALIDAR CAMPOS

    if (
        nombre === "" ||
        correo === "" ||
        password === ""
    ) {

        alert("Completa todos los campos");

        return;
    }

    // OBTENER USUARIOS

    let usuarios =
        JSON.parse(localStorage.getItem("usuarios")) || [];

    // VERIFICAR SI YA EXISTE

    let existe = usuarios.find(usuario =>
        usuario.correo === correo
    );

    if (existe) {

        alert("Ese correo ya está registrado");

        return;
    }

    // GUARDAR NUEVO USUARIO

    usuarios.push({
        nombre: nombre,
        correo: correo,
        password: password
    });

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );

    alert("Registro exitoso");

    window.location.href = "login.html";
}