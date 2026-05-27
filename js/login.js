function login() {

    let correo =
        document.getElementById("correo").value;

    let password =
        document.getElementById("password").value;

    // ======================
    // ADMIN
    // ======================

    if (
        correo === "admin@admin.com" &&
        password === "1234"
    ) {

        localStorage.setItem(
            "tipoUsuario",
            "admin"
        );

        window.location.href =
            "../admin/admin.html";

        return;
    }

    // ======================
    // USUARIOS
    // ======================

    let usuarios =
        JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

    let usuarioEncontrado =
        usuarios.find(usuario =>

            usuario.correo === correo &&
            usuario.password === password

        );

    if (usuarioEncontrado) {

        localStorage.setItem(
            "tipoUsuario",
            "usuario"
        );

        localStorage.setItem(
            "nombreUsuario",
            usuarioEncontrado.nombre
        );

        window.location.href =
            "usuario.html";

    } else {

        alert("Correo o contraseña incorrectos");
    }
}