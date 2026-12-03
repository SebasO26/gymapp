import { getMember, createMember, deleteMember } from "./api.js";

const regist = document.getElementById('member_regist');
const charge = document.getElementById('charge');
const member_list = document.getElementById('member_list');

async function chargeData() {
    const members = await getMember();

    printMembers(members);
}

function printMembers(members) {
    charge.remove()
    members.forEach(member => {
        member_list.innerHTML += `
        <tr>
            <td>${member.name}</td>
            <td>${member.document}</td>
            <td>${member.birthDate}</td>
            <td>${member.plan}</td>
        </tr>
        `
    });
}

regist.addEventListener('click', () => {
    // charge.remove()
});

chargeData();