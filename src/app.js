import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import hpp from 'hpp'
import morgan from 'morgan'

import summaryRoutes from './routes/summary.routes.js'

import {
  errorMiddleware,
} from './middlewares/error.middleware.js'

const app = express()

app.use(cors())

app.use(helmet())

app.use(hpp())

app.use(morgan('dev'))

app.use(express.json({
  limit: '1mb',
}))

app.use('/api', summaryRoutes)

app.use(errorMiddleware)

export default app