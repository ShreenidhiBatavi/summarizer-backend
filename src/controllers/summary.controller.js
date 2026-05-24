import { asyncHandler }
from '../utils/async-handler.js'



import {
  summarizeContent,
} from '../services/ai.service.js'

export const summarizeController =
  asyncHandler(async (req, res) => {
    const { content } = req.body

    const summary = await summarizeContent(content)

    return res.status(200).json({
      success: true,
      data: {
        summary,
      },
    })
  })