// import axios from 'axios'
// import * as cheerio from 'cheerio'

// export const extractArticle =
//   async (url) => {

//     const response =
//       await axios.get(url, {
//         headers: {
//           'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
//         }
//       })

//     const $ = cheerio.load(
//       response.data
//     )

//     const title = $('title')
//       .first()
//       .text()

//     $('script').remove()
//     $('style').remove()

//     const content = $('body')
//       .text()
//       .replace(/\\s+/g, ' ')
//       .trim()

//     return {
//       title,
//       content,
//     }
//   }
import puppeteer from 'puppeteer'
import * as cheerio from 'cheerio'

export const extractArticle =
  async (url) => {

    const browser =
      await puppeteer.launch()

    const page =
      await browser.newPage()

    await page.goto(url, {
      waitUntil: 'networkidle2',
    })

    const html =
      await page.content()

    await browser.close()

    const $ = cheerio.load(html)

    const title = $('title')
      .text()

    const content = $('body')
      .text()
      .replace(/\\s+/g, ' ')
      .trim()

    return {
      title,
      content,
    }
  }