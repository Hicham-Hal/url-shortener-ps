import { parse } from "dotenv";
import { urlencoded } from "express";
import URL from "./user.model.js";

let counter = 0

function randomAlphaNumeric(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length)
    result += chars.charAt(randomIndex);
  }
  counter += 1
  result += counter

  return result;
}


const urlDatabase = new Map()

export const setShortUrl = async(req, res) => {
    const {url} = req.body;
    if(!url) return res.status(400).json({ message: 'You must provide a URL' })
    try{
        const shortCode = randomAlphaNumeric()
        const urlBase = await URL.findOne({ url })
        if(urlBase) return res.status(400).json({ message: 'the url you provide already exist' })
        const newUrl = new URL({
            url,
            shortCode
        })
        await newUrl.save()
        const {__v, accessCount, ...urlData} = newUrl.toObject()
        return res.status(201).json(urlData)
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const updateShortUrl = async(req, res) => {
    const { shortUrl } = req.params
    const {url} = req.body
    if(!url) return res.status(400).json({ message: 'url is required' })
    try{
        const urlBase = await URL.findOne({ shortCode: shortUrl }).select('-__v')
        if(!urlBase) return res.status(404).json({ message: 'url not found' })
        urlBase.url = url;
        await urlBase.save()
        const {accessCount, ...urlData} = urlBase.toObject()
        return res.status(200).json(urlData)
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const getShortUrl = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const urlBase = await URL.findOne({ shortCode: shortUrl }).select('-__v')
        if(!urlBase) return res.status(404).json({ message: 'Url not found' })
        urlBase.accessCount += 1;
        await urlBase.save()

        const {accessCount, ...urlData} = urlBase.toObject()
        return res.status(200).json(urlData)
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const deleteShortUrl = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const urlBase = await URL.findOne({ shortCode: shortUrl })
        if(!urlBase) return res.status(404).json({ message: 'Url not found' })
        await urlBase.deleteOne()
        return res.status(204).send()
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}

export const getStats = async(req, res) => {
    const {shortUrl} = req.params
    try{
        const urlBase = await URL.findOne({ shortCode: shortUrl }).select('-__v')
        if(!urlBase) return res.status(404).json({ message: 'url not found' })
        return res.status(200).json(urlBase)    
    }catch(err){
        console.log(err)
        return res.status(500).json({ error: 'Something went wrong' })
    }
}