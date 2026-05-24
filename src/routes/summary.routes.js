import { Router } from 'express'

import {
  summarizeController,
} from '../controllers/summary.controller.js'

import {
  summarizeSchema,
} from '../validators/summary.validator.js'

import {
  validate,
} from '../middlewares/validate.middleware.js'

const router = Router()

router.post(
  '/summarize',
  validate(summarizeSchema),
  summarizeController
)

export default router