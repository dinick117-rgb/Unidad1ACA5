import { ref, computed } from "vue"
import type { Producto } from "./producto"

export interface ProductoCarrito {
    producto: Producto
    cantidad: number
}

export const carrito = ref<ProductoCarrito[]>([])

export function agregarProducto(producto: Producto) {
    const productoExistente = carrito.value.find(
        item => item.producto.id === producto.id
    )

    if (productoExistente) {
        productoExistente.cantidad++
    } else {
        carrito.value.push({
            producto,
            cantidad: 1
        })
    }
}

export function aumentarCantidad(id: number) {
    const producto = carrito.value.find(
        item => item.producto.id === id
    )

    if (producto) {
        producto.cantidad++
    }
}

export function disminuirCantidad(id: number) {
    const producto = carrito.value.find(
        item => item.producto.id === id
    )

    if (producto) {
        producto.cantidad--

        if (producto.cantidad <= 0) {
            eliminarProducto(id)
        }
    }
}

export function eliminarProducto(id: number) {
    const posicion = carrito.value.findIndex(
        item => item.producto.id === id
    )

    if (posicion !== -1) {
        carrito.value.splice(posicion, 1)
    }
}

export function vaciarCarrito() {
    carrito.value.splice(0, carrito.value.length)
}

export const cantidadProductos = computed(() => {
    return carrito.value.reduce(
        (total, item) => total + item.cantidad,
        0
    )
})

export const totalCarrito = computed(() => {
    return carrito.value.reduce(
        (total, item) =>
            total + item.producto.precio * item.cantidad,
        0
    )
})