let vazifalar = [];

let i = 0;

function vazifaQosh() {
    let textbox = document.getElementById("input_vazifa");
    let vazifa = textbox.value;

    let vazifalar_ota = document.getElementById("vazifalar_ota");

    let status = document.getElementById("status_msg");

    if ( vazifalar[i] === null || vazifalar[i] === undefined) {
        vazifalar[i] = vazifa;

        vazifalar_ota.innerHTML += `<li id="vazifa_${i}" class="vazifa" style="list-style-type: none;">${
			i + 1
		}.  ${vazifalar[i]}</li>`;

        i++;
        status.innerText = "Vazifa qo'shildi!";
    } else {
        status.innerText = "Xatolik yuz berdi, qayta urinib koring";
        status.style = "red"
    }
}