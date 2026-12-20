import URL from "./user.model.js";


function randomAlphaNumeric(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length)
    result += chars.charAt(randomIndex);
  }

  return result;
}

async function isValidUrl(str){
    try{
        new globalThis.URL(str);
        return true;
    }catch(err){
        return false
    }
}

async function generateUniqueShortCode() {
    let code;
    let exists = true;
    while(exists){
        code = randomAlphaNumeric()
        exists = await URL.exists(code)
    }
    return code
}

export const setShortUrl = async(req, res) => {
    const {url} = req.body;
    if(!url) return res.status(400).json({ message: 'You must provide a Url' })
    try{
        if(!await isValidUrl(url)) return res.status(400).json({ message: 'You must provide a valid URL' })
        const shortCode = await generateUniqueShortCode()
        const newUrl = await URL.create({ url, shortCode })
        return res.status(201).json(URL.toJSON(newUrl))
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const updateShortUrl = async(req, res) => {
    const { shortUrl } = req.params
    const {url} = req.body
    if(!url) return res.status(400).json({ message: 'You must provide a Url' })
    try{
        if(!await isValidUrl(url)) return res.status(400).json({ message: 'You must provide a valid url' })
        const urlBase = await URL.updateUrl(shortUrl, url)
        if(!urlBase) return res.status(404).json({ message: 'url not found' })
        return res.status(200).json(URL.toJSON(urlBase))
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const getShortUrl = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const urlBase = await URL.incrementAccessCount(shortUrl)
        if(!urlBase) return res.status(404).json({ message: 'Url not found' })
        return res.status(200).json(URL.toJSON(urlBase))
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const deleteShortUrl = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const deleted = await URL.deleteByShortCode(shortUrl)
        if(!deleted) return res.status(404).json({ message: 'Url not found' })
        return res.status(204).send()
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const getStats = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const urlBase = await URL.findByShortCode(shortUrl)
        if(!urlBase) return res.status(404).json({ message: 'url not found' })
        return res.status(200).json(URL.toJSON(urlBase, { includeAccessCount: true }))
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}