import { getMember, createMember, deleteMember } from "./api.js";

const regist = document.getElementById('member_regist');
const charge = document.getElementById('charge');
const member_list = document.getElementById('member_list');

async function chargeData() {
    const members = await getMember();
    member_list.innerHTML = "";

    if (members.length === 0) {
        charge.hidden = false;
        charge.textContent = "No se encontraron miembros, registra uno.";
    } else {
        printMembers(members);
    }
}

function printMembers(members) {
    charge.hidden = true;

    members.forEach(member => {
        member_list.innerHTML += `
        <tr>
            <td class="px-4 py-4">${member.name}</td>
            <td class="px-4 py-4">${member.document}</td>
            <td class="px-4 py-4">${member.birthDate}</td>
            <td class="px-4 py-4">${member.plan}</td>
            <td class="px-4 py-4">
                <button type="button" onclick="deleter('${member.id}')" class="border-1 border-red-600 rounded-lg px-4 py-2 hover:bg-red-600 cursor-pointer">Borrar</button>
            </td>
        </tr>
        `;
    });
}

window.deleter = async function (id) {
    const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede deshacer.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        reverseButtons: true
    });

    if (result.isConfirmed) {
        await deleteMember(id);

        await Swal.fire({
            title: "¡Eliminado!",
            text: "El miembro ha sido eliminado correctamente.",
            icon: "success"
        });

        await chargeData();
    } else if (result.dismiss === Swal.DismissReason.cancel) {
        await Swal.fire({
            title: "Cancelado",
            text: "El miembro sigue registrado.",
            icon: "error"
        });
    }
};

chargeData();