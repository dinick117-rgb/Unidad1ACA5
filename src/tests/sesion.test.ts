import { describe, it, expect } from 'vitest'
import { puedeComprar } from '../utils/sesion'

describe('Validación de compras', () => {

    it('solo permite comprar a usuarios con sesión iniciada', () => {

        expect(puedeComprar(false)).toBe(false)

        expect(puedeComprar(true)).toBe(true)

    })

})