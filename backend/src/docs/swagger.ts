import swaggerJSDoc from 'swagger-jsdoc'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'DAC/AMP Tuning API',
      version: '0.1.0'
    }
  },
  apis: []
}

const swaggerSpec = swaggerJSDoc(options)

export default swaggerSpec
