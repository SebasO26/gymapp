import { getMember, createMember, deleteMember } from "./api.js";

const regist = document.getElementById('member_regist');
const charge = document.getElementById('charge');
const member_list = document.getElementById('member_list');
const name = document.getElementById('nombre');
const doc = document.getElementById('documento');
const birdth = document.getElementById('fecha_nacimiento');
const membership = document.getElementById('membresia');

async function getNextId() {
    const members = await getMember();

    const maxId = members.reduce((max, member) => {
        const id = Number(member.id);
        return Number.isInteger(id) && id > max ? id : max;
    }, 0);

    return String(maxId + 1);
}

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

async function validateFields() {
    const fields = [
        { input: name, message: "El nombre es obligatorio." },
        { input: doc, message: "El documento es obligatorio." },
        { input: birdth, message: "La fecha de nacimiento es obligatoria." },
        { input: membership, message: "Debes seleccionar una membresía." }
    ];

    const emptyFields = fields.filter(field => field.input.value.trim() === "");

    for (const field of emptyFields) {
        await Swal.fire({
            title: "Campo vacío",
            text: field.message,
            icon: "warning",
            returnFocus: false
        });
    }

    if (emptyFields.length > 0) {
        emptyFields[0].input.focus();
        return false;
    }

    return true;
}

async function registData(event) {
    event.preventDefault();

    if (regist.disabled) return;
    regist.disabled = true; // bloquea más clics

    try {
        if (!(await validateFields())) return;

        const result = await Swal.fire({
            title: "¿Estás seguro?",
            text: "¿Deseas registrar el usuario?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, registrar",
            cancelButtonText: "Cancelar",
            reverseButtons: true
        });

        if (result.isConfirmed) {
            const memberData = {
                id: await getNextId(),
                name: name.value.trim(),
                document: doc.value.trim(),
                birthDate: birdth.value,
                plan: membership.value
            };

            await createMember(memberData);

            await Swal.fire({
                title: "¡Registrado!",
                text: "El miembro ha sido registrado correctamente.",
                icon: "success"
            });

            regist.form?.reset();
            await chargeData();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            await Swal.fire({
                title: "Cancelado",
                text: "El miembro no fue registrado.",
                icon: "error"
            });
        }
    } catch (error) {
        console.error(error);
        await Swal.fire({
            title: "Error",
            text: "Ocurrió un problema durante el registro.",
            icon: "error"
        });
    } finally {
        regist.disabled = false;
    }
}

regist.addEventListener('click', registData);

chargeData();