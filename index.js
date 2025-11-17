let harga, deskripsi, hasil, data;
const arrayKosong = [];

function Add() {
    harga = document.getElementById('harga').value;
    deskripsi = document.getElementById('deskripsi').value;
    data = document.getElementById('container');

    document.getElementById('container').textContent

    if (harga === "" || deskripsi === ""){
        container.innerHTML = `
        <h1 class="w-[410px] h-[35px] text-center mb-4 text-black text-[23px]">Tidak Ada Data</h1>`;
    }else{
        arrayKosong.push = ({
        harga: harga,
        deskripsi: deskripsi
    });
        container.innerHTML += `
        <p class="text-black text-[18px] mb-4">${deskripsi} <br> Harga: ${harga}</p>
    `;
    }

}

function reset() {
    harga = document.getElementById('harga').value = ("");
    deskripsi = document.getElementById('deskripsi').value  =("");
    data = document.getElementById('container').innerHTML= ("");
    arrayKosong.length = 0;

}
