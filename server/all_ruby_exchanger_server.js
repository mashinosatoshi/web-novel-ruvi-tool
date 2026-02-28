import path from 'path'
import { PythonShell } from 'python-shell'
import Logger from 'log4js'

Logger.configure({
  appenders: {
    app: {
      type: 'dateFile',
      filename: './_logging_node/application.log',
      pattern: 'yyyyMMdd.log',
    },
  },
  categories: {
    default: { appenders: ['app'], level: 'all' },
  },
})

export default function (req, res) {
  const logger = Logger.getLogger()
  logger.level = 'all'
  logger.info(req.body)
  const apath = path.resolve('~/').slice(0, -2)
  const options = {
    mode: 'text',
    pythonOptions: ['-u'],
  }

  const pyshell = new PythonShell(apath + '/pi/exchange.py', options)
  pyshell.send(JSON.stringify(req.body))
  pyshell.on('message', function (message) {
    try {
      const parse = JSON.parse(message)
      res.write(
        JSON.stringify({
          exchangedNovel: parse.exchanged_novel,
          exchangedBrowse: parse.exchanged_browse,
        })
      )
      res.end()
    } catch (error) {
      logger.error(error)
      res.write(
        JSON.stringify({
          exchangedNovel: 'error has occuerd in parsing proccess.',
          exchangedBrowse: 'error has occuerd in parsing proccess.',
        })
      )
      res.end()
    }
  })
}
