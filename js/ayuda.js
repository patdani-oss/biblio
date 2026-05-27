function toggleGuia(id){

    let guia =
        document.getElementById(id);

    if(
        guia.style.display == "block"
    ){

        guia.style.display = "none";

    }else{

        guia.style.display = "block";

    }
}