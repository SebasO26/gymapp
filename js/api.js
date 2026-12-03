import { API_URL } from "./config.js";

export async function getMember() {
    try {
        const response = await fetch(API_URL + '/members')
        if (!response.ok) {
            throw new Error("Error al consultar los miembros.");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error: ", error)
    }
}

export async function createMember(member) {
    try {
        const response = await fetch(
            API_URL + '/members',
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(member)
            }
        )

        if (!response.ok) {
            throw new Error("Error al crear el miembro");
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Error: ', error)
    }
}

export async function deleteMember(id) {
    try {
        const response = await fetch(
            API_URL + `/members/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Error al eliminar el miembro");
        }

        return true;

    } catch (error) {
        console.error('Error: ', error);
    }
}