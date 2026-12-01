import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = 3001

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json())

app.post('/api/verify-captcha', async (req, res) => {

  try {

    const { token } = req.body

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'No se recibió el token CAPTCHA'
      })
    }

    const secret = process.env.RECAPTCHA_SECRET_KEY

    if (!secret) {
      throw new Error('No se encontró la Secret Key')
    }

    const respuesta = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          secret: secret,
          response: token
        })
      }
    )

    const datos = await respuesta.json()

    console.log('Resultado de reCAPTCHA:', {
      success: datos.success,
      score: datos.score,
      action: datos.action
    })

    const captchaValido =
      datos.success === true &&
      datos.action === 'login' &&
      typeof datos.score === 'number' &&
      datos.score >= 0.5

    if (!captchaValido) {
      return res.status(403).json({
        success: false,
        message: 'La verificación CAPTCHA no fue aprobada'
      })
    }

    return res.json({
      success: true,
      message: 'CAPTCHA verificado correctamente',
      score: datos.score
    })

  } catch (error) {

    console.error('Error al verificar CAPTCHA:', error)

    return res.status(500).json({
      success: false,
      message: 'Error al verificar CAPTCHA'
    })

  }

})

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`)
})