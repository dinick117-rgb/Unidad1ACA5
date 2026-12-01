const CLAVE_SESION = 'spherasound_usuario'

export function haySesion(): boolean {
    const correo = localStorage.getItem(CLAVE_SESION)

    return correo !== null && correo.trim() !== ''
}

export function iniciarSesion(correo: string): void {
    localStorage.setItem(CLAVE_SESION, correo.trim())
}

export function cerrarSesion(): void {
    localStorage.removeItem(CLAVE_SESION)
}

export function puedeComprar(autenticado: boolean): boolean {
    return autenticado
}