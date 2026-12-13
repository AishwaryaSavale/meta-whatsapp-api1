import { Router } from 'express'
import { handleFlowDataExchange } from '../controllers/flow.controller'

const router = Router()

router.post('/', handleFlowDataExchange)

export default router
