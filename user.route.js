import e from 'express'
import { deleteShortUrl, getShortUrl, getStats, setShortUrl, updateShortUrl } from './user.controller.js'

const route = e.Router()

route.post('/', setShortUrl)
route.put('/:shortUrl', updateShortUrl)
route.get('/:shortUrl', getShortUrl)
route.delete('/:shortUrl', deleteShortUrl)
route.get('/:shortUrl/stats', getStats)

export default route