let fotoAtual = 1;

function trocarFoto() {

    const foto = document.getElementById("fotoPerfil");

    if (fotoAtual === 1) {
        
        foto.src = "./Fotos/Foto2.jpg";

        fotoAtual = 2;

    } else {

        foto.src = "./Fotos/Foto1.jpg";

        fotoAtual = 1;
    }
}