export interface Producto {
    id: number
    nombre: string
    imagen: string
    precio: number
}

export const productos: Producto[] = [
    {
        id: 1,
        nombre: "Playera SpheraSound",
        imagen: camisa,
        precio: 350
    },
    {
        id: 2,
        nombre: "Sudadera oficial",
        imagen: sueter,
        precio: 650
    },
    {
        id: 3,
        nombre: "Tote bag",
        imagen: totebag,
        precio: 180
    },
    {
        id: 4,
        nombre: "Gorra SpheraSound",
        imagen: gorra,
        precio: 250
    },
    {
        id: 5,
        nombre: "Termo del festival",
        imagen: termo,
        precio: 220
    },
    {
        id: 6,
        nombre: "Pulsera oficial",
        imagen: pulcera,
        precio: 100
    }
]

import pulcera from '../assets/pulcera.jpg'
import gorra from '../assets/gorra.jpg'
import sueter from '../assets/sueter.jpg'
import camisa from '../assets/camisa.jpg'
import termo from '../assets/termo.jpg'
import totebag from '../assets/totebag.jpg'